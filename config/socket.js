import prisma from "../backend/lib/prisma.js";

export function onConnection(io, socket) {
  const clientsCount = io.engine.clientsCount;
  console.log("Number Of players: ", clientsCount);
  if (clientsCount > 2) {
    console.log("sorry server is full");
    socket.emit("serverFull", "Server is full");
    socket.disconnect();
  }
}

