import express from "express";
import path from "node:path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function configureExpress(app) {
  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "../frontend/views"));
  app.use(express.json());
  app.use(
    session({
      secret: "secret-key",
      resave: false,
      saveUninitialized: false,
    }),
  );
  app.use(express.static(path.join(__dirname, "dist")));
}

export function checkLogin(req, res, next) {
  const openPaths = ["/login", "/api/login"];
  if (openPaths.includes(req.path)) {
    return next();
  }
  if (!req.session.player) {
    return res.redirect("/login");
  }
  next();
}

export function setRoutes(app) {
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
}
