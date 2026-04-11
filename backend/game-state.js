export function gameStateInit() {
  return {
    players: {
      current: null,
      next: null,
    },
    turn: 0,
  };
}
