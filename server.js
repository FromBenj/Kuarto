import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { expressConfig } from "./config/express.js";
import { setRoutes } from "./config/express.js";
import { onConnection } from "./config/socket.js";
import session from "express-session";

export const app = express();
const server = createServer(app);
const io = new Server(server);

// Middleware to connect Express and Socket.io
const sessionMiddleware = session({
  secret: "secret-key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24,
    secure: false, // TO CHANGE in prod
    sameSite: "lax",
  },
});

// Express
expressConfig(app, sessionMiddleware);
setRoutes(app);

// Socket.io
io.use((socket, next) => {
  sessionMiddleware(socket.request, {}, next);
});

const players = [];
const sockets = [];
const position = ["giver", "receiver"];
let receiver = null;
io.on("connection", (socket) => {
  onConnection(io, socket);

  const player = socket.request.session.player;
  if (!player) return;

  players.push(player);
  sockets.push(socket);
  if (players.length > 2) return;

  socket.emit("new-player", players[0].name);
  socket.broadcast.emit("new-player", player.name);

  if (players.length == 2) {
    const randPosition = Math.floor(Math.random() * 2);
    
    players[0].position = position[randPosition];
    sockets[0].request.session.player = players[0];
    sockets[0].request.session.save();
    sockets[0].emit("start-position", players[0].position);

    players[1].position = position[1 - randPosition];
    sockets[1].request.session.player = players[1];
    sockets[1].request.session.save();
    sockets[1].emit("start-position", players[1].position);
  }
  socket.on("disconnect", () => {
    players = players.filter((p) => p.name !== player.name);
  });
});

server.listen(3000, () => {
  console.log("server running at http://localhost:3000");
});
