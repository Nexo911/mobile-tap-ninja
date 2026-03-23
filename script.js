const orb = document.getElementById("orb");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const timeEl = document.getElementById("time");
const countdownEl = document.getElementById("countdown");
const startBtn = document.getElementById("start-btn");
const gameArea = document.getElementById("game-area");

let score = 0;
let best = Number(localStorage.getItem("tap_ninja_best")) || 0;
let timeLeft = 30;
let gameInterval = null;
let orbTimeout = null;

bestEl.textContent = best;

function randomPosition() {
  const areaRect = gameArea.getBoundingClientRect();
  const size = 60;
  const padding = 10;

  const maxX = areaRect.width - size - padding;
  const maxY = areaRect.height - size - padding;

  const x = Math.random() * maxX + padding;
  const y = Math.random() * maxY + padding;

  orb.style.left = `${x}px`;
  orb.style.top = `${y}px`;
}

function spawnOrb() {
  randomPosition();
  orb.classList.remove("hidden");

  clearTimeout(orbTimeout);
  // Orbe desaparece después de 1.2s si no lo tocas
  orbTimeout = setTimeout(() => {
    orb.classList.add("hidden");
  }, 1200);
}

function startGame() {
  if (gameInterval) return;

  score = 0;
  timeLeft = 30;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;

  countdownEl.textContent = "";
  startBtn.disabled = true;

  spawnOrb();

  gameInterval = setInterval(() => {
    timeLeft -= 1;
    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(gameInterval);
  clearTimeout(orbTimeout);
  gameInterval = null;
  orb.classList.add("hidden");
  startBtn.disabled = false;

  if (score > best) {
    best = score;
    localStorage.setItem("tap_ninja_best", best.toString());
    bestEl.textContent = best;
  }

  countdownEl.textContent = `Fin de la partida. Puntaje: ${score}`;
}

orb.addEventListener("click", () => {
  if (!gameInterval) return;
  score += 1;
  scoreEl.textContent = score;
  spawnOrb();
});

startBtn.addEventListener("click", startGame);
