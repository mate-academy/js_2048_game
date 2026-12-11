'use strict';

/**
 * This class represents the game.
 * Now it has a basic structure, that is needed for testing.
 * Feel free to add more props and methods if needed.
 */

const EMPTY_CELL = 0;
const DEFAULT_TILE_VALUE = 2;
const FOUR_TILE_VALUE = 4;
const FOUR_TILE_PROBABILITY = 0.1;
const WINNING_TILE_VALUE = 2048;

class Game {
  /**
   * Creates a new game instance.
   *
   * @param {number[][]} initialState
   * The initial state of the board.
   * @default
   * [[0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0]]
   *
   * If passed, the board will be initialized with the provided
   * initial state.
   */
  constructor(initialState) {
    this.state = initialState;

    if (!initialState) {
      this.state = [
        [EMPTY_CELL, EMPTY_CELL, EMPTY_CELL, EMPTY_CELL],
        [EMPTY_CELL, EMPTY_CELL, EMPTY_CELL, EMPTY_CELL],
        [EMPTY_CELL, EMPTY_CELL, EMPTY_CELL, EMPTY_CELL],
        [EMPTY_CELL, EMPTY_CELL, EMPTY_CELL, EMPTY_CELL],
      ];
    }
    this.initialState = this.state.map((row) => [...row]);
    this.score = 0;
    this.status = 'idle';
  }

  makeMove(moveAction) {
    if (this.status !== 'playing') {
      return;
    }

    const stateBeforeMove = this.state.map((row) => [...row]);

    moveAction();

    let hasChange = false;

    for (let row = 0; row < this.state.length; row++) {
      for (let col = 0; col < this.state[row].length; col++) {
        if (stateBeforeMove[row][col] !== this.state[row][col]) {
          hasChange = true;
        }
      }
    }

    if (hasChange) {
      this.addRandomTile();
      this.updateStatus();
    }
  }

  moveLeft() {
    this.makeMove(() => {
      this.state = this.state.map((row) => this.moveLineLeft(row));
    });
  }
  moveRight() {
    this.makeMove(() => {
      this.state = this.state.map((row) => this.moveLineRight(row));
    });
  }

  moveUp() {
    this.makeMove(() => {
      for (let col = 0; col < this.state[0].length; col++) {
        const movedColumn = this.moveLineUp(col);

        for (let row = 0; row < this.state.length; row++) {
          this.state[row][col] = movedColumn[row];
        }
      }
    });
  }

  moveDown() {
    this.makeMove(() => {
      for (let col = 0; col < this.state[0].length; col++) {
        const movedColumn = this.moveLineDown(col);

        for (let row = 0; row < this.state.length; row++) {
          this.state[row][col] = movedColumn[row];
        }
      }
    });
  }

  /**
   * @returns {number}
   */
  getScore() {
    return this.score;
  }

  /**
   * @returns {number[][]}
   */
  getState() {
    return this.state;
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

  /**
   * Starts the game.
   */
  start() {
    this.status = 'playing';
    this.addRandomTile();
    this.addRandomTile();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.state = this.initialState.map((row) => [...row]);
    this.score = 0;
    this.status = 'idle';
  }

  // Add your own methods here
  addRandomTile() {
    const emptyCells = [];

    for (let randomRow = 0; randomRow < this.state.length; randomRow++) {
      for (
        let randomCol = 0;
        randomCol < this.state[randomRow].length;
        randomCol++
      ) {
        if (this.state[randomRow][randomCol] === EMPTY_CELL) {
          emptyCells.push([randomRow, randomCol]);
        }
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const randomCell = emptyCells[randomIndex];
    const row = randomCell[0];
    const col = randomCell[1];

    let newNumber = DEFAULT_TILE_VALUE;

    if (Math.random() < FOUR_TILE_PROBABILITY) {
      newNumber = FOUR_TILE_VALUE;
    }

    this.state[row][col] = newNumber;
  }

  moveLineLeft(row) {
    const numbers = [];

    for (const number of row) {
      if (number !== EMPTY_CELL) {
        numbers.push(number);
      }
    }

    for (let i = 0; i < numbers.length - 1; i++) {
      if (numbers[i] === numbers[i + 1]) {
        numbers[i] = numbers[i] * 2;
        this.score += numbers[i];
        numbers.splice(i + 1, 1);
      }
    }

    while (numbers.length < row.length) {
      numbers.push(EMPTY_CELL);
    }

    return numbers;
  }

  moveLineRight(row) {
    const numbers = [];

    for (const number of row) {
      if (number !== EMPTY_CELL) {
        numbers.push(number);
      }
    }

    for (let i = numbers.length - 1; i > 0; i--) {
      if (numbers[i] === numbers[i - 1]) {
        numbers[i] = numbers[i] * 2;
        this.score += numbers[i];
        numbers.splice(i - 1, 1);
        i--;
      }
    }

    while (numbers.length < row.length) {
      numbers.unshift(EMPTY_CELL);
    }

    return numbers;
  }

  moveLineUp(col) {
    const numbers = [];

    for (let row = 0; row < this.state.length; row++) {
      if (this.state[row][col] !== EMPTY_CELL) {
        numbers.push(this.state[row][col]);
      }
    }

    for (let i = 0; i < numbers.length - 1; i++) {
      if (numbers[i] === numbers[i + 1]) {
        numbers[i] = numbers[i] * 2;
        this.score += numbers[i];
        numbers.splice(i + 1, 1);
      }
    }

    while (numbers.length < this.state.length) {
      numbers.push(EMPTY_CELL);
    }

    return numbers;
  }

  moveLineDown(col) {
    const numbers = [];

    for (let row = this.state.length - 1; row >= 0; row--) {
      if (this.state[row][col] !== EMPTY_CELL) {
        numbers.push(this.state[row][col]);
      }
    }

    for (let i = 0; i < numbers.length - 1; i++) {
      if (numbers[i] === numbers[i + 1]) {
        numbers[i] = numbers[i] * 2;
        this.score += numbers[i];
        numbers.splice(i + 1, 1);
      }
    }

    while (numbers.length < this.state.length) {
      numbers.push(EMPTY_CELL);
    }

    return numbers.reverse();
  }

  updateStatus() {
    for (let row = 0; row < this.state.length; row++) {
      for (let col = 0; col < this.state[row].length; col++) {
        if (this.state[row][col] === WINNING_TILE_VALUE) {
          this.status = 'win';

          return;
        }
      }
    }

    this.updateLoseStatus();
  }

  hasEmptyCells() {
    for (let row = 0; row < this.state.length; row++) {
      for (let col = 0; col < this.state[row].length; col++) {
        if (this.state[row][col] === EMPTY_CELL) {
          return true;
        }
      }
    }

    return false;
  }

  hasAvailableMoves() {
    for (let row = 0; row < this.state.length; row++) {
      for (let col = 0; col < this.state[row].length; col++) {
        const currentValue = this.state[row][col];

        if (
          (row < this.state.length - 1 &&
            this.state[row + 1][col] === currentValue) ||
          (col < this.state[row].length - 1 &&
            this.state[row][col + 1] === currentValue)
        ) {
          return true;
        }
      }
    }

    return false;
  }

  updateLoseStatus() {
    if (this.hasEmptyCells() || this.hasAvailableMoves()) {
      return;
    }

    this.status = 'lose';
  }
}

module.exports = Game;
