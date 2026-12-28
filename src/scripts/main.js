'use strict';

import Game from '../modules/Game.class.js';

const game = new Game();

const scoreElement = document.querySelector('.game-score');
const startButton = document.querySelector('.button.start');
const fieldRows = document.querySelectorAll('.field-row');

const messageStart = document.querySelector('.message-start');
const messageWin = document.querySelector('.message-win');
const messageLose = document.querySelector('.message-lose');

function renderBoard(state) {
  state.forEach((row, rowIndex) => {
    const cells = fieldRows[rowIndex].querySelectorAll('.field-cell');

    row.forEach((value, colIndex) => {
      const cell = cells[colIndex];

      cell.textContent = value === 0 ? '' : String(value);
      cell.className = 'field-cell';

      if (value > 0) {
        cell.classList.add(`field-cell--${value}`);
      }
    });
  });
}

function renderUI() {
  const gameStatus = game.getStatus();

  renderBoard(game.getState());
  scoreElement.textContent = String(game.getScore());

  messageStart.classList.toggle('hidden', gameStatus !== 'idle');
  messageWin.classList.toggle('hidden', gameStatus !== 'win');
  messageLose.classList.toggle('hidden', gameStatus !== 'lose');

  if (gameStatus === 'idle') {
    startButton.textContent = 'Start';
    startButton.classList.remove('restart');
    startButton.classList.add('start');
  } else {
    startButton.textContent = 'Restart';
    startButton.classList.remove('start');
    startButton.classList.add('restart');
  }
}

startButton.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
  } else {
    game.restart();
    game.start();
  }

  renderUI();
});

document.addEventListener('keydown', (keyboardEvent) => {
  let moved = false;

  switch (keyboardEvent.key) {
    case 'ArrowLeft':
      moved = game.moveLeft();
      break;
    case 'ArrowRight':
      moved = game.moveRight();
      break;
    case 'ArrowUp':
      moved = game.moveUp();
      break;
    case 'ArrowDown':
      moved = game.moveDown();
      break;
    default:
      return;
  }

  keyboardEvent.preventDefault();

  if (moved) {
    renderUI();
  }
});

renderUI();
