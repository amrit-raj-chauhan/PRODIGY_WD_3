const boardElement = document.getElementById("board");
const statusElement = document.querySelector(".status");
let board = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;


const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], 
  [0, 3, 6], [1, 4, 7], [2, 5, 8], 
  [0, 4, 8], [2, 4, 6]             
];


function createBoard() {
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.dataset.index = index;
    cellDiv.textContent = cell;
    cellDiv.addEventListener("click", handleClick);
    boardElement.appendChild(cellDiv);
  });
}


function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] || gameOver) return;
  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin()) {
    statusElement.textContent = `Player ${currentPlayer} Wins! 🎉`;
    gameOver = true;
    return;
  }
  if (board.every(cell => cell)) {
    statusElement.textContent = "It's a Draw! 🤝";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusElement.textContent = `Player ${currentPlayer}'s Turn`;
}


function checkWin() {
  return winPatterns.some(pattern =>
    pattern.every(index => board[index] === currentPlayer)
  );
}


function resetGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameOver = false;
  statusElement.textContent = `Player ${currentPlayer}'s Turn`;
  createBoard();
}


createBoard();
