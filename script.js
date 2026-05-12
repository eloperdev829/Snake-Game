const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const box = 20;

let snake = [];
let food = {};
let direction = "RIGHT";
let score = 0;
let game = null;

let highScore = localStorage.getItem("snakeHighScore") || 0;
highScoreText.innerText = highScore;

function initGame() {
    snake = [
        { x: 200, y: 200 }
    ];

    direction = "RIGHT";
    score = 0;

    scoreText.innerText = score;

    createFood();
    draw();
}

function createFood() {
    food = {
        x: Math.floor(Math.random() * 30) * box,
        y: Math.floor(Math.random() * 30) * box
    };
}

function drawBoard() {
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "#00ff99" : "#00cc66";

        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }
}

function drawFood() {
    ctx.fillStyle = "red";

    ctx.fillRect(food.x, food.y, box, box);
}

function moveSnake() {
    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;

    if (
        headX < 0 ||
        headY < 0 ||
        headX >= canvas.width ||
        headY >= canvas.height ||
        collision(headX, headY)
    ) {
        clearInterval(game);
        alert("Game Over");
        return;
    }

    const newHead = {
        x: headX,
        y: headY
    };

    if (headX === food.x && headY === food.y) {
        score++;
        scoreText.innerText = score;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("snakeHighScore", highScore);
            highScoreText.innerText = highScore;
        }

        createFood();
    } else {
        snake.pop();
    }

    snake.unshift(newHead);
}

function collision(x, y) {
    for (let i = 0; i < snake.length; i++) {
        if (snake[i].x === x && snake[i].y === y) {
            return true;
        }
    }

    return false;
}

function draw() {
    drawBoard();
    drawFood();
    drawSnake();
    moveSnake();
}

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    }

    if (event.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }

    if (event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    }

    if (event.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    }
});

startBtn.addEventListener("click", () => {
    if (!game) {
        game = setInterval(draw, 100);
    }
});

restartBtn.addEventListener("click", () => {
    clearInterval(game);
    game = null;
    initGame();
});

initGame();