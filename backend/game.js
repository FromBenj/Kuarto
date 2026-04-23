const colsNbr = 4;
const rowNbr = 4;

// Create new Game entity ?

export async function getGame(player1, player2) {
  let game = await findGame(player1, player2);
  if (!game) {
    game = await prisma.game.create({
      data: {
        state: initialGameBoard(),
        players: {
          connect: [{ id: player1.id }, { id: player2.id }],
        },
      },
    });
  }
  return game;
}

function initialGameBoard() {
  let gameBoard = [];
  for (let i = 0; i < colsNbr; i++) {
    for (let j = 0; j < rowNbr; j++) {
      const spot = {
        col: i,
        row: j,
        playerId: null,
      };
      gameBoard.push(spot);
    }
  }

  return gameBoard;
}

const findGame = async (player1, player2) => {
  const game = await prisma.game.findFirst({
    where: {
      AND: [
        { players: { some: { id: player1.id } } },
        { players: { some: { id: player2.id } } },
      ],
    },
  });
  return game !== null;
};
