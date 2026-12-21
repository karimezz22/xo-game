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

function playMove(index) {
    // 3. Prevent moves on occupied cells
    if (board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;

    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.dataset.player = currentPlayer;
    cell.disabled = true;

    switchPlayer();
}

cells.forEach(function (cell) {
    cell.addEventListener("click", function () {
        const index = Number(cell.dataset.index);
        playMove(index);
    });
});