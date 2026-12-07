'use strict';
// main.js
import Game from '../modules/Game.class';

const game = new Game();

const startButton = document.querySelector('.start');
const messageStart = document.querySelector('.message-start');
const messageWin = document.querySelector('.message-win');
const messageLose = document.querySelector('.message-lose');
const gameScore = document.querySelector('.game-score');
const wrapper = document.querySelector('.wrapper');
const tilesMap = new Map();
let startX = 0;
let startY = 0;

startButton.addEventListener('click', () => {
  if (startButton.classList.contains('start')) {
    game.start();
    messageStart.classList.add('hidden');

    gameScore.textContent = game.getScore();
    manipulationDomElementOfTile();
  } else {
    game.restart();
    startButton.textContent = 'Start';
    messageStart.classList.remove('hidden');
    startButton.classList.replace('restart', 'start');
    messageWin.classList.add('hidden');
    messageLose.classList.add('hidden');
    gameScore.textContent = game.getScore();
    tilesMap.forEach((element) => element.remove());
    tilesMap.clear();
  }
});

function checkIsPlaying() {
  if (
    ((startButton.classList.contains('start') &&
      game.getStatus() === 'playing') ||
      game.getStatus() === 'win' ||
      game.getStatus() === 'lose') &&
    game.currentStateSame === false
  ) {
    startButton.classList.replace('start', 'restart');
    startButton.textContent = 'Restart';
  }
}

function checkIsLoseOrWin() {
  if (game.getStatus() === 'win') {
    messageWin.classList.remove('hidden');
  }

  if (game.getStatus() === 'lose') {
    messageLose.classList.remove('hidden');
  }
}

function transitionDomElement(element, tileObject) {
  const td =
    document.querySelector('tbody').rows[tileObject.row].cells[tileObject.col];

  element.style.top = `${td.offsetTop}px`;
  element.style.left = `${td.offsetLeft}px`;
}

function manipulationDomElementOfTile() {
  const arrayOfTile = game.getTiles();
  const deleteTiles = game.deleteTile;

  arrayOfTile.forEach((element) => {
    if (!tilesMap.has(element.id)) {
      const newElement = document.createElement('div');

      newElement.textContent = element.value;

      newElement.classList.add(
        `field-cell--${element.value}`,
        'field-cell',
        'tiles',
      );

      tilesMap.set(element.id, newElement);
      wrapper.append(newElement);
      transitionDomElement(newElement, element);
    } else {
      const thisElement = tilesMap.get(element.id);

      thisElement.className = '';

      thisElement.classList.add(
        `field-cell--${element.value}`,
        'field-cell',
        'tiles',
      );
      thisElement.textContent = element.value;
      transitionDomElement(thisElement, element);
    }
  });

  deleteTiles.forEach((element) => {
    if (tilesMap.has(element[0].id)) {
      const deleteElement = tilesMap.get(element[0].id);

      transitionDomElement(deleteElement, element[1]);
      tilesMap.delete(element[0].id);

      setTimeout(() => {
        deleteElement.remove();
      }, 300);
    }
  });
}

document.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
});

document.addEventListener('touchend', (e) => {
  const newX = e.changedTouches[0].clientX;
  const newY = e.changedTouches[0].clientY;

  const deltaX = newX - startX;
  const deltaY = newY - startY;

  if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX > 0) {
    game.moveRight();
  } else if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX < 0) {
    game.moveLeft();
  } else if (Math.abs(deltaX) < Math.abs(deltaY) && deltaY > 0) {
    game.moveDown();
  } else if (Math.abs(deltaX) < Math.abs(deltaY) && deltaY < 0) {
    game.moveUp();
  }

  if (Math.abs(deltaX) > 0 || Math.abs(deltaY) > 0) {
    checkIsPlaying();
    gameScore.textContent = game.getScore();
    checkIsLoseOrWin();
    manipulationDomElementOfTile();
  }
});

document.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowUp':
      game.moveUp();
      break;
    case 'ArrowDown':
      game.moveDown();
      break;
    case 'ArrowLeft':
      game.moveLeft();
      break;
    case 'ArrowRight':
      game.moveRight();
      break;
    default:
      return;
  }
  e.preventDefault();
  checkIsPlaying();
  gameScore.textContent = game.getScore();
  checkIsLoseOrWin();
  manipulationDomElementOfTile();
});
