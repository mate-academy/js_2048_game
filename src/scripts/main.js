'use strict';

const Game = require('../modules/Game.class');
const game = new Game();
const cells = document.querySelectorAll('.field-cell');
const score = document.querySelector('.game-score');
const startButton = document.querySelector('.start');

const startMessage = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');

function render() {
  const board = game.getState();

  for (let i = 0; i < cells.length; i++) {
    const row = Math.floor(i / 4);
    const col = i % 4;
    const value = board[row][col];
    const oldValue = cells[i].textContent;

    if (oldValue !== '') {
      cells[i].classList.remove(`field-cell--${oldValue}`);
    }

    if (value !== 0) {
      cells[i].textContent = value;
      cells[i].classList.add(`field-cell--${value}`);
    } else {
      cells[i].textContent = '';
    }
  }
  score.textContent = game.getScore();

  const currentStatus = game.getStatus();

  startMessage.classList.toggle('hidden', currentStatus !== 'idle');
  winMessage.classList.toggle('hidden', currentStatus !== 'win');
  loseMessage.classList.toggle('hidden', currentStatus !== 'lose');
}

startButton.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
  } else {
    game.restart();
    game.start();
  }
  render();

  startMessage.classList.add('hidden');
  startButton.textContent = 'Restart';
  startButton.classList.remove('start');
  startButton.classList.add('restart');
});

document.addEventListener('keydown', (e) => {
  if (game.getStatus() !== 'playing') {
    return;
  }

  switch (e.key) {
    case 'ArrowLeft':
      game.moveLeft();
      break;

    case 'ArrowRight':
      game.moveRight();
      break;

    case 'ArrowUp':
      game.moveUp();
      break;

    case 'ArrowDown':
      game.moveDown();
      break;

    default:
      return;
  }

  render();
});
