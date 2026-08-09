# SchoolY — School Management System

A full-featured School Management System (SMS) with a Node.js/Express backend and a React + Vite frontend. This repository contains the backend API, frontend application, diagrams, and documentation used by the SchoolY project.

## Features
- Student, teacher, and parent management
- Attendance tracking
- Assignments, exams and performance reporting
- Fee management and Razorpay integration
- Notifications and announcement system
- Role-based access control (admin / teacher / parent)
- File uploads, PDF export and CSV/Excel support

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose)
- Frontend: React, Vite
- Realtime: Socket.IO
- Payments: Razorpay

## Repository Layout
- `Backend/` — Express API, database models, controllers, routes, config and middleware.
- `Frontend/` — React (Vite) single-page application.
- `Dfd(SMS)/` — draw.io diagrams for system design.
- `Doc&ppt/` — project documentation and presentations.

## Quickstart

Prerequisites
- Node.js (LTS recommended)
- npm
- A MongoDB instance (Atlas or local)

Backend (API)
1. Open a terminal and run:

```powershell
cd Backend
npm install
```

2. Create a `.env` file in `Backend/` (copy from any example if available) and set these variables:

- `PORT` (e.g. `3000`)
- `MONGO_URI` (MongoDB connection string)
- `JWT_SECRET` (secret for JWT tokens)
- `SMTP_EMAIL` and `SMTP_PASS` (for outgoing email)
- `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` (Razorpay credentials)
- `FRONTEND_URL` (frontend origin for CORS/links)

> Do NOT commit your real `.env` to source control. Keep secrets out of the repo.

3. Run the backend in development:

```powershell
npm run dev
# or for production
npm start
```

Frontend (Client)
1. Open a terminal and run:

```powershell
cd Frontend
npm install
npm run dev
```

2. Build for production:

```powershell
npm run build
```

## Environment variables (summary)
- Backend: `PORT`, `MONGO_URI`, `JWT_SECRET`, `SMTP_EMAIL`, `SMTP_PASS`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `FRONTEND_URL`.

## API & Routes
The backend exposes REST endpoints defined in `Backend/routes/` and implemented in `Backend/controller/`. Browse those folders to find available endpoints and controller logic.

## Development Notes
- Backend scripts are available in `Backend/package.json` (`dev` uses `nodemon`, `start` runs `node index.js`).
- Frontend uses Vite (`npm run dev`, `npm run build`, `npm run preview`).

## Contributing
Contributions are welcome. Open an issue first to discuss larger changes. Keep commits small and focused.

## License
This project does not specify a license. Add a `LICENSE` file if you wish to clarify usage rights.

---
If you'd like, I can also generate a `README` section with API examples, seed data, or a `.env.example` file. Want me to add that now?
