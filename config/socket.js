import prisma from "../backend/lib/prisma.js";
import onConnection from "../backend/socket/onConnection.js";
import gameSocket from "../backend/socket/gameSocket.js";

export default function socketLogic(io) {
  io.use((socket, next) => {
    sessionMiddleware(socket.request, {}, next);
  });

  const { players, sockets, game, position, receiver } = gameVariables();

  io.on("connection", (socket) => {
    onConnection(io, socket);

    const player = socket.request.session.player;
    if (!player) return;

    players.push(player);
    sockets.push(socket);

    if (players.length > 2) return;

    socket.emit("new-player", players[0].name);
    socket.broadcast.emit("new-player", player.name);

    if (isGameReady(players, sockets)) {
      gameSocket(sockets, players);
    }
    socket.on("disconnect", () => {
      players = players.filter((p) => p.name !== player.name);
    });
  });
}

const isGameReady = (players, sockets) => {
  return players.length === 2 && sockets.length === 2;
};

const gameVariables = () => ({
  players: [],
  sockets: [],
  game: {},
  position: ["giver", "receiver"],
  receiver: null,
});
