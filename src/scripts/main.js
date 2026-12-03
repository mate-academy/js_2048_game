'use strict';

const Game = require('../modules/Game.class');
const game = new Game();

const fieldCells = document.querySelectorAll('.field-cell');

const startMessage = document.querySelector('.message-start');
const loseMessage = document.querySelector('.message-lose');
const winMessage = document.querySelector('.message-win');

// #region - start button
const buttonStart = document.querySelector('.button');

buttonStart.addEventListener('click', () => {
  if (game.getStatus() === 'idle') {
    game.start();
    hideMessageStart();
    fillCells();
  }

  if (buttonStart.classList.contains('restart')) {
    game.restart();
    updateGameScore();
    fillCells();
    showMessageStart();
    hideMessageLose();
    hideMessageWin();
    changeButtonToStart();
  }
});

// #endregion - start button

// #region - main game process

let isArrowPressed = false;

document.addEventListener('keydown', (i) => {
  afterArrowPressed(i);

  if (isArrowPressed) {
    i.preventDefault();

    if (buttonStart.classList.contains('start')) {
      changeButtonToRestart();
    }

    updateGameScore();
    fillCells();

    isArrowPressed = false;

    switch (game.getStatus()) {
      case 'lose':
        showMessageLose();
        break;
      case 'win':
        showMessageWin();
        break;
    }
  }
});

// #endregion - main game process

function afterArrowPressed(i) {
  switch (i.key) {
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
    default:
      isArrowPressed = false;

      return;
  }

  isArrowPressed = true;
}

function updateGameScore() {
  const gameScore = document.querySelector('.game-score');

  gameScore.textContent = game.getScore();
}

function fillCells() {
  const numbers = game.getState();
  let fieldCellCounter = 0;

  for (let i = 0; i < numbers.length; i++) {
    for (let x = 0; x < numbers[i].length; x++) {
      const currentCell = fieldCells[fieldCellCounter + x];

      removeWrongColorClass(currentCell);

      if (numbers[i][x] !== 0) {
        currentCell.textContent = numbers[i][x];

        addNewColorClass(currentCell, numbers[i][x]);
      } else {
        currentCell.textContent = '';
      }
    }

    fieldCellCounter += numbers[i].length;
  }
}

function removeWrongColorClass(cell) {
  let classToBeRemoved = '';

  cell.classList.forEach((className) => {
    if (className.startsWith('field-cell--')) {
      classToBeRemoved = className;
    }
  });

  if (classToBeRemoved !== '') {
    cell.classList.remove(classToBeRemoved);
  }
}

function addNewColorClass(cell, number) {
  cell.classList.add(`field-cell--${number}`);
}

function hideMessageStart() {
  startMessage.classList.add('hidden');
}

function hideMessageLose() {
  loseMessage.classList.add('hidden');
}

function hideMessageWin() {
  winMessage.classList.add('hidden');
}

function showMessageStart() {
  startMessage.classList.remove('hidden');
}

function showMessageLose() {
  loseMessage.classList.remove('hidden');
}

function showMessageWin() {
  winMessage.classList.remove('hidden');
}

function changeButtonToRestart() {
  const mainState = game.getState();
  const firstState = game.getFirstState();
  const isArraysSame = mainState.every((x, indexOne) => {
    return x.every((y, indexTwo) => {
      return y === firstState[indexOne][indexTwo];
    });
  });

  if (!isArraysSame) {
    buttonStart.classList.add('restart');
    buttonStart.classList.remove('start');
    buttonStart.textContent = 'Restart';
  }
}

function changeButtonToStart() {
  buttonStart.classList.add('start');
  buttonStart.classList.remove('restart');
  buttonStart.textContent = 'Start';
}
