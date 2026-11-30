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
    if (initialState) {
      this.board = initialState.map((row) => [...row]);
    } else {
      this.board = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
      ];
    }

    this.score = 0;
    this.status = 'idle';
  }
  removeZeros(row) {
    return row.filter((item) => item !== 0);
  }
  sumTile(row) {
    const newRow = this.removeZeros(row);

    for (let i = 0; i < newRow.length - 1; i++) {
      if (newRow[i] === newRow[i + 1]) {
        this.score += newRow[i] * 2;
        newRow[i] *= 2;
        newRow[i + 1] = 0;
      }
    }

    return this.removeZeros(newRow);
  }
  addRandomTile() {
    const emptyCells = [];

    for (let i = 0; i < this.board.length; i++) {
      for (let j = 0; j < this.board[i].length; j++) {
        if (this.board[i][j] === 0) {
          emptyCells.push([i, j]);
        }
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const randomCell = emptyCells[randomIndex];

    this.board[randomCell[0]][randomCell[1]] = Math.random() < 0.1 ? 4 : 2;
  }
  moveLeft() {
    const oldBoard = this.board.map((item) => [...item]);

    for (let i = 0; i < this.board.length; i++) {
      const newRow = this.sumTile(this.board[i]);
      const a = this.board[i].length - newRow.length;

      for (let j = 0; j < a; j++) {
        newRow.push(0);
      }
      this.board[i] = newRow;
    }

    if (JSON.stringify(oldBoard) !== JSON.stringify(this.board)) {
      this.addRandomTile();
    }

    return JSON.stringify(oldBoard) !== JSON.stringify(this.board);
  }
  moveRight() {
    this.board.map((row) => row.reverse());

    const moved = this.moveLeft();

    this.board.map((row) => row.reverse());

    return moved;
  }
  transpose() {
    const newBoard = [];

    for (let i = 0; i < this.board.length; i++) {
      newBoard[i] = [];

      for (let j = 0; j < this.board[i].length; j++) {
        newBoard[i][j] = this.board[j][i];
      }
    }
    this.board = newBoard;
  }
  moveUp() {
    this.transpose();

    const moved = this.moveLeft();

    this.transpose();

    return moved;
  }
  moveDown() {
    this.transpose();

    const moved = this.moveRight();

    this.transpose();

    return moved;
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
    return this.board;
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
    let hasEmptyCell = false;

    for (let i = 0; i < this.board.length; i++) {
      for (let j = 0; j < this.board[i].length; j++) {
        if (this.board[i][j] >= 2048) {
          this.status = 'win';

          return this.status;
        }

        if (this.board[i][j] === 0) {
          hasEmptyCell = true;
        }
      }
    }

    if (!hasEmptyCell) {
      let canMove = false;

      for (let i = 0; i < this.board.length; i++) {
        for (let j = 0; j < this.board[i].length; j++) {
          if (
            j < this.board[i].length - 1 &&
            this.board[i][j] === this.board[i][j + 1]
          ) {
            canMove = true;
          }

          if (
            i < this.board.length - 1 &&
            this.board[i][j] === this.board[i + 1][j]
          ) {
            canMove = true;
          }
        }
      }

      if (!canMove) {
        this.status = 'lose';
      }
    }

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
    this.board = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ];
    this.score = 0;
    this.status = 'idle';
  }

  // Add your own methods here
}

module.exports = Game;
