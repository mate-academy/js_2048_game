'use strict';

// Uncomment the next lines to use your game instance in the browser
const Game = require('../modules/Game.class');
const game = new Game();

const score = document.querySelector('.game-score');
const board = document.querySelectorAll('tr');

// console.log(score);
// console.log(board[0].querySelectorAll('td')[2].textContent);

const startButton = document.querySelector('button');
const startMessage = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');

let hasMoved = false;

startButton.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
  } else if (hasMoved === true) {
    game.restart();
    hasMoved = false;
  }
  render();
});
// eslint-disable-next-line no-console

document.addEventListener('keydown', function (e) {
  const key = e.key;
  const beforeMove = JSON.stringify(game.getState());

  switch (key) {
    case 'ArrowLeft':
      e.preventDefault();
      game.moveLeft();
      break;
    case 'ArrowRight':
      e.preventDefault();
      game.moveRight();
      break;
    case 'ArrowUp':
      e.preventDefault();
      game.moveUp();
      break;
    case 'ArrowDown':
      e.preventDefault();
      game.moveDown();
      break;
  }

  if (JSON.stringify(game.getState()) !== beforeMove) {
    hasMoved = true;
  }

  render();
});

function render() {
  const gameState = game.getState();
  const gameScore = game.getScore();
  const gameStatus = game.getStatus();

  if (gameStatus === 'idle') {
    startButton.textContent = 'Start';
    startButton.className = 'button start';
  } else if (hasMoved === true) {
    startButton.textContent = 'Restart';
    startButton.className = 'button restart';
  }

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const value = gameState[i][j];

      board[i].cells[j].textContent = value === 0 ? '' : value;

      if (value > 0) {
        board[i].cells[j].className = `field-cell field-cell--${value}`;
      } else {
        board[i].cells[j].className = 'field-cell';
      }
    }
  }

  winMessage.classList.toggle('hidden', gameStatus !== 'win');
  loseMessage.classList.toggle('hidden', gameStatus !== 'lose');
  startMessage.classList.toggle('hidden', gameStatus !== 'idle');

  score.textContent = gameScore;
}
