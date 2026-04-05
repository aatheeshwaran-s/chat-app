import { addUser, getUser, removeUser } from "../utils/users.js";

const setupChatSocket=(io)=> {

  io.on("connection", (socket) => {
    console.log("User connected [socket_ID]:", socket.id);
    socket.on("join", (username) => {
      const user = addUser(socket.id, username);
      if (!user) {
        return;
      }
      socket.broadcast.emit("message", {
        user: "System",
        text: `${user.username} joined the chat`
      });
    });

    socket.on("sendMessage", (text) => {
      const user = getUser(socket.id);
      const cleanText = text?.trim();
      if (!user || !cleanText) {
        return;
      }
      io.emit("message", {
        user: user.username,
        text: cleanText
      });
    });

    socket.on("disconnect", () => {
      const user = removeUser(socket.id);
      if (user) {
        io.emit("message", {
          user: "System",
          text: `${user.username} left the chat`
        });
      }
    });
  });
};

export default setupChatSocket;
