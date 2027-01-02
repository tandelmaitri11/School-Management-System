import { io } from "socket.io-client";

let socketInstance = null;

export function getSocket() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  if (!socketInstance) {
    const socketUrl =
      import.meta.env.VITE_SOCKET_URL ||
      import.meta.env.VITE_API_URL ||
      "http://localhost:3000";

    socketInstance = io(socketUrl, {
      autoConnect: true,
      transports: ["websocket", "polling"],
      auth: {
        token,
      },
    });
  } else if (!socketInstance.connected) {
    socketInstance.auth = { token };
    socketInstance.connect();
  }

  return socketInstance;
}

export function disconnectSocket() {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
  }
}
