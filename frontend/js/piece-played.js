export function play() {
    const gamePage = document.getElementById('game-page');
    const gameBoard = document.getElementById("game-board");
    const availablePieces = document.getElementById("available-pieces");
    if (!gamePage || !gameBoard || !availablePieces) return;

    availablePieces.addEventListener("touchstart", (e) => {
        const selectedPiece = e.target.closest('.available-piece');
        if (selectedPiece && selectedPiece.contains(e.target)) {
            gameBoard.addEventListener("touchstart", (e) => {
                console.log(e.target);
            }, {once: true})
        }
    })
}
