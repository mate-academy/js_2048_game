'use strict';

import Game from '../modules/Game.class.js';

const game = new Game();
const cells = document.querySelectorAll('.field-cell');
const scoreElement = document.querySelector('.game-score');
const buttonElement = document.querySelector('.button');
const messageStart = document.querySelector('.message-start');
const messageWin = document.querySelector('.message-win');
const messageLose = document.querySelector('.message-lose');

const COLS_COUNT = 4;

function render() {
  const board = game.getState();
  const score = game.getScore();
  const stat = game.getStatus();

  cells.forEach((cell, index) => {
    const row = Math.floor(index / COLS_COUNT);
    const col = index % COLS_COUNT;
    const value = board[row][col];

    cell.textContent = value > 0 ? String(value) : '';
    cell.className = 'field-cell';

    if (value > 0) {
      cell.classList.add(`field-cell--${value}`);
    }
  });

  scoreElement.textContent = String(score);

  if (stat === 'idle') {
    buttonElement.textContent = 'Start';
    buttonElement.classList.remove('restart');
    buttonElement.classList.add('start');
  } else {
    buttonElement.textContent = 'Restart';
    buttonElement.classList.remove('start');
    buttonElement.classList.add('restart');
  }

  messageStart.classList.toggle('hidden', stat !== 'idle');
  messageWin.classList.toggle('hidden', stat !== 'win');
  messageLose.classList.toggle('hidden', stat !== 'lose');
}

buttonElement.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
  } else {
    game.restart();
  }

  render();
});

document.addEventListener('keydown', (e) => {
  if (game.getStatus() !== 'playing') {
    return;
  }

  const arrowKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];

  if (arrowKeys.includes(e.key)) {
    e.preventDefault();
  }

  switch (event.key) {
    case 'ArrowLeft':
      if (game.moveLeft()) {
        render();
      }
      break;

    case 'ArrowRight':
      if (game.moveRight()) {
        render();
      }
      break;

    case 'ArrowUp':
      if (game.moveUp()) {
        render();
      }
      break;

    case 'ArrowDown':
      if (game.moveDown()) {
        render();
      }
      break;

    default:
      break;
  }
});

render();
