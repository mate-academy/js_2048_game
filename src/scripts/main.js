'use strict';

const Game = require('../modules/Game.class');

const game = new Game();

const gameScore = document.querySelector('.game-score');
const startRestartButton = document.querySelector(
  '.button.start,.button.restart',
);
const fieldCells = document.querySelectorAll('.field-cell');
const messageLose = document.querySelector('.message-lose');
const messageWin = document.querySelector('.message-win');
const messageStart = document.querySelector('.message-start');

/**
 * Waits for the next key press and resolves with the pressed key.
 * Registers a one-time `keydown` listener on `document` and resolves the
 * returned Promise with `event.key` when the first key is pressed.
 *
 * @returns {Promise<string>} A Promise that resolves with the value
 *  of `event.key`
 * for the first key pressed after the function is called.
 */
function everyPress() {
  return new Promise((resolve, reject) => {
    // eslint-disable-next-line no-shadow
    document.addEventListener(`keydown`, (event) => {
      resolve(event.key);
    });
  });
}

/**
 * Recalculates and updates the UI to reflect the current game state.
 * Updates each field cell's text content and CSS classes based on the flattened
 * game state, updates the displayed score, toggles visibility of the lose, win,
 * and start messages according to the game status, and updates
 * the start/restart button's label and classes.
 * Also registers a key press handler via `everyPress()`
 * to listen for arrow keys;
 * when an arrow key is pressed, performs the corresponding move on the game,
 * then calls `recalculateState()` again to refresh the UI.
 *
 * @returns {void}
 */
function recalculateState() {
  const flatState = game.getState().flat();
  const gameStatus = game.getStatus();

  fieldCells.forEach((cell, index) => {
    const value = flatState[index];

    cell.textContent = value === 0 ? '' : value;
    cell.className = 'field-cell';

    if (value !== 0) {
      cell.classList.add(`field-cell--${value}`);
    }
  });

  gameScore.textContent = game.getScore();

  messageLose.classList.toggle('hidden', gameStatus !== 'lose');
  messageWin.classList.toggle('hidden', gameStatus !== 'win');
  messageStart.classList.toggle('hidden', gameStatus !== 'idle');

  startRestartButton.textContent = gameStatus === 'idle' ? 'Start' : 'Restart';
  startRestartButton.classList.toggle('start', gameStatus === 'idle');
  startRestartButton.classList.toggle('restart', gameStatus !== 'idle');
  everyPress();

  everyPress().then((key) => {
    switch (key) {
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
      default:
        return;
    }

    recalculateState();
  });
}

/**
 * Handles clicks on the start/restart button.
 * If the button currently has the `'start'` class, starts a new game via
 * `game.start()`; otherwise restarts the game via `game.restart()`.
 * After either action, recalculates the displayed state
 * via `recalculateState()`.
 *
 * @param {MouseEvent} event - The click event triggered on the button.
 * @returns {void}
 */
startRestartButton.addEventListener('click', () => {
  if (startRestartButton.classList.contains('start')) {
    game.start();
  } else {
    game.restart();
  }
  recalculateState();
});
