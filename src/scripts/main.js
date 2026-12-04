'use strict';

const Game = require('../modules/Game.class');
const game = new Game();

const startButton = document.querySelector('.button');
const scoreElement = document.querySelector('.game-score');
const cells = [...document.querySelectorAll('.field-cell')];
const startMessage = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');
let hasMoved = false;

function render() {
  const state = game.getState();

  cells.forEach((cell, index) => {
    const value = state[Math.floor(index / 4)][index % 4];

    cell.className = 'field-cell';
    cell.textContent = value === 0 ? '' : value;

    if (value !== 0) {
      cell.classList.add(`field-cell--${value}`);
    }
  });

  scoreElement.textContent = game.getScore();
  startButton.textContent = hasMoved ? 'Restart' : 'Start';
  startButton.classList.toggle('start', !hasMoved);
  startButton.classList.toggle('restart', hasMoved);
  startMessage.classList.toggle('hidden', game.getStatus() !== 'idle');
  winMessage.classList.toggle('hidden', game.getStatus() !== 'win');
  loseMessage.classList.toggle('hidden', game.getStatus() !== 'lose');
}

startButton.addEventListener('click', () => {
  if (hasMoved) {
    game.restart();
    hasMoved = false;
  } else {
    game.start();
  }

  render();
});

document.addEventListener('keydown', (keyEvent) => {
  const moves = {
    ArrowLeft: () => game.moveLeft(),
    ArrowRight: () => game.moveRight(),
    ArrowUp: () => game.moveUp(),
    ArrowDown: () => game.moveDown(),
  };
  const move = moves[keyEvent.key];

  if (!move) {
    return;
  }

  keyEvent.preventDefault();

  if (move()) {
    hasMoved = true;
  }

  render();
});

render();
