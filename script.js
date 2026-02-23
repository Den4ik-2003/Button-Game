// ----- Function Random Number -----
function getRandomInt(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled);
}

// ----- Change Level -----
const levelEazyButton = document.getElementById("eazy");
const levelMediumButton = document.getElementById("medium");
const levelHardButton = document.getElementById("hard");
let startButtonNumber = document.querySelector("#startButton");

let level = "eazy";

function updateActiveLevel(levelGame) {
    levelEazyButton.classList.remove("active");
    levelMediumButton.classList.remove("active");
    levelHardButton.classList.remove("active");
    if (levelGame === "eazy") {
        level = "eazy";
        levelEazyButton.classList.add("active");
    } else if (levelGame === "medium") {
        level = "medium";
        levelMediumButton.classList.add("active");
    } else if (levelGame === "hard") {
        level = "hard";
        levelHardButton.classList.add("active");
    }
}

levelEazyButton.addEventListener("click", function () {
    updateActiveLevel("eazy");
});

levelMediumButton.addEventListener("click", function () {
    updateActiveLevel("medium");
});

levelHardButton.addEventListener("click", function () {
    updateActiveLevel("hard");
});

// ----- Record -----
const showRecord = document.getElementById("show-records-btn");
const recordSidebar = document.getElementById("records-sidebar");

showRecord.addEventListener("click", function () {
    if (recordSidebar.style.display === "block") {
        recordSidebar.style.display = "none";
    } else {
        recordSidebar.style.display = "block";
    }
});

// ----- Start Game -----
const startButton = document.getElementById("start-btn");
const gameField = document.getElementById("game-field");
const startScreen = document.querySelector(".start-screen");

startButton.addEventListener("click", function () {
    gameField.style.display = "flex";
    startScreen.style.display = "none";
    recordSidebar.style.display = "none";
    
    setTimeout(() => {
        startButtonNumber.innerText = "4";
        setTimeout(() => {
            startButtonNumber.innerText = "3";
            setTimeout(() => {
                startButtonNumber.innerText = "2";
                setTimeout(() => {
                    startButtonNumber.innerText = "1";
                    setTimeout(() => {
                        startButtonNumber.innerText = "Старт!";
                        setTimeout(() => {
                            startButtonNumber.innerText = "";
                            document.getElementById("point").style.display = "block";
                            document.querySelector(".timer").style.display = "flex";
                            gameMusic.currentTime = 0;
                            gameMusic.play();
                            playGame();
                        }, 1000);
                    }, 1000);
                }, 1000);
            }, 1000);
        }, 1000);
    }, 1000);
});

// ----- Play Game -----
const point = document.getElementById("point");
const timer = document.querySelector(".timer");
const timerMin = document.getElementById("timerMin");
const timerSec = document.getElementById("timerSec");
let pointUpdate = 0;
let gameActive = true;
let circles = [];
let spawnInterval;
let moveInterval;

function playGame() {
    gameActive = true;
    startSpawningCircles();
    
    const intervalId = setInterval(() => {
        if (!gameActive) {
            clearInterval(intervalId);
            return;
        }
        
        let min = Number(timerMin.innerText);
        let sec = Number(timerSec.innerText);
        
        if (min === 0 && sec === 0) {
            clearInterval(intervalId);
            gameEnd();
            return;
        }
        
        if (sec === 0) {
            sec = 59;
            min -= 1;
        } else {
            sec -= 1;
        }
        
        timerMin.innerText = min < 10 ? `0${min}` : min;
        timerSec.innerText = sec < 10 ? `0${sec}` : sec;
    }, 1000);
}

// ----- Circles -----
const userWidthScreen = window.innerWidth;
const userHeightScreen = window.innerHeight;
const colors = ["#ff4757", "#ff6b81", "#ffa502", "#ff7f50", "#ff6348", "#ff4757", "#ff6b81", "#ffa502", "#ff7f50", "#ff6348"];

function startSpawningCircles() {
    let spawnRate;
    let moveRate;
    let maxCircles;
    let circleSize;
    
    if (level === "eazy") {
        spawnRate = 800;
        moveRate = 2000;
        maxCircles = 10;
        circleSize = 100;
    } else if (level === "medium") {
        spawnRate = 500;
        moveRate = 1500;
        maxCircles = 12;
        circleSize = 75;
    } else {
        spawnRate = 300;
        moveRate = 800;
        maxCircles = 15;
        circleSize = 50;
    }
    
    spawnInterval = setInterval(() => {
        if (!gameActive) {
            clearInterval(spawnInterval);
            return;
        }
        
        if (circles.length < maxCircles) {
            createCircle(circleSize);
        }
    }, spawnRate);
    
    moveInterval = setInterval(() => {
        if (!gameActive) {
            clearInterval(moveInterval);
            return;
        }
        moveAllCircles();
    }, moveRate);
}

