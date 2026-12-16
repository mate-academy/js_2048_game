'use strict';

const Game = require('../modules/Game.class');
const game = new Game();

// #region Necessary Nodes

const field = document.querySelector('.game-field');
const rows = [...field.querySelector('tbody').querySelectorAll('.field-row')];

const scoreValueNode = document.querySelector('.game-score');
const startRestartButton = document.querySelector('button.start');

const messages = document.querySelector('div.message-container');

const startMessage = messages.querySelector('p.message-start');
const winMessage = messages.querySelector('p.message-win');
const loseMessage = messages.querySelector('p.message-lose');

// #endregion
// -----------------------------------------------------------------------------
// #region Game UI editind
function paintUI(currentMatrixState) {
  const currentGameStatus = game.getStatus();

  // Messages UI
  switch (currentGameStatus) {
    case 'lose':
      loseMessage.classList.remove('hidden');

      break;

    case 'win':
      winMessage.classList.remove('hidden');

      break;

    case 'idle':
      // Hides unneseccary messages
      loseMessage.classList.add('hidden');
      winMessage.classList.add('hidden');

      // Shows start message
      startMessage.classList.remove('hidden');
      break;

    default:
      loseMessage.classList.add('hidden');
      winMessage.classList.add('hidden');
      startMessage.classList.add('hidden');
      break;
  }

  // Edits score points
  scoreValueNode.textContent = game.getScore();

  // Repaints game field
  currentMatrixState.forEach((row, yCoord) => {
    row.forEach((cellValue, xCoord) => {
      const compilingCell = [...rows[yCoord].children][xCoord];

      const hasModificator = [...compilingCell.classList].some((classValue) => {
        return classValue.startsWith('field-cell--');
      });

      const currentModificator = [...compilingCell.classList].find(
        (classValue) => {
          return classValue.startsWith('field-cell--');
        },
      );

      if (cellValue !== 0) {
        if (hasModificator) {
          compilingCell.classList.replace(
            currentModificator,
            `field-cell--${cellValue}`,
          );
        } else {
          compilingCell.classList.add(`field-cell--${cellValue}`);
        }
        compilingCell.textContent = cellValue;
      } else {
        compilingCell.classList.remove(currentModificator);
        compilingCell.textContent = '';
      }
    });
  });
}

startRestartButton.addEventListener('click', (e) => {
  if (e.currentTarget.classList.contains('start')) {
    game.start();

    e.currentTarget.classList.remove('start');
    e.currentTarget.classList.add('restart');
    e.currentTarget.textContent = 'Restart';

    paintUI(game.getState());
  } else {
    game.restart();

    scoreValueNode.textContent = game.getScore();

    e.currentTarget.classList.remove('restart');
    e.currentTarget.classList.add('start');
    e.currentTarget.textContent = 'Start';

    paintUI(game.getState());
  }
});

document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      game.moveUp(true);
      paintUI(game.getState());

      break;
    case 'ArrowDown':
      game.moveDown(true);
      paintUI(game.getState());

      break;

    case 'ArrowLeft':
      game.moveLeft(true);
      paintUI(game.getState());
      break;

    case 'ArrowRight':
      game.moveRight(true);
      paintUI(game.getState());
      break;

    default:
      break;
  }
});

// #endregion
