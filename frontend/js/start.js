import gsap from "gsap";
import axios from "axios";
import { io } from "socket.io-client";
import getPlayer from "./player";

const socket = io();

export default async function gameStart() {
  const gamePage = document.getElementById("game-page");
  const player = await getPlayer();
  if (!gamePage || !player) return;

  initialPiecesAnimation();
  settleOpponents(socket, player);
}

function initialPiecesAnimation() {
  const initialPieces = document.querySelectorAll(".available-pieces");
  if (!initialPieces.length) return;

  gsap.to(initialPieces, {
    opacity: 1,
    duration: 0.6,
    stagger: 0.1,
    ease: "power1.out",
  });
}

function settleOpponents(socket, player) {
  const playerName = document.getElementById("player-name");
  if (!playerName || !player) return;
  playerName.innerText = player.name;

  socket.on("new-player", (name) => {
    console.log("your opponent is: ", name);
    renderOpponent(name);

    socket.emit("new-player", () => {
      player.name;
    });
  });
}

function renderOpponent(name) {
  const waitingSpinner = document.getElementById("waiting-spinner");
  const opponentName = document.getElementById("opponent-name");

  if (!waitingSpinner || !opponentName) return;

  const tl = gsap.timeline({
    onStart: () => (opponentName.innerText = name),
    onComplete: () => {
      waitingSpinner.style.display = "none";
      socket.on("start-position", (position) => {
        setInitialPosition(position);
      });
    },
  });

  tl.to(opponentName, {
    opacity: 1,
    duration: 1,
    ease: "power2.out",
  }).fromTo(
    waitingSpinner,
    { opacity: 1 },
    { opacity: 0, duration: 1, ease: "power2.out" },
  );
}

function giveInitialPosition(position) {
  console.log(position);
}
