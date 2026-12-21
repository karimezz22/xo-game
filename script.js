// Initialize the game and manage player turns

const cells = document.querySelectorAll(".cell");
const statusMessage = document.getElementById("status");

const board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

// 2. Track and display scores

const scores = { X: 0, O: 0, draw: 0 };

function updateScores() {
    document.getElementById("x-score").textContent = scores.X;
    document.getElementById("o-score").textContent = scores.O;
    document.getElementById("draw-score").textContent = scores.draw;
}

// 1. All possible winning combinations

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function updateTurn() {
    statusMessage.textContent = "Player " + currentPlayer + "'s turn";
    statusMessage.dataset.player = currentPlayer;
}

function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();
}

// 1. Detect a win and finish the round

function checkWin() {
    return winningPatterns.find(function (pattern) {
        return pattern.every(function (index) {
            return board[index] === currentPlayer;
        });
    });
}

function finishRound(message, player) {
    gameOver = true;
    statusMessage.textContent = message;
    statusMessage.dataset.player = player;

    // 2. Count the result exactly once
    scores[player]++;
    updateScores();

    cells.forEach(function (cell) {
        cell.disabled = true;
    });
}

// 2. Detect a draw

function checkDraw() {
    return board.every(function (cell) {
        return cell !== "";
    });
}

// 3. Highlight the winning cells

function highlightWinner(pattern) {
    pattern.forEach(function (index) {
        cells[index].classList.add("winner");
    });
}

// Place a mark on the board

function playMove(index) {
    if (gameOver || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;

    const cell = cells[index];
    cell.textContent = currentPlayer;
    cell.dataset.player = currentPlayer;
    cell.setAttribute(
        "aria-label",
        "Row " + (Math.floor(index / 3) + 1) +
        ", column " + (index % 3 + 1) + ": " + currentPlayer
    );
    cell.disabled = true;

    // 1. A win must be checked before switching players
    const winningPattern = checkWin();

    if (winningPattern) {
        // 3. Highlight the winning line
        highlightWinner(winningPattern);
        finishRound("Player " + currentPlayer + " wins!", currentPlayer);
        return;
    }

    // 2. Check for a draw only when nobody has won
    if (checkDraw()) {
        finishRound("It's a draw!", "draw");
        return;
    }

    switchPlayer();
}

cells.forEach(function (cell) {
    cell.addEventListener("click", function () {
        const index = Number(cell.dataset.index);
        playMove(index);
    });
});

// 3. Restart a round without changing the scores

function restartGame() {
    board.fill("");
    currentPlayer = "X";
    gameOver = false;

    cells.forEach(function (cell, index) {
        cell.textContent = "";
        cell.disabled = false;
        delete cell.dataset.player;
        cell.classList.remove("winner");
        cell.setAttribute(
            "aria-label",
            "Row " + (Math.floor(index / 3) + 1) +
            ", column " + (index % 3 + 1)
        );
    });

    updateTurn();
}

// 3. Reset the scores and start a fresh match

function resetScores() {
    scores.X = 0;
    scores.O = 0;
    scores.draw = 0;

    updateScores();
    restartGame();
}

document.getElementById("restart-btn").addEventListener("click", restartGame);
document.getElementById("reset-btn").addEventListener("click", resetScores);

updateScores();
updateTurn();
