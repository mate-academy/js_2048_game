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
    this.initialState = initialState || this.getEmptyState();
    this.state = this.copyState(this.initialState);
    this.score = 0;
    this.status = 'idle';
  }

  moveLeft() {
    if (this.isFinished()) {
      return false;
    }

    const newState = [];
    let points = 0;

    for (let row = 0; row < 4; row++) {
      const result = this.slideRow(this.state[row]);

      newState.push(result.row);
      points += result.points;
    }

    return this.finishMove(newState, points);
  }

  moveRight() {
    if (this.isFinished()) {
      return false;
    }

    const newState = [];
    let points = 0;

    for (let row = 0; row < 4; row++) {
      const result = this.slideRow([...this.state[row]].reverse());

      newState.push(result.row.reverse());
      points += result.points;
    }

    return this.finishMove(newState, points);
  }

  moveUp() {
    if (this.isFinished()) {
      return false;
    }

    const newState = this.getEmptyState();
    let points = 0;

    for (let col = 0; col < 4; col++) {
      const column = [];

      for (let row = 0; row < 4; row++) {
        column.push(this.state[row][col]);
      }

      const result = this.slideRow(column);

      points += result.points;

      for (let row = 0; row < 4; row++) {
        newState[row][col] = result.row[row];
      }
    }

    return this.finishMove(newState, points);
  }

  moveDown() {
    if (this.isFinished()) {
      return false;
    }

    const newState = this.getEmptyState();
    let points = 0;

    for (let col = 0; col < 4; col++) {
      const column = [];

      for (let row = 3; row >= 0; row--) {
        column.push(this.state[row][col]);
      }

      const result = this.slideRow(column);

      points += result.points;

      for (let row = 0; row < 4; row++) {
        newState[3 - row][col] = result.row[row];
      }
    }

    return this.finishMove(newState, points);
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
    return this.copyState(this.state);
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

    let hasNumbers = false;

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        if (this.state[row][col] !== 0) {
          hasNumbers = true;
        }
      }
    }

    if (!hasNumbers) {
      this.addRandomCell();
      this.addRandomCell();
    }
  }

  /**
   * Resets the game.
   */
  restart() {
    this.state = this.copyState(this.initialState);
    this.score = 0;
    this.status = 'idle';
  }

  // Add your own methods here
  getEmptyState() {
    return [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
  }

  copyState(state) {
    return state.map((line) => [...line]);
  }

  isFinished() {
    return this.status === 'win' || this.status === 'lose';
  }

  slideRow(line) {
    const numbers = line.filter((number) => number !== 0);
    const newRow = [];
    let points = 0;

    for (let i = 0; i < numbers.length; i++) {
      if (numbers[i] === numbers[i + 1]) {
        newRow.push(numbers[i] * 2);
        points += numbers[i] * 2;
        i++;
      } else {
        newRow.push(numbers[i]);
      }
    }

    while (newRow.length < 4) {
      newRow.push(0);
    }

    return { row: newRow, points };
  }

  finishMove(newState, points) {
    if (JSON.stringify(newState) === JSON.stringify(this.state)) {
      return false;
    }

    this.state = newState;
    this.score += points;
    this.addRandomCell();
    this.checkStatus();

    return true;
  }

  addRandomCell() {
    const emptyCells = [];

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        if (this.state[row][col] === 0) {
          emptyCells.push({ row, col });
        }
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    const index = Math.floor(Math.random() * emptyCells.length);
    const cell = emptyCells[index];

    this.state[cell.row][cell.col] = Math.random() < 0.1 ? 4 : 2;
  }

  checkStatus() {
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        if (this.state[row][col] === 2048) {
          this.status = 'win';

          return;
        }
      }
    }

    if (!this.hasMoves()) {
      this.status = 'lose';
    }
  }

  hasMoves() {
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        const value = this.state[row][col];

        if (value === 0) {
          return true;
        }

        if (col < 3 && value === this.state[row][col + 1]) {
          return true;
        }

        if (row < 3 && value === this.state[row + 1][col]) {
          return true;
        }
      }
    }

    return false;
  }
}

module.exports = Game;
