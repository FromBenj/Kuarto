import express from "express";
import path from "node:path";
import { playerLogin } from "../backend/login.js";
import { setPieces } from "../backend/piece.js";
import session from "express-session";
import { fileURLToPath } from "url";
import { log } from "node:console";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function expressConfig(app, sessionMiddleware) {
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "../frontend/views"));
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "../public")));
  app.use(sessionMiddleware);
}

export function setRoutes(app) {
  app.route("/welcome").get((req, res) => {
    req.session.start = true;
    res.render("welcome");
  });

  app.route("/login").get((req, res) => {
    const knownPlayer = req.session.known ?? false;
    res.render("login");
  });

  app.get("/", (req, res) => {
    if (!req.session.player) return res.redirect("/welcome");
    const pieces = setPieces();

    res.render("index", { pieces });
  });

  app.post("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/login");
  });

  // API
  app.post("/api/welcome", (req, res) => {
    req.session.known = req.body.known;
    console.log(req.body.known);
    return res.status(200).json({ success: "success!" });
  });

  app.post("/api/login", async (req, res) => {
    const playerName = req.body.name;
    const password = req.body.password;
    const loginType = req.body.loginType;
    const loginResult = await playerLogin(playerName, password, loginType);
    if (!loginResult) return;
    if (loginResult.type && !loginResult.player) {
      return res.status(401).json({ message: "wrong player name or password" });
    }
    if (!loginResult.type && !loginResult.player) {
      return res
        .status(409)
        .json({ message: "player with this name already exists" });
    }
    const player = loginResult.player;
    req.session.player = {
      name: player.name,
      victory: player.victory,
      avatar: player.avatar,
    };
    res.json(req.session.player);
  });

  app.get("/api/player", (req, res) => {
    const player = req.session.player;
    if (!player) res.status(404).json(null);
    
    res.json(JSON.stringify(player));
  })
}
