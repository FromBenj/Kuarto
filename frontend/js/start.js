import gsap from "gsap";

export default function gameStart() {
  const gamePage = document.getElementById("game-page");
  if (!gamePage) return;

  initialPiecesAnimation();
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

export function settleOpponent(opponent) {
  const opponentProfile = document.getElementById("opponent-profile");
  const opponentName = document.getElementById("opponent-name");  
  if (!opponentProfile || !opponentName) return;

  opponentName.innerText = opponent.name;
  renderOpponent(opponentProfile);
}

const renderOpponent = (opponentProfile) => {
  if (!opponentProfile) return;
  gsap.fromTo(
    opponentProfile,
    { opacity: 0 },
    { opacity: 1, duration: 1, ease: "power2.out" },
  );
};

// async function initializeBoardGame() {
//
//     fet
//
//     localStorage.setItem("boardGame", JSON.stringify(boardGame));
//
// }
