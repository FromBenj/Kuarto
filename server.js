import express from "express";
import session from "express-session";
import { createServer } from "node:http";
import { Server } from "socket.io";
import prisma from "./backend/lib/prisma.js";
import { setBoardGame, setPieces } from "./backend/initialization.js";
import path from "path";
import { fileURLToPath } from "url";
import { getPlayer } from "./backend/player.service.js";

export const app = express();
const server = createServer(app);
const io = new Server(server);

const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "frontend/views"));

app.use(express.json());
app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: false,
  }),
);

function checkLogin(req, res, next) {
  const openPaths = ["/login", "/api/login"];
  if (openPaths.includes(req.path)) {
    return next();
  }
  if (!req.session.player) {
    return res.redirect("/login");
  }
  next();
}

app.use(checkLogin);
app.use(express.static(path.join(__dirname, "dist")));

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/", (req, res) => {
  setBoardGame();
  const pieces = setPieces();

  res.render("index", { pieces });
});

app.post("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

// API
app.post("/api/login", async (req, res) => {
  const playerName = req.body.name;
  const player = await getPlayer(playerName);
  if (!player) {
    return res.status(404).json({ error: "no player get/set" });
  }
  req.session.player = player;
  res.json(req.session.player);
});


// Socket.io
const players = new Map();

io.on("connection", (socket) => {
  const clientsCount = io.engine.clientsCount;
  console.log("number Of Players: ", clientsCount);
  if (clientsCount > 2) {
    socket.emit("error", "Server is full");
    socket.disconnect();
  }
  if (clientsCount === 2) {
    console.log("2nd user")
  }

  // in idex.ejs send name of the person and then etc....
  socket.on("registerPlayer", async (playerName) => {
    players.set(socket.id, { id: socket.id, name: playerName });
    const currentPlayers = Array.from(players.values());
    const otherPlayer = currentPlayers.find(
      (player) => player.name !== playerName,
    );
    if (!otherPlayer) return;
    const [player, opponent] = await Promise.all([
      prisma.player.findUnique({ where: { name: playerName } }),
      prisma.player.findUnique({ where: { name: otherPlayer.name } }),
    ]);
    socket.emit("opponentReady", opponent);
    socket.broadcast.emit("opponentReady", player);
  });
  
  socket.on("piecePicked", async(pieceId) => {
    socket .broadcast.emit("pieceReceived", pieceId)
  })

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

server.listen(3000, () => {
  console.log("server running at http://localhost:3000");
});
