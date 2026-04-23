import { reicevingPice } from "@/play.js";
import { io } from "socket.io-client";

const socket = io();

function addOpponent() {
  const mainBody = document.getElementById("main-body");
  if (!mainBody) return;

  const player = JSON.parse(localStorage.getItem("player"));

  socket.emit("registerPlayer", player.name);

}

socket.on("pieceReceived", (pieceId) => reicevingPice(pieceId));


export default socket;