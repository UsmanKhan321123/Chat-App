import express from 'express';
import { Server } from "socket.io"
let app = express();
let port = process.env.PORT || 3001;
let httpServer = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
let io = new Server(httpServer, {
  cors: {
    origin: "*",
  }
});
io.on("connection", (socket) => {
  console.log(`user ${socket.id} is connected`);
  socket.on("user-join-room", (data) => {
    let { userName, roomID } = data;
    socket.join(roomID);
    socket.to(roomID).emit("user-join-room", `${userName} has joined the ${roomID}`)
    console.log(`user ${userName} joined room ${roomID}`);
  })
  socket.on("send-message", ({ id, text, user, roomID }) => {
    socket.to(roomID).emit("message", { user, text, id, type: "regular" })
  })

  socket.on("user-left-room",({user,roomID})=>{
    socket.to(roomID).emit("message",{text:`${user} left the room ${roomID}`,type: "notif"})
  })
  socket.on("user-typing",({userName,roomID})=>{
    socket.to(roomID).emit("user-typing",userName)
  })
});