import bcrypt from "bcrypt";
import Player from "./Player.js";
import prisma from "../backend/lib/prisma.js";

export async function playerLogin(name, password, loginType) {
  if (!name || !password || !["login", "signin"].includes(loginType)) return;

  const player = await prisma.player.findUnique({ where: { name } });
  if (loginType === "signin") {
    if (player) {
      return {
        type: loginType,
        player: false,
      };
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newPlayer = new Player(name, hashedPassword, null);
      await prisma.player.create({
        data: newPlayer.getPlayer(),
      });

      return {
        type: loginType,
        player: newPlayer.getPlayer(),
      };
    }
  }

  if (!player.password) {
    return {
      type: loginType,
      player: false,
    };
  }

  const valid = await bcrypt.compare(password, player.password);

  return {
    type: !isPlayerSignin,
    player: valid ? player.getPlayer() : false,
  };
}
