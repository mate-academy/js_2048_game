'use strict';

/**
 * This class represents the game.
 * Now it has a basic structure, that is needed for testing.
 * Feel free to add more props and methods if needed.
 */
class Game {
  defaultState = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];

  score = 0;

  status = 'idle';

  constructor(initialState) {
    if (initialState) {
      this.state = initialState.map((x) => [...x]);
      this.defaultState = initialState.map((x) => [...x]);
    } else {
      this.state = this.defaultState.map((x) => [...x]);
    }

    // console.log(initialState);
  }

  moveLeft() {}
  moveRight() {}
  moveUp() {}
  moveDown() {}

  getScore() {
    return this.score;
  }

  getState() {
    return this.state.map((x) => [...x]);
  }

  /**
   * Returns the current game status.
   *
   * @returns {string} One of: 'idle', 'playing', 'win', 'lose'
   *
   * `idle` - the game has not started yet (the initial state);
   * `playing` - the game is in progress;
   * `win` - the game is won;
   * `lose` - the game is lost
   */
  getStatus() {
    return this.status;
  }

  start() {
    if (this.status === 'idle') {
      this.status = 'playing';

      addNewNumber(this.state);
      addNewNumber(this.state);
    }
  }

  /**
   * Resets the game.
   */
  restart() {}

  // Add your own methods here
}

function addNewNumber(array) {
  let amount = 2;

  const emptyCells = [];

  if (randomNum(1, 100) <= 10) {
    amount = 4;
  }

  for (let i = 0; i <= array.length - 1; i++) {
    for (let y = 0; y <= array[i].length - 1; y++) {
      if (array[i][y] === 0) {
        emptyCells.push([i, y]);
      }
    }
  }

  if (emptyCells.length > 0) {
    const rNum = randomNum(0, emptyCells.length - 1);
    const positionOne = emptyCells[rNum][0];
    const positionTwo = emptyCells[rNum][1];

    array[positionOne][positionTwo] = amount;
  }
}

function randomNum(minCeiled, maxFloored) {
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

module.exports = Game;
