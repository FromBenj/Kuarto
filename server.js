import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { expressConfig } from "./config/express.js";
import { setRoutes } from "./config/express.js";
import socketLogic from "./config/socket.js";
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
socketLogic(io);

server.listen(3000, () => {
  console.log("server running at http://localhost:3000");
});
