const cells = [...document.querySelectorAll(".cell")];
const status = document.getElementById("status");
const resetButton = document.getElementById("reset");
const backgroundColorPicker = document.getElementById("background-color");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function setBackgroundColor(color) {
  document.documentElement.style.setProperty("--page-background", color);
  backgroundColorPicker.value = color;
  try {
    localStorage.setItem("tic-tac-toe-background", color);
  } catch (error) {
    // The chosen color still works for this page view if storage is unavailable.
  }
}

try {
  const savedColor = localStorage.getItem("tic-tac-toe-background");
  if (savedColor && /^#[0-9a-f]{6}$/i.test(savedColor)) {
    backgroundColorPicker.value = savedColor;
    document.documentElement.style.setProperty("--page-background", savedColor);
  }
} catch (error) {
  // Use the default background if browser storage is unavailable.
}

backgroundColorPicker.addEventListener("input", event => {
  setBackgroundColor(event.target.value);
});

function playTurn(index) {
  if (!gameActive || board[index]) return;

  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;
  cells[index].setAttribute("aria-label", `Square ${index + 1}: ${currentPlayer}`);

  const winningLine = winningLines.find(line =>
    line.every(position => board[position] === currentPlayer)
  );

  if (winningLine) {
    status.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
    winningLine.forEach(position => {
      cells[position].style.background = "#bbf7d0";
    });
    cells.forEach(cell => cell.disabled = true);
    return;
  }

  if (board.every(value => value)) {
    status.textContent = "It's a draw!";
    gameActive = false;
    cells.forEach(cell => cell.disabled = true);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  status.textContent = `Player ${currentPlayer}'s turn`;
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameActive = true;
  status.textContent = "Player X's turn";

  cells.forEach((cell, index) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.style.background = "";
    cell.setAttribute("aria-label", `Square ${index + 1}`);
  });
}

cells.forEach(cell => {
  cell.addEventListener("click", () => playTurn(Number(cell.dataset.index)));
});

resetButton.addEventListener("click", resetGame);
