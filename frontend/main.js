import "./main.scss";

import gameStart from "@/start.js";
import { play } from "@/piece-played.js";
import setPlayers from "@/login.js";
import {handleSocket } from "@/socket.js";
import { handlePieces } from "@/play.js";
import { displayNameInput } from "@/another-account.js";

document.addEventListener("DOMContentLoaded", () => {
  setPlayers();
  handleSocket();
  gameStart();
  play();
  handlePieces();
  displayNameInput();
});

console.log("main.js is working well 🫰!");