function createCircle(size) {
    const newCircle = document.createElement("div");
    newCircle.className = "circle";
    newCircle.style.width = size + "px";
    newCircle.style.height = size + "px";
    newCircle.style.position = "absolute";
    newCircle.style.borderRadius = "50%";
    newCircle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    newCircle.style.cursor = "pointer";
    newCircle.style.display = "block";
    newCircle.style.zIndex = "999";
    newCircle.style.boxShadow = "0 0 15px rgba(255, 71, 87, 0.5)";
    newCircle.style.transition = "all 0.1s ease";
    
    newCircle.addEventListener("click", function(e) {
        e.stopPropagation();
        if (!gameActive) return;
        pointUpdate++;
        point.innerText = `${pointUpdate} очків`;
        this.remove();
        
        const index = circles.indexOf(this);
        if (index > -1) {
            circles.splice(index, 1);
        }
    });
    
    gameField.appendChild(newCircle);
    circles.push(newCircle);
    setRandomPosition(newCircle, size);
}

function setRandomPosition(circle, size) {
    circle.style.top = `${getRandomInt(size, userHeightScreen - size)}px`;
    circle.style.left = `${getRandomInt(size, userWidthScreen - size)}px`;
}

function moveAllCircles() {
    circles.forEach(circle => {
        const size = parseInt(circle.style.width);
        setRandomPosition(circle, size);
    });
}

function removeAllCircles() {
    circles.forEach(circle => circle.remove());
    circles = [];
    if (spawnInterval) {
        clearInterval(spawnInterval);
    }
    if (moveInterval) {
        clearInterval(moveInterval);
    }
}

// ----- Game End -----
const nowRecordEazy = document.getElementById("record-easy");
const nowRecordMedium = document.getElementById("record-medium");
const nowRecordHard = document.getElementById("record-hard");
const eazyRecord = Number(localStorage.getItem("eazyRecord")) || 0;
const mediumRecord = Number(localStorage.getItem("mediumRecord")) || 0;
const hardRecord = Number(localStorage.getItem("hardRecord")) || 0;

nowRecordEazy.innerText = `Легкий: ${eazyRecord}`;
nowRecordMedium.innerText = `Середній: ${mediumRecord}`;
nowRecordHard.innerText = `Важкий: ${hardRecord}`;

const modalEnd = document.getElementById("modalEnd");
const closeModal = document.getElementById("closeModal");
const finalScore = document.getElementById("finalScore");
const elseRecord = document.getElementById("elseRecord");

function gameEnd() {
    gameActive = false;
    gameMusic.pause();
    gameMusic.currentTime = 0;
    removeAllCircles();
    timer.style.display = "none";
    point.style.display = "none";
    gameField.style.display = "none";
    
    if (level === "eazy") {
        const eazyRecord = Number(localStorage.getItem("eazyRecord")) || 0;
        if (pointUpdate > eazyRecord) {
            localStorage.setItem("eazyRecord", pointUpdate);
            nowRecordEazy.innerText = `Легкий: ${pointUpdate}`;
            elseRecord.innerText = "🏆 Новий рекорд!";
        } else {
            elseRecord.innerText = "";
        }
    } else if (level === "medium") {
        const mediumRecord = Number(localStorage.getItem("mediumRecord")) || 0;
        if (pointUpdate > mediumRecord) {
            localStorage.setItem("mediumRecord", pointUpdate);
            nowRecordMedium.innerText = `Середній: ${pointUpdate}`;
            elseRecord.innerText = "🏆 Новий рекорд!";
        } else {
            elseRecord.innerText = "";
        }
    } else if (level === "hard") {
        const hardRecord = Number(localStorage.getItem("hardRecord")) || 0;
        if (pointUpdate > hardRecord) {
            localStorage.setItem("hardRecord", pointUpdate);
            nowRecordHard.innerText = `Важкий: ${pointUpdate}`;
            elseRecord.innerText = "🏆 Новий рекорд!";
        } else {
            elseRecord.innerText = "";
        }
    }
    
    finalScore.innerText = pointUpdate;
    modalEnd.style.display = "flex";
}

closeModal.addEventListener("click", function () {
    modalEnd.style.display = "none";
    startScreen.style.display = "block";
    recordSidebar.style.display = "block";
    pointUpdate = 0;
    point.innerText = "0 очків";
    timerMin.innerText = "01";
    timerSec.innerText = "00";
    startButtonNumber.innerText = "5";
    gameActive = false;
    removeAllCircles();
});

// ----- Music -----
const gameMusic = document.getElementById("gameMusic");