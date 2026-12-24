'use strict';

import Game from '../modules/Game.class.js';

const game = new Game();

const scoreElement = document.querySelector('.game-score');
const cells = document.querySelectorAll('.field-cell');
const button = document.querySelector('.button');
const startMessage = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');

let hasMoved = false;

const renderField = () => {
  const flatState = game.getState().flat();

  cells.forEach((cell, index) => {
    const value = flatState[index];

    cell.className = 'field-cell';

    if (value > 0) {
      cell.textContent = String(value);
      cell.classList.add(`field-cell--${value}`);
    } else {
      cell.textContent = '';
    }
  });
};

const renderStatus = () => {
  const gameStatus = game.getStatus();

  startMessage.classList.toggle('hidden', gameStatus !== Game.STATUS_IDLE);
  winMessage.classList.toggle('hidden', gameStatus !== Game.STATUS_WIN);
  loseMessage.classList.toggle('hidden', gameStatus !== Game.STATUS_LOSE);

  button.textContent = hasMoved ? 'Restart' : 'Start';
  button.classList.toggle('start', !hasMoved);
  button.classList.toggle('restart', hasMoved);
};

const render = () => {
  scoreElement.textContent = String(game.getScore());
  renderField();
  renderStatus();
};

button.addEventListener('click', () => {
  if (hasMoved) {
    game.restart();
    hasMoved = false;
  } else if (game.getStatus() === Game.STATUS_IDLE) {
    game.start();
  }

  render();
});

document.addEventListener('keydown', (e) => {
  let moved = false;

  switch (e.key) {
    case 'ArrowUp':
      moved = game.moveUp();
      break;
    case 'ArrowDown':
      moved = game.moveDown();
      break;
    case 'ArrowLeft':
      moved = game.moveLeft();
      break;
    case 'ArrowRight':
      moved = game.moveRight();
      break;
    default:
      return;
  }

  e.preventDefault();

  if (moved) {
    hasMoved = true;
    render();
  }
});

render();
