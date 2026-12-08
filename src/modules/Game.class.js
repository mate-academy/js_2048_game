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
    this.initialState = (initialState || this.createEmptyState()).map((row) => [
      ...row,
    ]);
    this.state = this.initialState.map((row) => [...row]);
    this.score = 0;
    this.status = 'idle';
  }

  moveLeft() {
    return this.move('left');
  }

  moveRight() {
    return this.move('right');
  }

  moveUp() {
    return this.move('up');
  }

  moveDown() {
    return this.move('down');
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
    this.addRandomTile();
    this.addRandomTile();
    this.updateStatus();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.state = this.initialState.map((row) => [...row]);
    this.score = 0;
    this.status = 'idle';
  }

  createEmptyState() {
    return Array.from({ length: 4 }, () => Array(4).fill(0));
  }

  move(direction) {
    if (this.status !== 'playing') {
      return false;
    }

    const nextState = this.createEmptyState();
    let scoreIncrease = 0;

    for (let index = 0; index < 4; index++) {
      const line = this.getLine(index, direction);
      const compactedLine = line.filter((value) => value !== 0);
      const mergedLine = [];

      for (let position = 0; position < compactedLine.length; position++) {
        if (compactedLine[position] === compactedLine[position + 1]) {
          const mergedValue = compactedLine[position] * 2;

          mergedLine.push(mergedValue);
          scoreIncrease += mergedValue;
          position++;
        } else {
          mergedLine.push(compactedLine[position]);
        }
      }

      while (mergedLine.length < 4) {
        mergedLine.push(0);
      }

      this.setLine(nextState, index, direction, mergedLine);
    }

    if (this.statesAreEqual(this.state, nextState)) {
      return false;
    }

    this.state = nextState;
    this.score += scoreIncrease;
    this.addRandomTile();
    this.updateStatus();

    return true;
  }

  getLine(index, direction) {
    let line;

    if (direction === 'left' || direction === 'right') {
      line = [...this.state[index]];
    } else {
      line = this.state.map((row) => row[index]);
    }

    return direction === 'right' || direction === 'down'
      ? line.reverse()
      : line;
  }

  setLine(state, index, direction, line) {
    const shouldReverse = direction === 'right' || direction === 'down';
    const positionedLine = shouldReverse ? [...line].reverse() : line;

    if (direction === 'left' || direction === 'right') {
      state[index] = positionedLine;

      return;
    }

    positionedLine.forEach((value, row) => {
      state[row][index] = value;
    });
  }

  statesAreEqual(firstState, secondState) {
    for (let rowIndex = 0; rowIndex < 4; rowIndex++) {
      for (let columnIndex = 0; columnIndex < 4; columnIndex++) {
        if (
          firstState[rowIndex][columnIndex] !==
          secondState[rowIndex][columnIndex]
        ) {
          return false;
        }
      }
    }

    return true;
  }

  addRandomTile() {
    const emptyCells = [];

    this.state.forEach((row, rowIndex) => {
      row.forEach((value, columnIndex) => {
        if (value === 0) {
          emptyCells.push([rowIndex, columnIndex]);
        }
      });
    });

    if (emptyCells.length === 0) {
      return;
    }

    const [selectedRow, selectedColumn] =
      emptyCells[Math.floor(Math.random() * emptyCells.length)];

    this.state[selectedRow][selectedColumn] = Math.random() < 0.1 ? 4 : 2;
  }

  updateStatus() {
    if (this.state.some((row) => row.includes(2048))) {
      this.status = 'win';

      return;
    }

    const hasEmptyCell = this.state.some((row) => row.includes(0));

    if (hasEmptyCell) {
      this.status = 'playing';

      return;
    }

    for (let rowIndex = 0; rowIndex < 4; rowIndex++) {
      for (let columnIndex = 0; columnIndex < 4; columnIndex++) {
        const value = this.state[rowIndex][columnIndex];
        const hasHorizontalMatch =
          columnIndex < 3 && value === this.state[rowIndex][columnIndex + 1];
        const hasVerticalMatch =
          rowIndex < 3 && value === this.state[rowIndex + 1][columnIndex];

        if (hasHorizontalMatch || hasVerticalMatch) {
          this.status = 'playing';

          return;
        }
      }
    }

    this.status = 'lose';
  }
}

module.exports = Game;
