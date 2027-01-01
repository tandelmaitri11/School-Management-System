const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const express=require('express');
const http = require("http");
const connDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const adminRoutes = require("./routes/adminRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");


const studentDashboardRoutes = require("./routes/studentDashboardRoute");

const ClassRoutes = require("./routes/classRoutes");
const SubjectRoutes = require("./routes/subjectRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const studentRoutes = require("./routes/studentRoutes");
const timetableRoutes = require("./routes/timetableRoutes");

const TeacherDashboardRoutes = require("./routes/teacherDashboardRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");

const assignmentRoutes = require("./routes/assignmentRoutes");
const examRoutes = require("./routes/examRoutes");

const reportRoutes = require("./routes/reportRoutes");
const performanceRoutes = require("./routes/performanceRoutes");
const parentRoutes = require("./routes/parentRoutes");

const teacherAttendanceRoutes = require("./routes/teacherAttendanceRoute");

const feesRoutes = require("./routes/feesRoutes");

const TeacherSalary = require("./routes/teacherSalaryRoutes")
const lmsRoutes = require("./routes/lmsRoutes");
const contactRoutes = require("./routes/contactRoutes");
const holidayRoutes = require("./routes/holidayRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const notificationRoutes = require("./routes/notificationRoutes");


const analyticsRoutes = require("./routes/analyticsRoutes");

const { startAssignmentReminderCron } = require("./services/assignmentEmailService");
const { startExamReminderJob } = require("./services/examNotificationService");
const { startFeesAutoReminderCron } = require("./services/feesReminderService");
const { startMessageQueueWorker } = require("./services/messageQueueService");
const { registerCoreEventHandlers } = require("./events/registerCoreEventHandlers");
const { initSocketServer } = require("./socket/socketServer");


const cors = require("cors");
const teacherAttendance = require("./models/teacherAttendance");

const app = express();
const server = http.createServer(app);
app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
  "https://school-management-system-schooly.vercel.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) === -1) {
            const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
            return callback(new Error(msg), false);
        }
        return callback(null, true);
    },
    credentials: true
}));

connDB();
registerCoreEventHandlers();
const localUploadsRoot = path.join(__dirname, "uploads");
const uploadsRoot = process.env.UPLOADS_DIR
  ? path.resolve(process.env.UPLOADS_DIR)
  : localUploadsRoot;
app.use("/uploads", express.static(uploadsRoot));
if (uploadsRoot !== localUploadsRoot) {
    app.use("/uploads", express.static(localUploadsRoot));
}
app.use(express.urlencoded({ extended:true }));

app.use("/api",authRoutes);

app.use("/api/admin",adminRoutes);
app.use("/api/dashboard",adminDashboardRoutes)

app.use("/api/classes",ClassRoutes);
app.use("/api/subjects", SubjectRoutes);
app.use("/api/teachers",teacherRoutes);

app.use("/api/students",studentRoutes);
app.use("/api/studentDashboard", studentDashboardRoutes);
app.use("/api/timetable", timetableRoutes);

app.use("/api/assignments",assignmentRoutes);
app.use("/api", examRoutes);

app.use("/api/teacher",TeacherDashboardRoutes);
app.use("/api/attendance", attendanceRoutes);

app.use("/api/reports", reportRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/parent", parentRoutes);

app.use("/api/teacher-attendance", teacherAttendanceRoutes);

app.use("/api/fees", feesRoutes);

app.use("/api/teacher-salary",TeacherSalary)
app.use("/api/lms", lmsRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/holidays", holidayRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/notifications", notificationRoutes);

app.use("/api/analytics", analyticsRoutes);

startAssignmentReminderCron();
startExamReminderJob();
startFeesAutoReminderCron();
startMessageQueueWorker();
initSocketServer(server);

server.listen(3000, () => {
    console.log("Server is running on port 3000");
}); 
