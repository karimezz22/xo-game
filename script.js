const cells = document.querySelectorAll(".cell");
const statusMessage = document.getElementById("status");

const board = Array(9).fill("");
let currentPlayer = "X";

function updateTurn() {
    statusMessage.textContent = "Player " + currentPlayer + "'s turn";
    statusMessage.dataset.player = currentPlayer;
}

function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();
}

updateTurn();