'use strict';

const Game = require('../modules/Game.class');

const game = new Game();

const cells = document.querySelectorAll('.field-cell');
const scoreElement = document.querySelector('.game-score');
const button = document.querySelector('.button');
const messageStart = document.querySelector('.message-start');
const messageWin = document.querySelector('.message-win');
const messageLose = document.querySelector('.message-lose');

function renderBoard() {
    const state = game.getState();

    for (let row = 0; row < 4; row += 1) {
        for (let col = 0; col < 4; col += 1) {
            const value = state[row][col];
            const cell = cells[row * 4 + col];

            cell.className = 'field-cell';

            if (value > 0) {
                cell.textContent = value;
                cell.classList.add(`field-cell--${value}`);
            } else {
                cell.textContent = '';
            }
        }
    }

    scoreElement.textContent = game.getScore();

    const gameStatus = game.getStatus();

    messageStart.classList.toggle('hidden', gameStatus !== 'idle');
    messageWin.classList.toggle('hidden', gameStatus !== 'win');
    messageLose.classList.toggle('hidden', gameStatus !== 'lose');
}

button.addEventListener('click', () => {
    if (button.classList.contains('start')) {
        game.start();
        button.classList.remove('start');
        button.classList.add('restart');
        button.textContent = 'Restart';
    } else {
        game.restart();
        game.start();
    }

    renderBoard();
});

document.addEventListener('keydown', (e) => {
    if (game.getStatus() !== 'playing') {
        return;
    }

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
        default:
            return;
    }

    e.preventDefault();
    renderBoard();
});

renderBoard();