'use strict';

const Game = require('../modules/Game.class');
const game = new Game();

const score = document.querySelector('.game-score');

document.addEventListener('keydown', (e) => {
  if (game.getStatus() !== 'playing') {
    return;
  }

  switch (e.key) {
    case 'ArrowUp':
      game.moveUp();
      break;
    case 'ArrowLeft':
      game.moveLeft();
      break;
    case 'ArrowRight':
      game.moveRight();
      break;
    case 'ArrowDown':
      game.moveDown();
      break;
  }
  render();
});

const button = document.querySelector('button');
const allCells = document.querySelectorAll('.field-cell');
const messageStart = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');

button.addEventListener('click', (e) => {
  if (game.getStatus() === 'idle') {
    game.start();
    messageStart.classList.add('hidden');
    button.classList.replace('start', 'restart');
    button.textContent = 'Restart';
  } else {
    game.restart();
    winMessage.classList.add('hidden');
    loseMessage.classList.add('hidden');
  }
  render();
});

function render() {
  const cells = game.getState().flat();

  for (let i = 0; i < allCells.length; i++) {
    allCells[i].className = 'field-cell';

    if (cells[i] === 0) {
      allCells[i].textContent = '';
      continue;
    }
    allCells[i].textContent = cells[i];
    allCells[i].classList.add(`field-cell--${allCells[i].textContent}`);
  }
  score.textContent = game.getScore();

  if (game.getStatus() === 'win') {
    winMessage.classList.remove('hidden');
  }

  if (game.getStatus() === 'lose') {
    loseMessage.classList.remove('hidden');
  }
}
