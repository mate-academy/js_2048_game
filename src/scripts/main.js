'use strict';

const Game = require('../modules/Game.class');
const game = new Game();

const scoreEl = document.querySelector('span.game-score');
const actionBtn = document.querySelector('button.start');

const tableEl = document.querySelector('.game-field');
const rows = [...tableEl.rows];
const cellsGrid = rows.map((row) => [...row.cells]);

const startMessageEl = document.querySelector('.message-start');
const winMessageEl = document.querySelector('.message-win');
const loseMessageEl = document.querySelector('.message-lose');

actionBtn.addEventListener('click', () => {
  if (!game.hasMoved()) {
    game.start();

    const currentGameField = game.getState();

    renderGameField(currentGameField, cellsGrid);

    startMessageEl.classList.add('hidden');
  } else {
    game.restart();

    cleanGameField(cellsGrid);

    actionBtn.classList.replace('restart', 'start');
    actionBtn.textContent = 'Start';

    startMessageEl.classList.remove('hidden');
    loseMessageEl.classList.add('hidden');
    winMessageEl.classList.add('hidden');

    scoreEl.textContent = game.getScore();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key.startsWith('Arrow')) {
    e.preventDefault();

    if (game.getStatus() === Game.STATUS.PLAYING) {
      switch (e.key) {
        case 'ArrowLeft':
          game.moveLeft();
          break;
        case 'ArrowRight':
          game.moveRight();
          break;
        case 'ArrowUp':
          game.moveUp();
          break;
        case 'ArrowDown':
          game.moveDown();
          break;
      }

      if (game.hasMoved()) {
        actionBtn.classList.replace('start', 'restart');
        actionBtn.textContent = 'Restart';
      }

      const currentGameField = game.getState();

      renderGameField(currentGameField, cellsGrid);
      scoreEl.textContent = game.getScore();

      if (game.getStatus() === Game.STATUS.LOSE) {
        loseMessageEl.classList.remove('hidden');
      }

      if (game.getStatus() === Game.STATUS.WIN) {
        winMessageEl.classList.remove('hidden');
      }
    }
  }
});

function removeClassByPrefix(el, prefix) {
  const classWithPrefix = [...el.classList].find((className) => {
    return className.startsWith(prefix);
  });

  if (classWithPrefix) {
    el.classList.remove(classWithPrefix);
  }
}

function cleanGameField(cells) {
  cells.flat().forEach((cell) => {
    removeClassByPrefix(cell, 'field-cell--');
    cell.textContent = '';
  });
}

function renderGameField(gameField, cells) {
  cleanGameField(cells);

  for (let row = 0; row < gameField.length; row++) {
    for (let column = 0; column < gameField[row].length; column++) {
      const cellValue = gameField[row][column];

      if (cellValue !== 0) {
        cells[row][column].classList.add(`field-cell--${cellValue}`);
        cells[row][column].textContent = cellValue;
      }
    }
  }
}
