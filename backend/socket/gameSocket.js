export default function gameSocket(sockets, players) {
  setPlayersPosition(sockets, players);
}

function setPlayersPosition(sockets, players) {
  const randPosition = Math.floor(Math.random() * 2);
  players[0].position = position[randPosition];
  sockets[0].request.session.player = players[0];
  sockets[0].request.session.save();
  sockets[0].emit("start-position", players[0].position);

  players[1].position = position[1 - randPosition];
  sockets[1].request.session.player = players[1];
  sockets[1].request.session.save();
  sockets[1].emit("start-position", players[1].position);
}
