import "./main.scss";

import { welcomeFlow } from "@/welcome.js";
import { login } from "./js/login";
import gameStart from "./js/start.js";
import { play } from "./js/piece-played.js";
import { handlePieces } from "./js/play.js";
import { displayNameInput } from "@/another-account.js";

document.addEventListener("DOMContentLoaded", async () => {
  welcomeFlow();
  login();
  await gameStart();
  play();
  handlePieces();
  displayNameInput();
});

console.log("main.js is working well 🫰!");
