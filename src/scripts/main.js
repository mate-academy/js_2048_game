'use strict';

import Game from '../modules/Game.class.js';

const game = new Game();

const cells = document.querySelectorAll('.field-cell');
const scoreElement = document.querySelector('.game-score');
const controlButton = document.querySelector('.button');
const startMessage = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');

let hasMadeFirstMove = false;

const renderBoard = () => {
  const state = game.getState();
  const flatCells = state.flat();

  cells.forEach((cell, index) => {
    const value = flatCells[index];

    cell.className = 'field-cell';

    if (value > 0) {
      cell.textContent = String(value);
      cell.classList.add(`field-cell--${value}`);
    } else {
      cell.textContent = '';
    }
  });
};

const renderControlsAndMessages = () => {
  const currentStatus = game.getStatus();

  scoreElement.textContent = String(game.getScore());

  if (currentStatus === 'idle') {
    startMessage?.classList.remove('hidden');
    winMessage?.classList.add('hidden');
    loseMessage?.classList.add('hidden');
    controlButton.textContent = 'Start';
    controlButton.classList.remove('restart');
    controlButton.classList.add('start');
  } else {
    startMessage?.classList.add('hidden');
  }

  if (hasMadeFirstMove) {
    controlButton.textContent = 'Restart';
    controlButton.classList.remove('start');
    controlButton.classList.add('restart');
  }

  winMessage?.classList.toggle('hidden', currentStatus !== 'win');
  loseMessage?.classList.toggle('hidden', currentStatus !== 'lose');
};

const render = () => {
  renderBoard();
  renderControlsAndMessages();
};

controlButton?.addEventListener('click', () => {
  const isRestart = controlButton.classList.contains('restart');

  hasMadeFirstMove = false;

  if (isRestart) {
    game.restart();
  } else {
    game.start();
  }

  render();
});

document.addEventListener('keydown', (e) => {
  if (game.getStatus() !== 'playing') {
    return;
  }

  let moved = false;

  switch (e.key) {
    case 'ArrowLeft':
      e.preventDefault();
      moved = game.moveLeft();
      break;
    case 'ArrowRight':
      e.preventDefault();
      moved = game.moveRight();
      break;
    case 'ArrowUp':
      e.preventDefault();
      moved = game.moveUp();
      break;
    case 'ArrowDown':
      e.preventDefault();
      moved = game.moveDown();
      break;
    default:
      break;
  }

  if (moved) {
    hasMadeFirstMove = true;
    render();
  }
});

render();
