import { registerChatSocketHandlers } from "../controllers/socketController.js";

const setupChatSocket = (io) => {
  io.on("connection", (socket) => {
    registerChatSocketHandlers(io, socket);
  });
};

export default setupChatSocket;
