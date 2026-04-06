import {
  handleSendMessage,
  handleUserDisconnect,
  handleUserJoin
} from "../services/chatService.js";

export const registerChatSocketHandlers = (io, socket) => {
  console.log("User connected [socket_ID]:", socket.id);

  socket.on("join", (username) => {
    const joinResult = handleUserJoin(socket.id, username);

    if (!joinResult) {
      return;
    }

    socket.broadcast.emit("message", joinResult.message);
  });

  socket.on("sendMessage", (text) => {
    const message = handleSendMessage(socket.id, text);

    if (!message) {
      return;
    }

    io.emit("message", message);
  });

  socket.on("disconnect", () => {
    const message = handleUserDisconnect(socket.id);

    if (!message) {
      return;
    }

    io.emit("message", message);
  });
};
