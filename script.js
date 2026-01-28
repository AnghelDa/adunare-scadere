'use strict';
const gameTime = 20;
const colors = {
  default: '#24478f',
  succes: '#60b347',
  error: '#b34747',
};

const bodyEl = document.querySelector('body');
const timerEl = document.querySelector('.timer');
const messageEl = document.querySelector('.message');
const operationEl = document.querySelector('.operation');
const resultEl = document.querySelector('.result');
const scoreEl = document.querySelector('.score');
const answerInput = document.querySelector('.answer');
const checkBtn = document.querySelector('.check');
const againBtn = document.querySelector('.again');

let num1, num2, operator, correctAnswer, timer;
let score = 0;

const displayMessage = function (message) {
  messageEl.textContent = message;
};

const displayScore = function (number) {
  scoreEl.textContent = number;
};

const setBackground = function (color) {
  bodyEl.style.backgroundColor = color;
};

const resetResult = function () {
  resultEl.textContent = '?';
};

const stopTimer = function () {
  if (timer) clearInterval(timer);
};

const updateScore = function () {
  displayScore(score);

  if (score === 10 || score === 20 || score === 30) {
    startAnimation();
  }
};
const penalize = function (msg) {
  displayMessage(msg);
  setBackground(colors.error);
  score--;
  updateScore();
};

const generateNumbers = function () {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  return a >= b ? [a, b] : [b, a];
};

const calculateResult = function () {
  return operator === '+' ? num1 + num2 : num1 - num2;
};

const generateOperation = function () {
  [num1, num2] = generateNumbers();
  operator = Math.random() < 0.5 ? '+' : '-';
  correctAnswer = calculateResult();

  operationEl.textContent = `${num1}${operator}${num2}`;
};

const startTimer = function () {
  const tick = function () {
    timerEl.textContent = timeLeft;

    if (timeLeft === 0) {
      stopTimer();
      penalize('Timpul a expirat!⌛');
    }

    timeLeft--;
  };

  let timeLeft = gameTime;
  tick();
  timer = setInterval(tick, 1000);
  return timer;
};

checkBtn.addEventListener('click', function () {
  stopTimer();
  stopAnimation();

  if (!answerInput.value.trim()) {
    penalize('Nu ai introdus un răspuns!⌛');
    return;
  }

  const userAnswer = Number(answerInput.value);
  resultEl.textContent = correctAnswer;

  if (userAnswer === correctAnswer) {
    displayMessage('Corect!🎉');
    setBackground(colors.succes);
    score++;
  } else {
    displayMessage('Gresit!😵‍💫');
    setBackground(colors.error);
    score--;
  }

  updateScore();
});

againBtn.addEventListener('click', function () {
  stopTimer();
  stopAnimation();
  generateOperation();
  startTimer();

  answerInput.value = '';
  resetResult();
  displayMessage('Calculeaza ...');
  setBackground(colors.default);
});

const init = function () {
  displayScore(score);
  setBackground(colors.default);
  generateOperation();
  startTimer();
};

init();

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const particles = [];

const resizeCanvas = function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
};

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const createParticle = function () {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: Math.random() * 6 + 3,
    speedX: (Math.random() - 0.5) * 4,
    speedY: Math.random() * 4 + 2,
    rotation: (Math.random() - 0.5) * 5,
    color: `hsl(${Math.random() * 360}, 80%, 60%)`,
  });
};

const drawParticle = function (particle) {
  ctx.save();
  ctx.translate(particle.x, particle.y);
  ctx.rotate(particle.rotation);
  ctx.fillStyle = particle.color;
  ctx.fillRect(
    -particle.size,
    -particle.size / 4,
    particle.size * 2,
    particle.size / 2,
  );

  ctx.restore();
};

for (let i = 0; i < 200; i++) {
  createParticle();
}

let animationRunning = false;
let animationFrameID;

const startAnimation = function () {
  if (animationRunning) return;
  animationRunning = true;

  const animate = function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(particle => {
      drawParticle(particle);
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      particle.x += Math.sin(particle.y * 0.1) * Math.random() * 0.5;

      if (particle.y > canvas.height + 20) {
        particle.y = Math.random() * canvas.height - canvas.height;
        particle.x = Math.random() * canvas.width;
      }
    });

    animationFrameID = requestAnimationFrame(animate);
  };

  animate();
};

const stopAnimation = function () {
  if (!animationRunning) return;
  animationRunning = false;
  cancelAnimationFrame(animationFrameID);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};

const newFeature = function () {
  console.log('Welcome to the application!');
};

newFeature();
