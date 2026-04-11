import { pieceProps } from "./Piece.js";

const boardGameX = 4;
const boardGameY = 4;

export function setPieces() {
  const pieces = [];
  for (let i = 0; i < pieceProps.color.length; i++) {
    for (let j = 0; j < pieceProps.grooved.length; j++) {
      for (let k = 0; k < pieceProps.carved.length; k++) {
        for (let l = 0; l < pieceProps.shape.length; l++) {
          const layer1 = `pi-${pieceProps.color[i]} pi-${pieceProps.shape[l]}`;
          const layer2 = pieceProps.grooved[j]
            ? "pi-grooved"
            : "pi-layer2-width";
          const layer3 = pieceProps.carved[k] ? "pi-carved" : "";
          const piece = {
            color: pieceProps.color[i],
            grooved: pieceProps.grooved[j],
            carved: pieceProps.carved[k],
            shape: pieceProps.shape[l],
            styleClass: {
              layer1: layer1,
              layer2: layer2,
              layer3: layer3,
            },
          };
          setPieceId(piece);
          pieces.push(piece);
        }
      }
    }
  }
  if (pieces.length !== 16) return;

  return getRandomPieces(pieces);
}

const getRandomPieces = (pieces) => {
  const randomPieces = [];
  while (pieces.length > 0) {
    const piecesLength = pieces.length;
    const randPosition = Math.floor(Math.random() * piecesLength);
    randomPieces.push(pieces[randPosition]);
    pieces.splice(randPosition, 1);
  }

  return randomPieces;
};

export function setBoardGame() {
  const boardGame = {};
  for (let i = 0; i < boardGameX; i++) {
    for (let j = 0; j < boardGameY; j++) {
      const spot = `${i}-${j}`;
      boardGame[spot] = null;
    }
  }

  return boardGame;
}

const setPieceId = (piece) => {
  let id = "";
  id += piece.color === "natural" ? "0" : "1";
  id += piece.grooved.toString() + piece.carved.toString();
  id += piece.shape === "round" ? "0" : "1";
  piece.id = id;
  return piece;
};
