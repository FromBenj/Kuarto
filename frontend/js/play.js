export function handlePieces() {
 selectePiece();
}

function selectePiece() {
  const availablePieces = document.querySelectorAll(".available-pieces");
  if (!availablePieces.length) return;

    availablePieces.forEach((piece) => {
        piece.addEventListener("touchstart", (e) => {
            const piece = e.currentTarget;
            const slideYStart = e.touches[0].clientY;
            // removeSelection(availablePieces);
            // piece.classList.add("pi-selected");

            piece.addEventListener("touchend", (e) => {
                const slideYEnd = e.changedTouches[0].clientY; 
                // if (!e.target.closest(".available-pieces")) {
                // removeSelection(availablePieces);
            
                if (slideYStart > slideYEnd) {
                    console.log("emit choisen piece", piece.id);
                    socket.emit("pieceSelection", piece.id);
                    piece.style.opacity="0";
                }
            }, {once: true});
        });
    })  
};

const removeSelection = (pieces) => {
    if (!pieces.length) return;

   pieces.forEach((piece) => {
        if (piece.classList.contains("pi-selected")) {
          piece.classList.remove("pi-selected");
        }
      });
}


export function reicevingPice(pieceId) {
  if (pieceId.length !== 4 || Number.isNaN(parseInt(pieceId))) {
    throw new Error("it is not a valid piece Id");
  }

  const selectedPiece = document.querySelector()
}
// function selectSpot(selectedPiece) {
//     const spots = document.querySelectorAll('.spot');
//     if (!spots.length) return;

//     spots.forEach((spot) => {
//     spot.addEventListener("touchstart", (e) => {
//         const spotData = spot.dataset
//         if ()

//             //Remove all the foreach

//     })
//     STOP