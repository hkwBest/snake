const canvas = document.querySelector("#gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.querySelector("#score");
const bestScoreEl = document.querySelector("#bestScore");
const meterLabelEl = document.querySelector("#meterLabel");
const meterEl = document.querySelector("#meter");
const modeHintEl = document.querySelector("#modeHint");
const statusIcons = document.querySelector("#statusIcons");
const boostFill = document.querySelector("#boostFill");
const missionTextEl = document.querySelector("#missionText");
const comboBar = document.querySelector("#comboBar");
const comboTextEl = document.querySelector("#comboText");
const comboPop = document.querySelector("#comboPop");
const achievementPop = document.querySelector("#achievementPop");
const overlay = document.querySelector("#overlay");
const statusText = document.querySelector("#statusText");
const startButton = document.querySelector("#startButton");
const startInfo = document.querySelector("#startInfo");
const startModeEl = document.querySelector("#startMode");
const startMissionEl = document.querySelector("#startMission");
const startAchievementsEl = document.querySelector("#startAchievements");
const startSkinEl = document.querySelector("#startSkin");
const resultGrid = document.querySelector("#resultGrid");
const resultScoreEl = document.querySelector("#resultScore");
const resultBestEl = document.querySelector("#resultBest");
const resultSurvivalEl = document.querySelector("#resultSurvival");
const resultFoodsEl = document.querySelector("#resultFoods");
const resultSpecialEl = document.querySelector("#resultSpecial");
const resultMissionEl = document.querySelector("#resultMission");
const resultRewardEl = document.querySelector("#resultReward");
const resultAchievementsEl = document.querySelector("#resultAchievements");
const pauseButton = document.querySelector("#pauseButton");
const musicButton = document.querySelector("#musicButton");
const boardWrap = document.querySelector(".board-wrap");
const controlButtons = document.querySelectorAll("[data-direction]");
const modeButtons = document.querySelectorAll("[data-mode]");
const historyList = document.querySelector("#historyList");
const clearHistoryButton = document.querySelector("#clearHistoryButton");
const dashButton = document.querySelector("#dashButton");
const skinList = document.querySelector("#skinList");
const skinHint = document.querySelector("#skinHint");

const text = {
  pause: "\u6682\u505c",
  pauseGame: "\u6682\u505c\u6e38\u620f",
  resume: "\u7ee7\u7eed",
  resumeGame: "\u7ee7\u7eed\u6e38\u620f",
  paused: "\u5df2\u6682\u505c",
  gameOver: "\u6e38\u620f\u7ed3\u675f",
  timeUp: "\u65f6\u95f4\u5230",
  playAgain: "\u518d\u6765\u4e00\u5c40",
  startGame: "\u5f00\u59cb\u6e38\u620f",
  speed: "\u901f\u5ea6",
  time: "\u65f6\u95f4",
  noEffect: "\u65e0\u7279\u6548",
  slow: "\u5168\u5c40\u51cf\u901f",
  double: "\u53cc\u500d\u5f97\u5206",
  shield: "\u62a4\u76fe",
  magnet: "\u78c1\u94c1",
  cloak: "\u9690\u8eab",
  dash: "\u51b2\u523a",
  missionDone: "\u5df2\u5b8c\u6210",
  missionReward: "\u5956\u52b1",
  emptyHistory: "\u8fd8\u6ca1\u6709\u6210\u7ee9",
};

const missionTemplates = [
  {
    id: "survive45",
    label: "\u5b58\u6d3b 45 \u79d2",
    target: 45,
    reward: 50,
  },
  {
    id: "special3",
    label: "\u5403\u5230 3 \u4e2a\u7279\u6b8a\u98df\u7269",
    target: 3,
    reward: 60,
  },
  {
    id: "shield1",
    label: "\u7528\u62a4\u76fe\u6321 1 \u6b21\u4f24\u5bb3",
    target: 1,
    reward: 70,
  },
  {
    id: "cloak1",
    label: "\u8ba9\u654c\u4eba\u6d88\u5931 1 \u6b21",
    target: 1,
    reward: 55,
  },
  {
    id: "score150",
    label: "\u8fbe\u5230 150 \u5206",
    target: 150,
    reward: 50,
  },
];

const achievementCatalog = [
  { id: "score100", label: "\u7b2c\u4e00\u6b21\u8fbe\u5230 100 \u5206" },
  { id: "shieldBlock", label: "\u7b2c\u4e00\u6b21\u7528\u62a4\u76fe\u6321\u4f24\u5bb3" },
  { id: "magnetEat", label: "\u7b2c\u4e00\u6b21\u5403\u5230\u78c1\u94c1" },
  { id: "cloakEat", label: "\u7b2c\u4e00\u6b21\u8ba9\u654c\u4eba\u6d88\u5931" },
  { id: "survive60", label: "\u5355\u5c40\u5b58\u6d3b 60 \u79d2" },
  { id: "special5", label: "\u5355\u5c40\u5403\u5230 5 \u4e2a\u7279\u6b8a\u98df\u7269" },
  { id: "firstFever", label: "\u7b2c\u4e00\u6b21\u8fdb\u5165 Fever" },
];

const skinCatalog = [
  {
    id: "classic",
    label: "\u7ecf\u5178\u7eff",
    requirement: "\u9ed8\u8ba4\u89e3\u9501",
    colors: { head: "#7cffb3", body: "#41e48d", eye: "#082016", glow: "rgba(124, 255, 179, 0.45)" },
  },
  {
    id: "ice",
    label: "\u51b0\u84dd",
    requirement: "100 \u5206\u89e3\u9501",
    achievement: "score100",
    colors: { head: "#a5f3fc", body: "#38bdf8", eye: "#07212c", glow: "rgba(165, 243, 252, 0.48)" },
  },
  {
    id: "gold",
    label: "\u91d1\u8272",
    requirement: "\u7528\u62a4\u76fe\u6321\u4f24\u5bb3",
    achievement: "shieldBlock",
    colors: { head: "#ffe08a", body: "#facc15", eye: "#2a1d04", glow: "rgba(250, 204, 21, 0.5)" },
  },
  {
    id: "shadow",
    label: "\u6697\u5f71",
    requirement: "\u8fdb\u5165 Fever",
    achievement: "firstFever",
    colors: { head: "#d8b4fe", body: "#7c3aed", eye: "#12051f", glow: "rgba(216, 180, 254, 0.48)" },
  },
  {
    id: "rainbow",
    label: "\u5f69\u8679",
    requirement: "\u5403\u5230 5 \u4e2a\u7279\u6b8a\u98df\u7269",
    achievement: "special5",
    rainbow: true,
    colors: { head: "#ffffff", body: "#41e48d", eye: "#111111", glow: "rgba(255, 255, 255, 0.5)" },
  },
];

const modeConfig = {
  classic: {
    label: "\u7ecf\u5178",
    hint: "\u8eb2\u5f00\u7ea2\u8272\u969c\u788d\u548c\u8ffd\u8e2a\u654c\u4eba",
  },
  wrap: {
    label: "\u7a7f\u5899",
    hint: "\u53ef\u4ee5\u7a7f\u5899\uff0c\u4f46\u7ea2\u8272\u5371\u9669\u7269\u4ecd\u7136\u81f4\u547d",
  },
  timed: {
    label: "\u9650\u65f6",
    hint: "60 \u79d2\u5185\u8eb2\u907f\u654c\u4eba\u5e76\u5c3d\u91cf\u62ff\u9ad8\u5206",
  },
};

const foodTypes = {
  normal: { points: 10, color: "#ff6a4a", glow: "rgba(255, 106, 74, 0.45)", radius: 8 },
  gold: { points: 30, color: "#ffd166", glow: "rgba(255, 209, 102, 0.5)", radius: 9 },
  slow: { points: 10, color: "#4dabf7", glow: "rgba(77, 171, 247, 0.5)", radius: 8 },
  double: { points: 10, color: "#c084fc", glow: "rgba(192, 132, 252, 0.5)", radius: 8 },
  shield: { points: 10, color: "#5eead4", glow: "rgba(94, 234, 212, 0.5)", radius: 9 },
  magnet: { points: 10, color: "#f472b6", glow: "rgba(244, 114, 182, 0.5)", radius: 9 },
  cloak: { points: 10, color: "#a3e635", glow: "rgba(163, 230, 53, 0.5)", radius: 9 },
};

const boardSize = canvas.width;
const timedSeconds = 60;
const snakeRadius = 9;
const baseLength = 86;
const growthPerFood = 24;
const frameDelay = 1000 / 60;
const turnRate = 0.18;
const maxDashEnergy = 100;
const obstacleRadius = 10;
const enemyRadius = 8;
const comboWindow = 4000;
const feverDuration = 6000;

let snake = [];
let snakeLength = baseLength;
let food = { x: 300, y: 210, type: "normal", bornAt: Date.now() };
let angle = 0;
let targetAngle = 0;
let score = 0;
let bestScore = Number(localStorage.getItem("snakeBestScore")) || 0;
let speedLevel = 1;
let moveSpeed = 2.25;
let timerId = null;
let secondTimerId = null;
let gameState = "ready";
let currentMode = "classic";
let timeLeft = timedSeconds;
let effect = null;
let powerups = {};
let dashEnergy = maxDashEnergy;
let dashActive = false;
let invulnerableUntil = 0;
let enemyHiddenUntil = 0;
let obstacles = [];
let enemy = null;
let survivalSeconds = 0;
let foodsEaten = 0;
let specialFoodsEaten = 0;
let shieldBlocks = 0;
let cloaksUsed = 0;
let mission = null;
let comboCount = 0;
let comboUntil = 0;
let feverUntil = 0;
let lastComboTier = 0;
let feverAnnounced = false;
let unlockedAchievements = readAchievements();
let newAchievements = [];
let selectedSkinId = localStorage.getItem("snakeSkin") || "classic";
let pointerActive = false;
let audioContext = null;
let musicEnabled = localStorage.getItem("snakeMusic") !== "off";
let musicTimerId = null;
let musicStep = 0;
let nextMusicTime = 0;
let history = readHistory();

bestScoreEl.textContent = bestScore;
resetGame();
renderHistory();
renderSkins();
updateMusicButton();
draw();

function resetGame() {
  snake = [];
  for (let i = 0; i < 24; i += 1) {
    snake.push({ x: 190 - i * 5, y: boardSize / 2 });
  }
  snakeLength = baseLength;
  angle = 0;
  targetAngle = 0;
  score = 0;
  speedLevel = 1;
  moveSpeed = 2.25;
  timeLeft = timedSeconds;
  effect = null;
  powerups = {};
  dashEnergy = maxDashEnergy;
  dashActive = false;
  invulnerableUntil = 0;
  enemyHiddenUntil = 0;
  obstacles = [];
  enemy = createEnemy();
  survivalSeconds = 0;
  foodsEaten = 0;
  specialFoodsEaten = 0;
  shieldBlocks = 0;
  cloaksUsed = 0;
  mission = createMission();
  comboCount = 0;
  comboUntil = 0;
  feverUntil = 0;
  lastComboTier = 0;
  feverAnnounced = false;
  newAchievements = [];
  dashButton.disabled = false;
  dashButton.classList.remove("is-active");
  pointerActive = false;
  food = createFood("magnet");
  updateObstacles();
  stopTimers();
  updateMission();
  updateStartInfo();
  updateHud();
}

function startGame() {
  if (gameState === "over") {
    resetGame();
  }

  gameState = "playing";
  overlay.classList.remove("is-visible");
  pauseButton.setAttribute("aria-label", text.pauseGame);
  pauseButton.title = text.pause;
  pauseButton.textContent = "II";
  scheduleNextMove();
  scheduleSeconds();
  playTone(560, 0.05, "sine");
  startMusic();
  draw();
}

function pauseGame() {
  if (gameState !== "playing") {
    return;
  }

  gameState = "paused";
  setDash(false);
  stopTimers();
  showOverlay(text.paused, text.resumeGame);
  pauseButton.setAttribute("aria-label", text.resumeGame);
  pauseButton.title = text.resume;
  pauseButton.textContent = ">";
}

function endGame(message = text.gameOver) {
  if (gameState === "over") {
    return;
  }

  gameState = "over";
  setDash(false);
  stopTimers();
  saveScore();
  updateHud();
  showResults(message);
  playTone(130, 0.22, "sawtooth");
  vibrate([50, 40, 80]);
}

function stopTimers() {
  clearTimeout(timerId);
  clearInterval(secondTimerId);
}

function scheduleNextMove() {
  clearTimeout(timerId);
  timerId = window.setTimeout(() => {
    step();
    if (gameState === "playing") {
      scheduleNextMove();
    }
  }, frameDelay);
}

function scheduleSeconds() {
  clearInterval(secondTimerId);
  secondTimerId = window.setInterval(() => {
    if (gameState !== "playing") {
      return;
    }

    survivalSeconds += 1;
    if (currentMode === "timed") {
      timeLeft -= 1;
      if (timeLeft <= 0) {
        timeLeft = 0;
        endGame(text.timeUp);
      }
    }
    updateMission();
    checkAchievements();
    updateHud();
  }, 1000);
}

function step() {
  updateEffect();
  updateDashEnergy();
  applyMagnet();
  updateObstacles();
  updateEnemy();
  angle = turnToward(angle, targetAngle, turnRate);

  const head = snake[0];
  let nextHead = {
    x: head.x + Math.cos(angle) * getMoveSpeed(),
    y: head.y + Math.sin(angle) * getMoveSpeed(),
  };

  if (currentMode === "wrap") {
    nextHead = wrapPosition(nextHead);
  }

  snake.unshift(nextHead);
  trimSnake();

  if (hasCollided(nextHead)) {
    if (useShield(nextHead)) {
      updateHud();
      draw();
      return;
    }
    endGame();
    draw();
    return;
  }

  if (distance(nextHead, food) <= snakeRadius + foodTypes[food.type].radius + 2) {
    const wasMagnetCatch = powerups.magnet && food.magnetized;
    eatFood(food.type);
    if (wasMagnetCatch) {
      playTone(920, 0.09, "sine");
      window.setTimeout(() => playTone(1180, 0.08, "sine"), 45);
    }
    food = createFood();
  }

  updateHud();
  draw();
}

function turnToward(current, target, amount) {
  const diff = Math.atan2(Math.sin(target - current), Math.cos(target - current));
  return current + Math.max(-amount, Math.min(amount, diff));
}

function trimSnake() {
  let total = 0;

  for (let i = 1; i < snake.length; i += 1) {
    total += distance(snake[i - 1], snake[i]);
    if (total > snakeLength) {
      snake.length = i + 1;
      return;
    }
  }
}

function eatFood(type) {
  updateCombo();
  const multiplier = getScoreMultiplier();
  foodsEaten += 1;
  if (type !== "normal") {
    specialFoodsEaten += 1;
  }
  score += Math.round(foodTypes[type].points * multiplier);
  snakeLength += type === "shield" || type === "magnet" || type === "cloak" ? growthPerFood * 0.5 : growthPerFood;
  speedLevel = Math.floor(score / 70) + 1;
  moveSpeed = Math.min(4.2, 2.25 + (speedLevel - 1) * 0.18);

  if (type === "slow") {
    effect = { type: "slow", endsAt: Date.now() + 6000 };
  }

  if (type === "double") {
    effect = { type: "double", endsAt: Date.now() + 7000 };
  }

  if (type === "shield") {
    powerups.shield = { endsAt: Date.now() + 9000 };
  }

  if (type === "magnet") {
    powerups.magnet = { endsAt: Date.now() + 8500 };
    unlockAchievement("magnetEat");
  }

  if (type === "cloak") {
    cloaksUsed += 1;
    enemyHiddenUntil = Date.now() + 5000;
    knockEnemyAway();
    unlockAchievement("cloakEat");
  }

  bestScore = Math.max(bestScore, score);
  localStorage.setItem("snakeBestScore", String(bestScore));
  updateObstacles();
  updateMission();
  checkAchievements();
  const comboTone = Math.min(980, 520 + comboCount * 28);
  playTone(type === "gold" || type === "magnet" || isFeverActive() ? Math.max(780, comboTone) : comboTone, type === "magnet" ? 0.11 : 0.07, "triangle");
  vibrate(18);
}

function updateCombo() {
  const now = Date.now();
  const wasFeverActive = isFeverActive();
  comboCount = now <= comboUntil ? comboCount + 1 : 1;
  comboUntil = now + comboWindow;

  if (comboCount >= 10) {
    feverUntil = Math.max(feverUntil, now + feverDuration);
  }

  const comboTier = getComboTier();
  if (comboTier > lastComboTier && comboTier < 3) {
    lastComboTier = comboTier;
    showComboPop(`Combo x${comboCount}  ${getComboMultiplier()}x`, comboTier === 2 ? "strong" : "normal");
    playComboCue(comboTier);
  }

  if (!wasFeverActive && isFeverActive() && !feverAnnounced) {
    feverAnnounced = true;
    lastComboTier = 3;
    showComboPop("FEVER 2x", "fever");
    playFeverCue();
    unlockAchievement("firstFever");
  }
}

function getComboMultiplier() {
  const tier = getComboTier();
  if (tier >= 3) return 2;
  if (tier === 2) return 1.5;
  if (tier === 1) return 1.2;
  return 1;
}

function getComboTier() {
  if (isFeverActive() || comboCount >= 10) return 3;
  if (comboCount >= 6) return 2;
  if (comboCount >= 3) return 1;
  return 0;
}

function getScoreMultiplier() {
  const doubleMultiplier = effect?.type === "double" ? 2 : 1;
  return doubleMultiplier * getComboMultiplier();
}

function isFeverActive() {
  return Date.now() < feverUntil;
}

function hasCollided(head) {
  const hitWall =
    currentMode !== "wrap" &&
    (head.x < snakeRadius || head.y < snakeRadius || head.x > boardSize - snakeRadius || head.y > boardSize - snakeRadius);

  if (hitWall) {
    return true;
  }

  if (Date.now() < invulnerableUntil) {
    return false;
  }

  if (obstacles.some((obstacle) => distance(head, obstacle) < snakeRadius + obstacleRadius)) {
    return true;
  }

  if (enemy && Date.now() >= enemyHiddenUntil && distance(head, enemy) < snakeRadius + enemyRadius) {
    return true;
  }

  for (let i = 24; i < snake.length; i += 1) {
    if (distance(head, snake[i]) < snakeRadius * 1.45) {
      return true;
    }
  }

  return false;
}

function useShield(head) {
  if (!powerups.shield && Date.now() >= invulnerableUntil) {
    return false;
  }

  if (powerups.shield) {
    delete powerups.shield;
    shieldBlocks += 1;
    unlockAchievement("shieldBlock");
    snakeLength = Math.max(baseLength, snakeLength - 34);
    playTone(320, 0.12, "square");
    vibrate([30, 20, 30]);
  }

  invulnerableUntil = Date.now() + 1300;
  resolveShieldCollision(head);
  knockEnemyAway();
  updateMission();
  return true;
}

function resolveShieldCollision(head) {
  if (head.x < snakeRadius || head.y < snakeRadius || head.x > boardSize - snakeRadius || head.y > boardSize - snakeRadius) {
    head.x = Math.min(boardSize - snakeRadius, Math.max(snakeRadius, head.x));
    head.y = Math.min(boardSize - snakeRadius, Math.max(snakeRadius, head.y));

    if (head.x <= snakeRadius + 1) {
      angle = 0;
    } else if (head.x >= boardSize - snakeRadius - 1) {
      angle = Math.PI;
    } else if (head.y <= snakeRadius + 1) {
      angle = Math.PI / 2;
    } else if (head.y >= boardSize - snakeRadius - 1) {
      angle = -Math.PI / 2;
    } else {
      angle += Math.PI;
    }

    targetAngle = angle;
  } else {
    snake.splice(18);
    angle += Math.PI / 2;
    targetAngle = angle;
  }
}

function updateObstacles() {
  const wantedCount = Math.min(5, 2 + Math.floor(score / 110));

  while (obstacles.length < wantedCount) {
    obstacles.push(createObstacle());
  }

  if (obstacles.length > wantedCount) {
    obstacles.length = wantedCount;
  }
}

function createObstacle() {
  let obstacle;

  do {
    obstacle = {
      x: 28 + Math.random() * (boardSize - 56),
      y: 28 + Math.random() * (boardSize - 56),
      wobble: Math.random() * Math.PI * 2,
    };
  } while (!isSafeDangerPosition(obstacle));

  return obstacle;
}

function createEnemy() {
  const side = Math.floor(Math.random() * 4);
  const margin = 36;
  const enemyStart = [
    { x: margin, y: margin },
    { x: boardSize - margin, y: margin },
    { x: boardSize - margin, y: boardSize - margin },
    { x: margin, y: boardSize - margin },
  ][side];

  return { ...enemyStart, angle: Math.random() * Math.PI * 2 };
}

function updateEnemy() {
  if (!enemy || gameState !== "playing") {
    return;
  }

  if (Date.now() < enemyHiddenUntil) {
    return;
  }

  const head = snake[0];
  const slowMultiplier = effect?.type === "slow" ? 0.42 : 1;
  const enemySpeed = Math.min(1.55, 0.65 + score / 350) * slowMultiplier;
  const wantedAngle = Math.atan2(head.y - enemy.y, head.x - enemy.x);
  enemy.angle = turnToward(enemy.angle, wantedAngle, 0.045);
  enemy.x += Math.cos(enemy.angle) * enemySpeed;
  enemy.y += Math.sin(enemy.angle) * enemySpeed;

  if (currentMode === "wrap") {
    enemy = { ...enemy, ...wrapPosition(enemy) };
  } else {
    enemy.x = Math.min(boardSize - enemyRadius, Math.max(enemyRadius, enemy.x));
    enemy.y = Math.min(boardSize - enemyRadius, Math.max(enemyRadius, enemy.y));
  }
}

function knockEnemyAway() {
  if (!enemy) {
    return;
  }

  const head = snake[0];
  const awayAngle = Math.atan2(enemy.y - head.y, enemy.x - head.x);
  enemy.x = Math.min(boardSize - enemyRadius, Math.max(enemyRadius, enemy.x + Math.cos(awayAngle) * 55));
  enemy.y = Math.min(boardSize - enemyRadius, Math.max(enemyRadius, enemy.y + Math.sin(awayAngle) * 55));
  enemy.angle = awayAngle;
}

function isSafeDangerPosition(point) {
  const head = snake[0] || { x: boardSize / 2, y: boardSize / 2 };
  const awayFromSnake = snake.every((part) => distance(part, point) > 34);
  const awayFromHead = distance(head, point) > 110;
  const awayFromFood = distance(food, point) > 46;
  const awayFromObstacles = obstacles.every((obstacle) => distance(obstacle, point) > 44);
  return awayFromSnake && awayFromHead && awayFromFood && awayFromObstacles;
}

function wrapPosition(position) {
  return {
    x: (position.x + boardSize) % boardSize,
    y: (position.y + boardSize) % boardSize,
  };
}

function createFood(forcedType) {
  let nextFood;

  do {
    nextFood = {
      x: 24 + Math.random() * (boardSize - 48),
      y: 24 + Math.random() * (boardSize - 48),
      type: forcedType || randomFoodType(),
      bornAt: Date.now(),
    };
  } while (!isSafeFoodPosition(nextFood));

  return nextFood;
}

function isSafeFoodPosition(point) {
  const awayFromSnake = snake.every((part) => distance(part, point) >= 26);
  const awayFromObstacles = obstacles.every((obstacle) => distance(obstacle, point) >= 34);
  const awayFromEnemy = !enemy || distance(enemy, point) >= 38;
  return awayFromSnake && awayFromObstacles && awayFromEnemy;
}

function randomFoodType() {
  const roll = Math.random();
  if (roll < 0.1) return "gold";
  if (roll < 0.18) return "slow";
  if (roll < 0.26) return "double";
  if (roll < 0.34) return "shield";
  if (roll < 0.42) return "magnet";
  if (roll < 0.5) return "cloak";
  return "normal";
}

function setDirection(nextDirection) {
  const angleMap = {
    up: -Math.PI / 2,
    down: Math.PI / 2,
    left: Math.PI,
    right: 0,
  };

  if (angleMap[nextDirection] === undefined || gameState !== "playing") {
    return;
  }

  pointerActive = false;
  targetAngle = angleMap[nextDirection];
}

function pointSnakeAt(clientX, clientY) {
  if (gameState !== "playing") {
    return;
  }

  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const x = (clientX - rect.left) * scaleX;
  const y = (clientY - rect.top) * scaleY;
  const head = snake[0];

  pointerActive = true;
  targetAngle = Math.atan2(y - head.y, x - head.x);
}

function updateEffect() {
  if (effect && Date.now() >= effect.endsAt) {
    effect = null;
  }

  if (comboCount > 0 && Date.now() > comboUntil && !isFeverActive()) {
    comboCount = 0;
    lastComboTier = 0;
    feverAnnounced = false;
  }

  Object.keys(powerups).forEach((key) => {
    if (Date.now() >= powerups[key].endsAt) {
      delete powerups[key];
    }
  });
}

function getMoveSpeed() {
  updateEffect();
  const dashBoost = dashActive && dashEnergy > 0 ? 1.65 : 1;
  if (effect?.type === "slow") {
    return moveSpeed * 0.62 * dashBoost;
  }
  return moveSpeed * dashBoost;
}

function updateDashEnergy() {
  if (dashActive && dashEnergy > 0) {
    dashEnergy = Math.max(0, dashEnergy - (isFeverActive() ? 0.82 : 1.4));
  } else {
    dashEnergy = Math.min(maxDashEnergy, dashEnergy + 0.42);
  }

  if (dashEnergy <= 0) {
    dashActive = false;
  }

  dashButton.disabled = dashEnergy < 12 && !dashActive;
  dashButton.classList.toggle("is-active", dashActive);
}

function applyMagnet() {
  if (!powerups.magnet) {
    food.magnetized = false;
    return;
  }

  const head = snake[0];
  const magnetDistance = distance(head, food);
  const magnetRange = isFeverActive() ? 150 : 112;

  if (magnetDistance > magnetRange || magnetDistance < 4) {
    food.magnetized = false;
    return;
  }

  food.magnetized = true;
  const pull = Math.min(isFeverActive() ? 14 : 10, 3.2 + (magnetRange - magnetDistance) * 0.08);
  food.x += ((head.x - food.x) / magnetDistance) * pull;
  food.y += ((head.y - food.y) / magnetDistance) * pull;
}

function updateHud() {
  updateEffect();
  scoreEl.textContent = score;
  bestScoreEl.textContent = bestScore;
  updateComboHud();
  updateArenaHud();

  if (currentMode === "timed") {
    meterLabelEl.textContent = text.time;
    meterEl.textContent = timeLeft;
  } else {
    meterLabelEl.textContent = text.speed;
    meterEl.textContent = speedLevel;
  }

  modeHintEl.textContent = modeConfig[currentMode].hint;

}

function updateArenaHud() {
  boostFill.style.width = `${Math.round(dashEnergy)}%`;
  document.body.classList.toggle("is-fever", isFeverActive());
  boardWrap.classList.toggle("is-fever", isFeverActive());
  boardWrap.classList.toggle("is-danger", isEnemyClose());
  renderStatusIcons();
}

function isEnemyClose() {
  return enemy && Date.now() >= enemyHiddenUntil && distance(snake[0], enemy) < 72;
}

function renderStatusIcons() {
  const chips = [];
  if (effect?.type === "slow") chips.push({ label: "SLOW", color: "#4dabf7" });
  if (effect?.type === "double") chips.push({ label: "x2", color: "#c084fc" });
  if (powerups.shield || Date.now() < invulnerableUntil) chips.push({ label: "SHD", color: "#5eead4" });
  if (powerups.magnet) chips.push({ label: "MAG", color: "#f472b6" });
  if (Date.now() < enemyHiddenUntil) chips.push({ label: "HIDE", color: "#a3e635" });
  if (dashActive) chips.push({ label: "BST", color: "#ffd166" });

  statusIcons.innerHTML = "";
  if (chips.length === 0) {
    const chip = document.createElement("i");
    chip.className = "status-chip";
    chip.textContent = "OK";
    chip.style.setProperty("--chip", "#93aaa5");
    statusIcons.append(chip);
    return;
  }

  chips.forEach((item) => {
    const chip = document.createElement("i");
    chip.className = "status-chip";
    chip.textContent = item.label;
    chip.style.setProperty("--chip", item.color);
    statusIcons.append(chip);
  });
}

function updateComboHud() {
  const feverActive = isFeverActive();
  comboBar.classList.toggle("is-fever", feverActive);

  if (feverActive) {
    comboTextEl.textContent = `Fever ${Math.ceil((feverUntil - Date.now()) / 1000)}s`;
  } else if (comboCount > 1) {
    comboTextEl.textContent = `x${comboCount}  ${getComboMultiplier()}x`;
  } else {
    comboTextEl.textContent = "x0";
  }
}

function createMission() {
  const pool =
    currentMode === "timed"
      ? missionTemplates.filter((item) => item.id !== "survive45")
      : missionTemplates;
  const template = pool[Math.floor(Math.random() * pool.length)];
  return { ...template, completed: false };
}

function updateMission() {
  if (!mission) {
    return;
  }

  const progress = getMissionProgress(mission.id);
  const cappedProgress = Math.min(progress, mission.target);

  if (!mission.completed && progress >= mission.target) {
    mission.completed = true;
    score += mission.reward;
    bestScore = Math.max(bestScore, score);
    localStorage.setItem("snakeBestScore", String(bestScore));
    playTone(980, 0.1, "triangle");
    window.setTimeout(() => playTone(1240, 0.1, "triangle"), 70);
    vibrate([20, 20, 40]);
  }

  missionTextEl.textContent = mission.completed
    ? `${mission.label} ${text.missionDone} +${mission.reward}`
    : `${mission.label} ${cappedProgress}/${mission.target}`;
}

function getMissionProgress(id) {
  if (id === "survive45") return survivalSeconds;
  if (id === "special3") return specialFoodsEaten;
  if (id === "shield1") return shieldBlocks;
  if (id === "cloak1") return cloaksUsed;
  if (id === "score150") return score;
  return 0;
}

function checkAchievements() {
  if (score >= 100) unlockAchievement("score100");
  if (survivalSeconds >= 60) unlockAchievement("survive60");
  if (specialFoodsEaten >= 5) unlockAchievement("special5");
}

function unlockAchievement(id) {
  if (unlockedAchievements.includes(id)) {
    return;
  }

  const achievement = achievementCatalog.find((item) => item.id === id);
  if (!achievement) {
    return;
  }

  unlockedAchievements = [...unlockedAchievements, id];
  newAchievements = [...newAchievements, achievement];
  localStorage.setItem("snakeAchievements", JSON.stringify(unlockedAchievements));
  renderSkins();
  showAchievementPop(achievement.label);
  playAchievementCue();
}

function readAchievements() {
  try {
    const saved = JSON.parse(localStorage.getItem("snakeAchievements")) || [];
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function renderSkins() {
  skinList.innerHTML = "";

  if (!isSkinUnlocked(getSelectedSkin())) {
    selectedSkinId = "classic";
    localStorage.setItem("snakeSkin", selectedSkinId);
  }

  skinCatalog.forEach((skin) => {
    const button = document.createElement("button");
    const swatch = document.createElement("span");
    const unlocked = isSkinUnlocked(skin);

    button.className = "skin-button";
    button.type = "button";
    button.title = unlocked ? skin.label : skin.requirement;
    button.setAttribute("aria-label", unlocked ? skin.label : `${skin.label} ${skin.requirement}`);
    button.disabled = !unlocked;
    button.classList.toggle("is-active", skin.id === selectedSkinId);

    swatch.className = "skin-swatch";
    swatch.style.setProperty("--swatch", skin.rainbow ? "linear-gradient(135deg, #ff6a4a, #ffd166, #41e48d, #38bdf8, #c084fc)" : skin.colors.body);
    swatch.style.setProperty("--swatch-glow", skin.colors.glow);

    button.append(swatch);
    button.addEventListener("click", () => {
      selectedSkinId = skin.id;
      localStorage.setItem("snakeSkin", selectedSkinId);
      renderSkins();
      draw();
    });

    skinList.append(button);
  });

  const selected = getSelectedSkin();
  skinHint.textContent = `${selected.label} - ${isSkinUnlocked(selected) ? "\u5df2\u89e3\u9501" : selected.requirement}`;
  updateStartInfo();
}

function getSelectedSkin() {
  return skinCatalog.find((skin) => skin.id === selectedSkinId) || skinCatalog[0];
}

function isSkinUnlocked(skin) {
  return true;
}

function updateStartInfo() {
  if (!mission) {
    return;
  }

  startModeEl.textContent = `${modeConfig[currentMode].label} - ${modeConfig[currentMode].hint}`;
  startMissionEl.textContent = mission.label;
  startAchievementsEl.textContent = `${unlockedAchievements.length}/${achievementCatalog.length}`;
  startSkinEl.textContent = getSelectedSkin().label;
}

function showOverlay(message, buttonLabel, showStartInfo = false) {
  resultGrid.hidden = true;
  startInfo.hidden = !showStartInfo;
  if (showStartInfo) {
    updateStartInfo();
  }
  statusText.textContent = message;
  startButton.textContent = buttonLabel;
  overlay.classList.add("is-visible");
}

function showResults(message) {
  startInfo.hidden = true;
  resultScoreEl.textContent = score;
  resultBestEl.textContent = bestScore;
  resultSurvivalEl.textContent = `${survivalSeconds}s`;
  resultFoodsEl.textContent = foodsEaten;
  resultSpecialEl.textContent = specialFoodsEaten;
  resultMissionEl.textContent = mission?.completed ? text.missionDone : "\u672a\u5b8c\u6210";
  resultRewardEl.textContent = mission?.completed ? `+${mission.reward}` : "+0";
  resultAchievementsEl.textContent =
    newAchievements.length > 0 ? newAchievements.map((item) => item.label).join(" / ") : "\u65e0";
  resultGrid.hidden = false;
  statusText.textContent = message;
  startButton.textContent = text.playAgain;
  overlay.classList.add("is-visible");
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBoard();
  drawObstacles();
  drawEnemy();
  drawFood();
  drawSnake();
}

function drawBoard() {
  const gradient = ctx.createRadialGradient(boardSize * 0.5, boardSize * 0.45, 20, boardSize * 0.5, boardSize * 0.5, boardSize * 0.75);
  gradient.addColorStop(0, isFeverActive() ? "#17101c" : "#0f1a24");
  gradient.addColorStop(0.55, "#081119");
  gradient.addColorStop(1, "#05090f");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i <= boardSize; i += 40) {
    const major = i % 120 === 0;
    ctx.strokeStyle = major ? "rgba(55, 248, 255, 0.075)" : "rgba(255, 255, 255, 0.024)";
    ctx.lineWidth = major ? 1 : 0.8;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, boardSize);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(boardSize, i);
    ctx.stroke();
  }

  ctx.strokeStyle = isFeverActive() ? "rgba(255, 209, 102, 0.18)" : "rgba(255, 43, 214, 0.07)";
  ctx.lineWidth = 1.4;
  ctx.strokeRect(12, 12, boardSize - 24, boardSize - 24);
}

function drawSnake() {
  const skin = getSelectedSkin();
  for (let i = snake.length - 1; i >= 0; i -= 1) {
    const part = snake[i];
    const progress = 1 - i / Math.max(1, snake.length - 1);
    const radius = snakeRadius * (0.72 + progress * 0.3);
    const bodyColor = skin.rainbow ? getRainbowColor(progress, Date.now()) : skin.colors.body;

    ctx.fillStyle = i === 0 ? skin.colors.head : colorWithAlpha(bodyColor, 0.55 + progress * 0.38);
    ctx.shadowColor = i === 0 ? skin.colors.glow : "transparent";
    ctx.shadowBlur = i === 0 ? 12 : 0;
    ctx.beginPath();
    ctx.arc(part.x, part.y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  const head = snake[0];
  if (powerups.shield || Date.now() < invulnerableUntil) {
    ctx.strokeStyle = "rgba(94, 234, 212, 0.75)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(head.x, head.y, snakeRadius * 1.75, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (powerups.magnet) {
    drawMagnetField(head);
  }

  const eyeOffset = snakeRadius * 0.42;
  drawEye(head.x + Math.cos(angle - 0.55) * eyeOffset, head.y + Math.sin(angle - 0.55) * eyeOffset);
  drawEye(head.x + Math.cos(angle + 0.55) * eyeOffset, head.y + Math.sin(angle + 0.55) * eyeOffset);
}

function drawMagnetField(head) {
  const now = Date.now();
  const fever = isFeverActive();
  const baseRadius = fever ? 76 : 58;
  const color = fever ? "255, 209, 102" : "244, 114, 182";

  drawWavyRing(head.x, head.y, baseRadius, 1.8, 20, now / 210, `rgba(${color}, ${fever ? 0.4 : 0.32})`);
  drawWavyRing(head.x, head.y, baseRadius * 0.82, 1.4, 24, -now / 260, `rgba(${color}, ${fever ? 0.3 : 0.24})`);

  if (food.magnetized) {
    drawMagnetTethers(head, color);
  }
}

function drawWavyRing(x, y, radius, wave, frequency, phase, strokeStyle) {
  const segments = 180;

  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 2;
  ctx.beginPath();

  for (let i = 0; i <= segments; i += 1) {
    const theta = (i / segments) * Math.PI * 2;
    const ripple = Math.sin(theta * frequency + phase) * wave;
    const px = x + Math.cos(theta) * (radius + ripple);
    const py = y + Math.sin(theta) * (radius + ripple);

    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }

  ctx.closePath();
  ctx.stroke();
}

function drawMagnetTethers(head, color) {
  const distanceToFood = distance(head, food);
  const alpha = Math.min(0.55, Math.max(0.18, 1 - distanceToFood / 220));
  const angleToFood = Math.atan2(food.y - head.y, food.x - head.x);
  const normal = angleToFood + Math.PI / 2;

  ctx.strokeStyle = `rgba(${color}, ${alpha})`;
  ctx.lineWidth = 2;

  for (let i = -1; i <= 1; i += 1) {
    const offset = i * 9;
    const midX = (head.x + food.x) / 2 + Math.cos(normal) * offset;
    const midY = (head.y + food.y) / 2 + Math.sin(normal) * offset;
    const sway = Math.sin(Date.now() / 140 + i) * 10;

    ctx.beginPath();
    ctx.moveTo(head.x + Math.cos(normal) * offset * 0.35, head.y + Math.sin(normal) * offset * 0.35);
    ctx.quadraticCurveTo(
      midX + Math.cos(normal) * sway,
      midY + Math.sin(normal) * sway,
      food.x - Math.cos(angleToFood) * 8,
      food.y - Math.sin(angleToFood) * 8
    );
    ctx.stroke();
  }
}

function drawObstacles() {
  obstacles.forEach((obstacle) => {
    const now = Date.now();
    const pulse = 1 + Math.sin(now / 180 + obstacle.wobble) * 0.12;
    const spin = now / 650 + obstacle.wobble;
    const outer = obstacleRadius * 1.75 * pulse;
    const inner = obstacleRadius * 0.72;

    ctx.strokeStyle = "rgba(255, 34, 70, 0.45)";
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.arc(obstacle.x, obstacle.y, outer, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.save();
    ctx.translate(obstacle.x, obstacle.y);
    ctx.rotate(spin);
    ctx.fillStyle = "#8b1028";
    ctx.shadowColor = "rgba(255, 31, 72, 0.6)";
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.moveTo(0, -obstacleRadius * 1.35);
    ctx.lineTo(obstacleRadius * 1.35, 0);
    ctx.lineTo(0, obstacleRadius * 1.35);
    ctx.lineTo(-obstacleRadius * 1.35, 0);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = "rgba(255, 205, 214, 0.62)";
    ctx.beginPath();
    ctx.moveTo(0, -inner);
    ctx.lineTo(inner, 0);
    ctx.lineTo(0, inner);
    ctx.lineTo(-inner, 0);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  });
}

function drawEnemy() {
  if (!enemy || Date.now() < enemyHiddenUntil) {
    return;
  }

  ctx.fillStyle = "#ff1744";
  ctx.shadowColor = "rgba(255, 23, 68, 0.55)";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  ctx.arc(enemy.x, enemy.y, enemyRadius + 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#ffd1dc";
  ctx.beginPath();
  ctx.arc(enemy.x + Math.cos(enemy.angle) * 4, enemy.y + Math.sin(enemy.angle) * 4, 2.2, 0, Math.PI * 2);
  ctx.fill();
}

function drawEye(x, y) {
  ctx.fillStyle = getSelectedSkin().colors.eye;
  ctx.beginPath();
  ctx.arc(x, y, 2.2, 0, Math.PI * 2);
  ctx.fill();
}

function getRainbowColor(progress, now) {
  const hue = (progress * 260 + now / 36) % 360;
  return `hsl(${hue}, 92%, 62%)`;
}

function colorWithAlpha(color, alpha) {
  if (color.startsWith("hsl(")) {
    return color.replace("hsl(", "hsla(").replace(")", `, ${alpha})`);
  }
  return color;
}

function drawFood() {
  const foodStyle = foodTypes[food.type];
  const pulse = 1 + Math.sin((Date.now() - food.bornAt) / 180) * 0.06;

  ctx.fillStyle = foodStyle.color;
  ctx.shadowColor = foodStyle.glow;
  ctx.shadowBlur = isFeverActive() ? 22 : 13;
  ctx.beginPath();
  ctx.arc(food.x, food.y, foodStyle.radius * pulse * (isFeverActive() ? 1.12 : 1), 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
  if (food.type === "gold") {
    drawStar(food.x, food.y, 5);
  } else if (food.type === "slow") {
    ctx.fillRect(food.x - 5, food.y - 2, 10, 4);
  } else if (food.type === "double") {
    ctx.font = "700 12px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("x2", food.x, food.y + 1);
  } else if (food.type === "shield") {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(food.x, food.y, 4.7, 0, Math.PI * 2);
    ctx.stroke();
  } else if (food.type === "magnet") {
    ctx.font = "900 13px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("M", food.x, food.y + 1);
  } else if (food.type === "cloak") {
    ctx.font = "900 13px system-ui";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("!", food.x, food.y + 1);
  } else {
    ctx.beginPath();
    ctx.arc(food.x - 3, food.y - 3, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStar(x, y, radius) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const starAngle = -Math.PI / 2 + (i * Math.PI) / 5;
    const pointRadius = i % 2 === 0 ? radius : radius * 0.45;
    const px = x + Math.cos(starAngle) * pointRadius;
    const py = y + Math.sin(starAngle) * pointRadius;
    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  }
  ctx.closePath();
  ctx.fill();
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function saveScore() {
  bestScore = Math.max(bestScore, score);
  localStorage.setItem("snakeBestScore", String(bestScore));
  history = [
    {
      score,
      mode: currentMode,
      date: new Date().toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" }),
    },
    ...history,
  ].slice(0, 5);
  localStorage.setItem("snakeHistory", JSON.stringify(history));
  renderHistory();
}

function readHistory() {
  try {
    return JSON.parse(localStorage.getItem("snakeHistory")) || [];
  } catch {
    return [];
  }
}

function renderHistory() {
  historyList.innerHTML = "";

  if (history.length === 0) {
    const item = document.createElement("li");
    item.textContent = text.emptyHistory;
    historyList.append(item);
    return;
  }

  history.forEach((record) => {
    const item = document.createElement("li");
    item.textContent = `${modeConfig[record.mode]?.label || modeConfig.classic.label} - ${record.score} - ${record.date}`;
    historyList.append(item);
  });
}

function playTone(frequency, duration, type) {
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
  } catch {
    // Audio is optional because some browsers block it until user interaction.
  }
}

function startMusic() {
  if (!musicEnabled) {
    return;
  }

  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    if (musicTimerId) {
      return;
    }

    nextMusicTime = audioContext.currentTime + 0.05;
    musicTimerId = window.setInterval(scheduleMusic, 80);
  } catch {
    stopMusic();
  }
}

function stopMusic() {
  clearInterval(musicTimerId);
  musicTimerId = null;
}

function scheduleMusic() {
  if (!audioContext || !musicEnabled) {
    stopMusic();
    return;
  }

  const stepDuration = 60 / 128 / 4;
  while (nextMusicTime < audioContext.currentTime + 0.22) {
    playMusicStep(musicStep, nextMusicTime);
    nextMusicTime += stepDuration;
    musicStep = (musicStep + 1) % 32;
  }
}

function playMusicStep(step, time) {
  const bassPattern = [110, 110, 146.83, 110, 164.81, 146.83, 110, 98];
  const melodyPattern = [440, 0, 523.25, 0, 659.25, 587.33, 523.25, 0, 440, 0, 392, 0, 493.88, 523.25, 0, 0];

  if (step % 8 === 0) {
    playKick(time);
  }

  if (step % 8 === 4) {
    playHat(time);
  }

  if (step % 4 === 0) {
    playScheduledTone(bassPattern[(step / 4) % bassPattern.length], 0.13, "sawtooth", time, 0.028, 600);
  }

  const melody = melodyPattern[step % melodyPattern.length];
  if (melody && step % 2 === 0) {
    playScheduledTone(melody, 0.08, "square", time, isFeverActive() ? 0.035 : 0.022, 2200);
  }
}

function playScheduledTone(frequency, duration, type, time, volume, filterFrequency) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();

  oscillator.type = type;
  oscillator.frequency.value = frequency;
  filter.type = "lowpass";
  filter.frequency.value = filterFrequency;
  gain.gain.setValueAtTime(0.001, time);
  gain.gain.exponentialRampToValueAtTime(volume, time + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(time);
  oscillator.stop(time + duration + 0.02);
}

function playKick(time) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(86, time);
  oscillator.frequency.exponentialRampToValueAtTime(42, time + 0.12);
  gain.gain.setValueAtTime(0.05, time);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(time);
  oscillator.stop(time + 0.14);
}

function playHat(time) {
  playScheduledTone(6200, 0.025, "square", time, 0.012, 7200);
}

function vibrate(pattern) {
  if (navigator.vibrate) {
    navigator.vibrate(pattern);
  }
}

function updateMusicButton() {
  musicButton.classList.toggle("is-muted", !musicEnabled);
  musicButton.setAttribute("aria-label", musicEnabled ? "\u5173\u95ed\u97f3\u4e50" : "\u6253\u5f00\u97f3\u4e50");
  musicButton.title = musicEnabled ? "\u5173\u95ed\u97f3\u4e50" : "\u6253\u5f00\u97f3\u4e50";
}

function showComboPop(message, intensity) {
  comboPop.textContent = message;
  comboPop.classList.remove("is-visible", "is-strong", "is-fever");
  void comboPop.offsetWidth;

  if (intensity === "strong") {
    comboPop.classList.add("is-strong");
  }

  if (intensity === "fever") {
    comboPop.classList.add("is-fever");
  }

  comboPop.classList.add("is-visible");
}

function showAchievementPop(label) {
  achievementPop.textContent = `\u6210\u5c31\u89e3\u9501 ${label}`;
  achievementPop.classList.remove("is-visible");
  void achievementPop.offsetWidth;
  achievementPop.classList.add("is-visible");
}

function playComboCue(tier) {
  const base = tier === 2 ? 740 : 620;
  playTone(base, 0.08, "triangle");
  window.setTimeout(() => playTone(base + 120, 0.07, "triangle"), 55);
  vibrate(tier === 2 ? [16, 18, 24] : 14);
}

function playFeverCue() {
  playTone(680, 0.08, "triangle");
  window.setTimeout(() => playTone(920, 0.09, "triangle"), 70);
  window.setTimeout(() => playTone(1240, 0.12, "sine"), 145);
  vibrate([25, 20, 35, 20, 55]);
}

function playAchievementCue() {
  playTone(760, 0.08, "sine");
  window.setTimeout(() => playTone(1040, 0.1, "triangle"), 80);
  vibrate([18, 20, 38]);
}

function setDash(active) {
  if (gameState !== "playing") {
    dashActive = false;
    dashButton.classList.remove("is-active");
    return;
  }

  dashActive = active && dashEnergy > 12;
  dashButton.classList.toggle("is-active", dashActive);
}

startButton.addEventListener("click", startGame);

musicButton.addEventListener("click", () => {
  musicEnabled = !musicEnabled;
  localStorage.setItem("snakeMusic", musicEnabled ? "on" : "off");
  updateMusicButton();

  if (musicEnabled) {
    startMusic();
  } else {
    stopMusic();
  }
});

pauseButton.addEventListener("click", () => {
  if (gameState === "playing") {
    pauseGame();
  } else if (gameState === "paused") {
    startGame();
  }
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (gameState === "playing") {
      pauseGame();
    }

    currentMode = button.dataset.mode;
    modeButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    resetGame();
    showOverlay(text.startGame, text.startGame, true);
    updateHud();
    draw();
  });
});

clearHistoryButton.addEventListener("click", () => {
  history = [];
  localStorage.removeItem("snakeHistory");
  renderHistory();
});

dashButton.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  setDash(true);
});

dashButton.addEventListener("pointerup", () => setDash(false));
dashButton.addEventListener("pointerleave", () => setDash(false));
dashButton.addEventListener("pointercancel", () => setDash(false));

document.addEventListener("keydown", (event) => {
  const keyMap = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
  };

  if (event.code === "Space") {
    event.preventDefault();
    if (gameState === "playing") {
      pauseGame();
    } else {
      startGame();
    }
    return;
  }

  if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
    event.preventDefault();
    setDash(true);
    return;
  }

  const nextDirection = keyMap[event.code];
  if (nextDirection) {
    event.preventDefault();
    setDirection(nextDirection);
  }
});

document.addEventListener("keyup", (event) => {
  if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
    setDash(false);
  }
});

controlButtons.forEach((button) => {
  button.addEventListener("click", () => setDirection(button.dataset.direction));
});

boardWrap.addEventListener("pointerdown", (event) => {
  pointerActive = true;
  pointSnakeAt(event.clientX, event.clientY);
});

boardWrap.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse" || pointerActive) {
    pointSnakeAt(event.clientX, event.clientY);
  }
});

boardWrap.addEventListener("pointerup", () => {
  pointerActive = false;
});

boardWrap.addEventListener("pointerleave", () => {
  pointerActive = false;
});
