'use strict';

import Game from '../modules/Game.class.js';

const game = new Game();

const startButton = document.querySelector('.button');
const scoreElement = document.querySelector('.game-score');
const cells = [...document.querySelectorAll('.field-cell')];
const startMessage = document.querySelector('.message-start');
const winMessage = document.querySelector('.message-win');
const loseMessage = document.querySelector('.message-lose');

function render() {
  const state = game.getState();

  cells.forEach((cell, index) => {
    const row = Math.floor(index / 4);
    const column = index % 4;
    const value = state[row][column];

    [...cell.classList].forEach((className) => {
      if (className.startsWith('field-cell--')) {
        cell.classList.remove(className);
      }
    });

    cell.textContent = value || '';

    if (value) {
      cell.classList.add(`field-cell--${value}`);
    }
  });

  scoreElement.textContent = game.getScore();
  startMessage.classList.toggle('hidden', game.getStatus() !== 'idle');
  winMessage.classList.toggle('hidden', game.getStatus() !== 'win');
  loseMessage.classList.toggle('hidden', game.getStatus() !== 'lose');
}

function showRestartButton() {
  startButton.classList.remove('start');
  startButton.classList.add('restart');
  startButton.textContent = 'Restart';
}

function showStartButton() {
  startButton.classList.remove('restart');
  startButton.classList.add('start');
  startButton.textContent = 'Start';
}

startButton.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
  } else {
    game.restart();
    showStartButton();
  }

  render();
});

document.addEventListener('keydown', (keyEvent) => {
  const moves = {
    ArrowLeft: game.moveLeft.bind(game),
    ArrowRight: game.moveRight.bind(game),
    ArrowUp: game.moveUp.bind(game),
    ArrowDown: game.moveDown.bind(game),
  };
  const move = moves[keyEvent.key];

  if (move) {
    keyEvent.preventDefault();

    if (game.getStatus() === 'playing') {
      move();
      showRestartButton();
      render();
    }
  }
});

render();
