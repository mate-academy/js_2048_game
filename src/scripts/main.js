'use strict';

const Game = require('../modules/Game.class');
const game = new Game();
const cells = [...document.querySelectorAll('.field-cell')];
const scoreElement = document.querySelector('.game-score');
const button = document.querySelector('.button');
const startMessage = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');
let hasMoved = false;

function render() {
  const state = game.getState();

  cells.forEach((cell, index) => {
    const row = Math.floor(index / 4);
    const col = index % 4;
    const value = state[row][col];

    cell.textContent = value || '';

    [...cell.classList]
      .filter((className) => className.startsWith('field-cell--'))
      .forEach((className) => cell.classList.remove(className));

    if (value) {
      cell.classList.add(`field-cell--${value}`);
    }
  });

  scoreElement.textContent = game.getScore();
  startMessage.classList.toggle('hidden', game.getStatus() !== 'idle');
  winMessage.classList.toggle('hidden', game.getStatus() !== 'win');
  loseMessage.classList.toggle('hidden', game.getStatus() !== 'lose');
  button.textContent = hasMoved ? 'Restart' : 'Start';
  button.classList.toggle('start', !hasMoved);
  button.classList.toggle('restart', hasMoved);
}

button.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
  } else {
    game.restart();
    hasMoved = false;
  }

  render();
});

document.addEventListener('keydown', (keyEvent) => {
  const moves = {
    ArrowLeft: 'moveLeft',
    ArrowRight: 'moveRight',
    ArrowUp: 'moveUp',
    ArrowDown: 'moveDown',
  };
  const move = moves[keyEvent.key];

  if (!move) {
    return;
  }

  keyEvent.preventDefault();

  const previousState = game.getState();

  game[move]();

  if (
    !hasMoved &&
    JSON.stringify(previousState) !== JSON.stringify(game.getState())
  ) {
    hasMoved = true;
  }

  render();
});

render();
