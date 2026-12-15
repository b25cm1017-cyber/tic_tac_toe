
let bx = document.querySelectorAll(".box");

let homeScreen = document.querySelector("#homeScreen");
let gameScreen = document.querySelector("#gameScreen");

let computerBtn = document.querySelector("#computerBtn");
let friendBtn = document.querySelector("#friendBtn");
let backHome = document.querySelector("#backHome");

let resetBtn = document.querySelector("#resetBtn");
let nwgame = document.querySelector("#nwgame");

let msgContainer = document.querySelector("#msgContainer");
let msg = document.querySelector("#msg");

let turn = document.querySelector("#turn");
let modeTitle = document.querySelector("#modeTitle");

let xscore = document.querySelector("#xscore");
let oscore = document.querySelector("#oscore");
let drawscore = document.querySelector("#drawscore");

let xLabel = document.querySelector("#xLabel");
let oLabel = document.querySelector("#oLabel");

let currentPlayer = "X";
let gameMode = "friend";

let xWins = 0;
let oWins = 0;
let draws = 0;

const winpatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


// START GAME MODE

const startGame = (mode) => {

    gameMode = mode;

    homeScreen.classList.add("hide");
    gameScreen.classList.remove("hide");

    if (gameMode === "computer") {
        modeTitle.innerText = "You vs Smart Computer";
        xLabel.innerText = "You (X)";
        oLabel.innerText = "Computer (O)";
    } else {
        modeTitle.innerText = "Play with Friend";
        xLabel.innerText = "Player X";
        oLabel.innerText = "Player O";
    }

    xWins = 0;
    oWins = 0;
    draws = 0;

    updateScore();
    resgame();
};


// SCOREBOARD

const updateScore = () => {

    xscore.innerText = xWins;
    oscore.innerText = oWins;
    drawscore.innerText = draws;

};


// RESET BOARD

const enableBx = () => {

    for (let box of bx) {

        box.disabled = false;
        box.innerText = "";

        box.classList.remove("x", "o", "winner");
    }

};

const disableBx = () => {

    for (let box of bx) {
        box.disabled = true;
    }

};

const resgame = () => {

    enableBx();

    msgContainer.classList.add("hide");

    currentPlayer = "X";

    turn.innerText = "X";

};


// WINNER

const showwin = (winner, pattern) => {

    for (let index of pattern) {
        bx[index].classList.add("winner");
    }

    msg.innerText = `${winner} Wins!`;

    msgContainer.classList.remove("hide");

    if (winner === "X") {
        xWins++;
    } else {
        oWins++;
    }

    updateScore();

    disableBx();

};


// DRAW

const showDraw = () => {

    draws++;

    updateScore();

    msg.innerText = "It's a Draw!";

    msgContainer.classList.remove("hide");

    disableBx();

};


// CHECK WINNER

const checkwins = () => {

    for (let p of winpatterns) {

        let p1 = bx[p[0]].innerText;
        let p2 = bx[p[1]].innerText;
        let p3 = bx[p[2]].innerText;

        if (p1 !== "" && p1 === p2 && p2 === p3) {

            showwin(p1, p);

            return true;
        }

    }

    let filledBoxes = 0;

    for (let box of bx) {

        if (box.innerText !== "") {
            filledBoxes++;
        }

    }

    if (filledBoxes === 9) {

        showDraw();

        return true;
    }

    return false;

};


// SMART COMPUTER AI

const getWinner = (board) => {

    for (let p of winpatterns) {

        let a = board[p[0]];
        let b = board[p[1]];
        let c = board[p[2]];

        if (a !== "" && a === b && b === c) {
            return a;
        }

    }

    return null;

};


// MINIMAX ALGORITHM

const minimax = (board, player) => {

    let winner = getWinner(board);

    if (winner === "O") {
        return 10;
    }

    if (winner === "X") {
        return -10;
    }

    if (!board.includes("")) {
        return 0;
    }

    if (player === "O") {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {

            if (board[i] === "") {

                board[i] = "O";

                let score = minimax(board, "X");

                board[i] = "";

                bestScore = Math.max(bestScore, score);

            }

        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {

            if (board[i] === "") {

                board[i] = "X";

                let score = minimax(board, "O");

                board[i] = "";

                bestScore = Math.min(bestScore, score);

            }

        }

        return bestScore;

    }

};


// FIND BEST MOVE FOR COMPUTER

const computerMove = () => {

    let board = Array.from(bx, box => box.innerText);

    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = "O";

            let score = minimax(board, "X");

            board[i] = "";

            if (score > bestScore) {

                bestScore = score;
                bestMove = i;

            }

        }

    }

    if (bestMove !== -1) {

        bx[bestMove].innerText = "O";
        bx[bestMove].classList.add("o");
        bx[bestMove].disabled = true;

    }

    let gameOver = checkwins();

    if (!gameOver) {

        currentPlayer = "X";
        turn.innerText = "X";

    }

};


// BOX CLICK EVENT

bx.forEach((box) => {

    box.addEventListener("click", () => {

        if (box.disabled || box.innerText !== "") {
            return;
        }

        // HUMAN / PLAYER MOVE

        box.innerText = currentPlayer;

        box.classList.add(currentPlayer.toLowerCase());

        box.disabled = true;

        let gameOver = checkwins();

        if (gameOver) {
            return;
        }

        // COMPUTER MODE

        if (gameMode === "computer") {

            currentPlayer = "O";
            turn.innerText = "O";

            computerMove();

        }

        // FRIEND MODE

        else {

            currentPlayer = currentPlayer === "X" ? "O" : "X";

            turn.innerText = currentPlayer;

        }

    });

});


// BUTTON EVENTS

computerBtn.addEventListener("click", () => {
    startGame("computer");
});

friendBtn.addEventListener("click", () => {
    startGame("friend");
});

resetBtn.addEventListener("click", () => {

    xWins = 0;
    oWins = 0;
    draws = 0;

    updateScore();

    resgame();

});

nwgame.addEventListener("click", resgame);

backHome.addEventListener("click", () => {

    gameScreen.classList.add("hide");
    msgContainer.classList.add("hide");

    homeScreen.classList.remove("hide");

});
