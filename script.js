const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const message = document.getElementById("message");

const box = 20;

let snake;
let food;
let direction;
let score = 0;
let game;
let running = false;

let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
highScoreText.textContent = highScore;

function createGame() {
    snake = [
        { x: 200, y: 200 },
        { x: 180, y: 200 },
        { x: 160, y: 200 }
    ];

    direction = "RIGHT";
    score = 0;
    scoreText.textContent = score;
    food = createFood();

    message.textContent = "Game Started!";

    running = true;

    clearInterval(game);
    game = setInterval(drawGame, 120);
}

function createFood() {
    let position;

    do {
        position = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };
    } while (snake && snake.some(part =>
        part.x === position.x && part.y === position.y
    ));

    return position;
}

function drawGame() {
    ctx.fillStyle = "#06130c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#4dff88" : "#22c55e";
        ctx.fillRect(part.x, part.y, box - 2, box - 2);
    });

    // Draw apple
    ctx.font = "18px Arial";
    ctx.fillText("🍎", food.x, food.y + 18);

    let head = { ...snake[0] };

    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;

    // Wall collision
    if (
        head.x < 0 ||
        head.x >= canvas.width ||
        head.y < 0 ||
        head.y >= canvas.height
    ) {
        endGame();
        return;
    }

    const eating = head.x === food.x && head.y === food.y;

    // Self collision
    const bodyToCheck = eating ? snake : snake.slice(0, -1);

    if (bodyToCheck.some(part =>
        part.x === head.x && part.y === head.y
    )) {
        endGame();
        return;
    }

    snake.unshift(head);

    if (eating) {
        score += 10;
        scoreText.textContent = score;

        if (score > highScore) {
            highScore = score;
            highScoreText.textContent = highScore;
            localStorage.setItem("snakeHighScore", highScore);
        }

        food = createFood();
    } else {
        snake.pop();
    }
}

function endGame() {
    clearInterval(game);
    running = false;
    message.textContent = "GAME OVER! Your Score: " + score;
}

document.addEventListener("keydown", function(event) {
    const keys = {
        ArrowLeft: "LEFT",
        ArrowRight: "RIGHT",
        ArrowUp: "UP",
        ArrowDown: "DOWN"
    };

    const newDirection = keys[event.key];

    if (!newDirection) return;

    event.preventDefault();

    if (!running) return;

    if (newDirection === "LEFT" && direction !== "RIGHT") {
        direction = "LEFT";
    } else if (newDirection === "RIGHT" && direction !== "LEFT") {
        direction = "RIGHT";
    } else if (newDirection === "UP" && direction !== "DOWN") {
        direction = "UP";
    } else if (newDirection === "DOWN" && direction !== "UP") {
        direction = "DOWN";
    }
});

document.getElementById("startBtn").addEventListener("click", createGame);

document.getElementById("restartBtn").addEventListener("click", createGame);

// Show the empty game board
ctx.fillStyle = "#06130c";
ctx.fillRect(0, 0, canvas.width, canvas.height);