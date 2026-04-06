import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import setupChatSocket from "./socket/chatSocket.js";

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

setupChatSocket(io);

server.listen(5000, () => {
  console.log("server running on port 5000");
});
