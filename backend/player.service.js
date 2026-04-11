import prisma from "./lib/prisma.js";
import Player from "./Player.js";
("./Player.js");

export async function getPlayer(playerName) {
  let player = await prisma.player.findUnique({
    where: { name: playerName },
  });
  if (!player) {
    player = new Player(playerName);
    await prisma.player.create({
      data: {
        name: playerName,
        victory: 0,
      },
    });
  }

  return player;
}
