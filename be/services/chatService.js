import { addUser, getUser, removeUser } from "../utils/users.js";

export const handleUserJoin = (socketId, username) => {
  const user = addUser(socketId, username);

  if (!user) {
    return null;
  }

  return {
    user,
    message: {
      user: "System",
      text: `${user.username} joined the chat`
    }
  };
};

export const handleSendMessage = (socketId, text) => {
  const user = getUser(socketId);
  const cleanText = text?.trim();

  if (!user || !cleanText) {
    return null;
  }

  return {
    user: user.username,
    text: cleanText
  };
};

export const handleUserDisconnect = (socketId) => {
  const user = removeUser(socketId);

  if (!user) {
    return null;
  }

  return {
    user: "System",
    text: `${user.username} left the chat`
  };
};
