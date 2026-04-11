import { settleOpponent } from "@/start.js";
import { reicevingPice } from "@/play.js";
import { io } from "socket.io-client";

const socket = io();

export function handleSocket() {
  addOpponent();

  console.log("handle Sockets ready");
}

function addOpponent() {
  const mainBody = document.getElementById("main-body");
  if (!mainBody) return;

  const player = JSON.parse(localStorage.getItem("player"));

  socket.emit("registerPlayer", player.name);
  socket.on("opponentReady", (opponent) => {
    settleOpponent(opponent);
  });
}

socket.on("pieceReceived", (pieceId) => reicevingPice(pieceId));


export default socket;