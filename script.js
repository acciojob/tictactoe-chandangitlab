//your JS code here. If required.
const submitBtn = document.getElementById("submit");
const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");
const messageDiv = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let currentPlayer = "";
let currentSymbol = "x";
let gameActive = true;
let boardState = ["", "", "", "", "", "", "", "", ""];

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
  [0, 4, 8], [2, 4, 6]             // Diagonals
];

submitBtn.addEventListener("click", () => {
  player1 = document.getElementById("player-1").value.trim() || "Player 1";
  player2 = document.getElementById("player-2").value.trim() || "Player 2";

  currentPlayer = player1;
  setupScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  messageDiv.textContent = `${currentPlayer}, you're up`;
});

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = parseInt(cell.id) - 1;

    if (!gameActive || boardState[index] !== "") return;

    boardState[index] = currentSymbol;
    cell.textContent = currentSymbol;

    if (checkWin()) {
      messageDiv.textContent = `${currentPlayer} congratulations you won!`;
      gameActive = false;
      return;
    }

    // Switch turn
    if (currentPlayer === player1) {
      currentPlayer = player2;
      currentSymbol = "o";
    } else {
      currentPlayer = player1;
      currentSymbol = "x";
    }

    messageDiv.textContent = `${currentPlayer}, you're up`;
  });
});

function checkWin() {
  return winPatterns.some((pattern) => {
    const [a, b, c] = pattern;
    return (
      boardState[a] !== "" &&
      boardState[a] === boardState[b] &&
      boardState[a] === boardState[c]
    );
  });
}