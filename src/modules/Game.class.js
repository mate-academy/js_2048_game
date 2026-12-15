'use strict';

/**
 * This class represents the game.
 * Now it has a basic structure, that is needed for testing.
 * Feel free to add more props and methods if needed.
 */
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
    this.initialState = initialState
      ? initialState.map((row) => [...row])
      : Array.from({ length: 4 }, () => Array(4).fill(0));
    this.state = this.initialState.map((row) => [...row]);
    this.score = 0;
    this.status = 'idle';
  }

  moveLeft() {
    this.move('left');
  }

  moveRight() {
    this.move('right');
  }

  moveUp() {
    this.move('up');
  }

  moveDown() {
    this.move('down');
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
    return this.state.map((row) => [...row]);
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
    if (this.status !== 'idle') {
      return;
    }

    this.status = 'playing';

    if (this.state.some((row) => row.includes(2048))) {
      this.status = 'win';

      return;
    }

    this.addRandomTile();
    this.addRandomTile();

    if (!this.hasAvailableMoves()) {
      this.status = 'lose';
    }
  }

  /**
   * Resets the game.
   */
  restart() {
    this.state = this.initialState.map((row) => [...row]);
    this.score = 0;
    this.status = 'idle';
  }

  move(direction) {
    if (this.status !== 'playing') {
      return;
    }

    const isVertical = direction === 'up' || direction === 'down';
    const isReversed = direction === 'right' || direction === 'down';
    const nextState = this.state.map((row) => [...row]);
    let hasChanged = false;

    for (let index = 0; index < 4; index++) {
      const originalLine = isVertical
        ? this.state.map((row) => row[index])
        : [...this.state[index]];
      const orderedLine = isReversed
        ? [...originalLine].reverse()
        : originalLine;
      const compactedLine = orderedLine.filter(Boolean);
      const mergedLine = [];

      for (let cell = 0; cell < compactedLine.length; cell++) {
        if (compactedLine[cell] === compactedLine[cell + 1]) {
          const mergedValue = compactedLine[cell] * 2;

          mergedLine.push(mergedValue);
          this.score += mergedValue;
          cell++;
        } else {
          mergedLine.push(compactedLine[cell]);
        }
      }

      while (mergedLine.length < 4) {
        mergedLine.push(0);
      }

      const resultLine = isReversed ? mergedLine.reverse() : mergedLine;

      for (let cell = 0; cell < 4; cell++) {
        if (isVertical) {
          nextState[cell][index] = resultLine[cell];
        } else {
          nextState[index][cell] = resultLine[cell];
        }
      }

      if (originalLine.some((value, cell) => value !== resultLine[cell])) {
        hasChanged = true;
      }
    }

    if (!hasChanged) {
      return;
    }

    this.state = nextState;
    this.addRandomTile();

    if (this.state.some((row) => row.includes(2048))) {
      this.status = 'win';
    } else {
      this.status = this.hasAvailableMoves() ? 'playing' : 'lose';
    }
  }

  addRandomTile() {
    const emptyCells = [];

    for (let rowIndex = 0; rowIndex < 4; rowIndex++) {
      for (let colIndex = 0; colIndex < 4; colIndex++) {
        if (this.state[rowIndex][colIndex] === 0) {
          emptyCells.push([rowIndex, colIndex]);
        }
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    const [row, col] =
      emptyCells[Math.floor(Math.random() * emptyCells.length)];

    this.state[row][col] = Math.random() < 0.1 ? 4 : 2;
  }

  hasAvailableMoves() {
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        if (this.state[row][col] === 0) {
          return true;
        }

        if (col < 3 && this.state[row][col] === this.state[row][col + 1]) {
          return true;
        }

        if (row < 3 && this.state[row][col] === this.state[row + 1][col]) {
          return true;
        }
      }
    }

    return false;
  }
}

module.exports = Game;
