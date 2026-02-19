let score = 0;
let cross = true;
let isDay = true;
let startBtn = document.getElementById("startBtn");
let startScreen = document.getElementById("startScreen");
let obstacle = document.querySelector(".obstacle");


let highScore = localStorage.getItem("highScore") || 0;

let gameContainer = document.querySelector(".gameContainer");
let restartBtn = document.getElementById("restartBtn");

let audioGameOver = new Audio('game_over.mp3');
let audioGameStart = new Audio('game_start.mp3');

/* Start as day */
gameContainer.classList.add("day");


document.onkeydown = function (e) {

    let dino = document.querySelector('.dino');

    audioGameStart.currentTime = 0;
    audioGameStart.play();

    if (e.keyCode == 38) {

        dino.classList.add('animateDino');

        setTimeout(() => {
            dino.classList.remove('animateDino');
        }, 800);
    }

    else if (e.keyCode == 39) {

        let dinoX = parseInt(window.getComputedStyle(dino, null)
            .getPropertyValue('left'));

        dino.style.left = (dinoX + 120) + "px";
    }

    else if (e.keyCode == 37) {

        let dinoX = parseInt(window.getComputedStyle(dino, null)
            .getPropertyValue('left'));

        dino.style.left = (dinoX - 120) + "px";
    }

    /* speed increase */
    setTimeout(() => {

        let obstacle = document.querySelector('.obstacle');

        let aniDur = parseFloat(window.getComputedStyle(obstacle, null)
            .getPropertyValue('animation-duration'));

        let newDur = aniDur - 0.01;

        obstacle.style.animationDuration = newDur + 's';

    }, 500);
};



setInterval(() => {

    let dino = document.querySelector('.dino');
    let gameOver = document.querySelector('.gameOver');
    let obstacle = document.querySelector('.obstacle');
    let scoreCount = document.getElementById('scoreCount');

    let dx = parseInt(window.getComputedStyle(dino, null)
        .getPropertyValue('left'));

    let dy = parseInt(window.getComputedStyle(dino, null)
        .getPropertyValue('top'));

    let ox = parseInt(window.getComputedStyle(obstacle, null)
        .getPropertyValue('left'));

    let oy = parseInt(window.getComputedStyle(obstacle, null)
        .getPropertyValue('top'));

    let offsetX = Math.abs(dx - ox);
    let offsetY = Math.abs(dy - oy);

    /* GAME OVER */
    if (offsetX < 73 && offsetY < 52) {

        gameOver.style.visibility = 'visible';
        obstacle.classList.remove('animateObstacle');
        scoreCount.style.visibility = 'hidden';

        restartBtn.style.display = "block";

        audioGameOver.play();
    }

    /* SCORE */
    else if (offsetX < 100 && cross) {

        score += 2;
        updateScore(score);

        cross = false;

        setTimeout(() => {
            cross = true;
        }, 1000);
    }

}, 100);



function updateScore(score) {

    if (score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
    }

    document.getElementById('scoreCount').innerHTML =
        "Score: " + score + " | High Score: " + highScore;
}


/* Restart */
restartBtn.addEventListener("click", () => {
    window.location.reload();
});


/* Day Night Toggle */
setInterval(() => {

    if (isDay) {
        gameContainer.classList.remove("day");
        gameContainer.classList.add("night");
    }
    else {
        gameContainer.classList.remove("night");
        gameContainer.classList.add("day");
    }

    isDay = !isDay;

}, 10000);

window.onload = function () {

    let startBtn = document.getElementById("startBtn");
    let startScreen = document.getElementById("startScreen");
    let obstacle = document.querySelector(".obstacle");

    startBtn.addEventListener("click", () => {

        startScreen.style.display = "none";

        obstacle.classList.add("animateObstacle");

    });

};

