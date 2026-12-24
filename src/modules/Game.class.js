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
  constructor(
    initialState = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  ) {
    this.initialState = initialState.map((row) => [...row]);
    this.field = initialState.map((row) => [...row]);
    this.score = 0;
    this.status = Game.STATUS_IDLE;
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

  rotateClockwise(board) {
    const size = board.length;

    return Array.from(
      { length: size },
      (_, i) => Array.from({ length: size }, (__, j) => board[size - 1 - j][i]),
      // eslint-disable-next-line function-paren-newline
    );
  }

  move(direction) {
    if (this.status !== Game.STATUS_PLAYING) {
      return;
    }

    const rotationsMap = {
      left: 0,
      down: 1,
      right: 2,
      up: 3,
    };
    const rotations = rotationsMap[direction];

    if (rotations === undefined) {
      return;
    }

    let rotatingField = this.field.map((row) => [...row]);

    for (let i = 0; i < rotations; i++) {
      rotatingField = this.rotateClockwise(rotatingField);
    }

    let movedField = rotatingField.map((row) => this.moveRow(row));

    const rotateBackTimes = (4 - rotations) % 4;

    for (let i = 0; i < rotateBackTimes; i++) {
      movedField = this.rotateClockwise(movedField);
    }

    const fieldChanged = movedField.some(
      (row, i) => row.some((value, j) => value !== this.field[i][j]),
      // eslint-disable-next-line function-paren-newline
    );

    if (fieldChanged) {
      this.field = movedField;
      this.addTile();
      this.updateStatus();

      return true;
    }

    return false;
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
    return this.field.map((row) => [...row]);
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
    if (this.status !== Game.STATUS_IDLE) {
      return;
    }

    this.status = Game.STATUS_PLAYING;
    this.addTile();
    this.addTile();
    this.updateStatus();
  }

  restart() {
    this.status = Game.STATUS_IDLE;
    this.score = 0;
    this.field = this.initialState.map((row) => [...row]);
  }

  moveRow(row) {
    const rowNoZero = row.filter((value) => value !== 0);
    const merged = [];

    for (let i = 0; i < rowNoZero.length; i++) {
      if (rowNoZero[i] === rowNoZero[i + 1]) {
        const sum = rowNoZero[i] + rowNoZero[i + 1];

        merged.push(sum);
        this.score += sum;
        i++;
      } else {
        merged.push(rowNoZero[i]);
      }
    }

    while (merged.length < row.length) {
      merged.push(0);
    }

    return merged;
  }

  hasMoves() {
    const size = this.field.length;

    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        if (this.field[i][j] === 0) {
          return true;
        }

        if (i + 1 < size && this.field[i][j] === this.field[i + 1][j]) {
          return true;
        }

        if (j + 1 < size && this.field[i][j] === this.field[i][j + 1]) {
          return true;
        }
      }
    }

    return false;
  }

  updateStatus() {
    const includes2048 = this.field.some((row) => row.includes(2048));

    if (includes2048) {
      this.status = Game.STATUS_WIN;

      return;
    }

    if (!this.hasMoves()) {
      this.status = Game.STATUS_LOSE;
    }
  }

  addTile() {
    const emptyCells = [];

    for (let i = 0; i < this.field.length; i++) {
      for (let j = 0; j < this.field[i].length; j++) {
        if (this.field[i][j] === 0) {
          emptyCells.push([i, j]);
        }
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const [row, col] = emptyCells[randomIndex];

    this.field[row][col] = Math.random() < 0.9 ? 2 : 4;
  }
}

Game.STATUS_IDLE = 'idle';
Game.STATUS_PLAYING = 'playing';
Game.STATUS_WIN = 'win';
Game.STATUS_LOSE = 'lose';

module.exports = Game;
