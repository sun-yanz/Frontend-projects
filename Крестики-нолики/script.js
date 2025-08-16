const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('.status');
const resetButton = document.querySelector('.reset');
const startButton = document.getElementById('startGame');
const themeSwitch = document.getElementById('themeSwitch');

const player1Input = document.getElementById('player1');
const player2Input = document.getElementById('player2');
const modeSelect = document.getElementById('mode');

const scoreX = document.getElementById('scoreX');
const scoreO = document.getElementById('scoreO');
const draws = document.getElementById('draws');

// Игровые переменные
let board = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = false;
let mode = '2p';
let players = { X: 'Игрок X', O: 'Игрок O' };
let scores = { X: 0, O: 0, draw: 0 };

// Победные комбинации
const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Переключение темы
themeSwitch.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});

// Старт новой игры
startButton.addEventListener('click', () => {
  players.X = player1Input.value.trim() || 'Игрок X';
  players.O = player2Input.value.trim() || (modeSelect.value === 'cpu' ? 'Компьютер' : 'Игрок O');
  mode = modeSelect.value;
  resetGame();
  gameActive = true;
  statusText.textContent = `Ход: ${players[currentPlayer]}`;
});

// Обработка клика по ячейке
cells.forEach(cell => {
  cell.addEventListener('click', () => {
    const index = cell.dataset.index;
    if (!gameActive || board[index] !== '') return;

    makeMove(index);
  });
});

// Ход игрока
function makeMove(index) {
  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;

  if (checkWin()) {
    statusText.textContent = `Победил: ${players[currentPlayer]}`;
    scores[currentPlayer]++;
    updateScore();
    gameActive = false;
    return;
  }

  if (board.every(cell => cell !== '')) {
    statusText.textContent = 'Ничья!';
    scores.draw++;
    updateScore();
    gameActive = false;
    return;
  }

  // Смена игрока
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Ход: ${players[currentPlayer]}`;

  // Ход компьютера
  if (mode === 'cpu' && currentPlayer === 'O') {
    setTimeout(cpuMove, 500);
  }
}

// Ход компьютера (рандомный)
function cpuMove() {
  const emptyIndices = board
    .map((val, idx) => val === '' ? idx : null)
    .filter(idx => idx !== null);

  const move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  makeMove(move);
}

// Проверка победы
function checkWin() {
  return winConditions.some(([a, b, c]) =>
    board[a] === currentPlayer &&
    board[b] === currentPlayer &&
    board[c] === currentPlayer
  );
}

// Сброс игры
resetButton.addEventListener('click', resetGame);

function resetGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameActive = true;
  cells.forEach(cell => cell.textContent = '');
  statusText.textContent = `Ход: ${players[currentPlayer]}`;
}

// Обновление счётчика
function updateScore() {
  scoreX.textContent = `X: ${scores.X}`;
  scoreO.textContent = `O: ${scores.O}`;
  draws.textContent = `Ничьи: ${scores.draw}`;
}
