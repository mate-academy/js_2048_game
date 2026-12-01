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
    this.board = initialState;
    this.score = 0;
    this.status = 'idle';
  }

  moveLeft() {
    const copyBoard = structuredClone(this.board);

    this.board = this.board.map((row) => {
      let newArray = row.filter((element) => element !== 0);

      for (let i = 1; i < newArray.length; i++) {
        if (newArray[i - 1] === newArray[i]) {
          newArray[i - 1] = newArray[i - 1] * 2;
          newArray[i] = 0;
          this.score += newArray[i - 1];
          i++;
        }
      }

      newArray = newArray.filter((element) => element !== 0);

      while (newArray.length < 4) {
        newArray.push(0);
      }

      return newArray;
    });

    if (this.hasBoardChanged(copyBoard)) {
      this.addRandomNumber();
      this.checkWin();
      this.checkLose();
    }
  }
  moveRight() {
    const copyBoard = structuredClone(this.board);

    this.board = this.board.map((row) => {
      let newArray = row.filter((element) => element !== 0);

      for (let i = newArray.length - 1; i >= 1; i--) {
        if (newArray[i - 1] === newArray[i]) {
          newArray[i] = newArray[i] * 2;
          newArray[i - 1] = 0;
          this.score += newArray[i];
          i--;
        }
      }

      newArray = newArray.filter((element) => element !== 0);

      while (newArray.length < 4) {
        newArray.unshift(0);
      }

      return newArray;
    });

    if (this.hasBoardChanged(copyBoard)) {
      this.addRandomNumber();
      this.checkWin();
      this.checkLose();
    }
  }
  moveUp() {
    const copyBoard = structuredClone(this.board);

    let filteredRow = [];

    filteredRow = this.changeDirection(this.board);

    filteredRow = filteredRow.map((row) => {
      let currentRow = row.filter((element) => element !== 0);

      for (let i = 1; i < currentRow.length; i++) {
        if (currentRow[i - 1] === currentRow[i]) {
          currentRow[i - 1] = currentRow[i - 1] * 2;
          currentRow[i] = 0;
          this.score += currentRow[i - 1];
          i++;
        }
      }

      currentRow = currentRow.filter((element) => element !== 0);

      while (currentRow.length < 4) {
        currentRow.push(0);
      }

      return currentRow;
    });

    filteredRow = this.changeDirection(filteredRow);

    this.board = filteredRow;

    if (this.hasBoardChanged(copyBoard)) {
      this.addRandomNumber();
      this.checkWin();
      this.checkLose();
    }
  }
  moveDown() {
    const copyBoard = structuredClone(this.board);

    let filteredRow = [];

    filteredRow = this.changeDirection(this.board);

    filteredRow = filteredRow.map((row) => {
      let currentRow = row.filter((element) => element !== 0);

      for (let i = 1; i < currentRow.length; i++) {
        if (currentRow[i - 1] === currentRow[i]) {
          currentRow[i - 1] = currentRow[i - 1] * 2;
          currentRow[i] = 0;
          this.score += currentRow[i - 1];
          i++;
        }
      }

      currentRow = currentRow.filter((element) => element !== 0);

      while (currentRow.length < 4) {
        currentRow.unshift(0);
      }

      return currentRow;
    });

    filteredRow = this.changeDirection(filteredRow);

    this.board = filteredRow;

    if (this.hasBoardChanged(copyBoard)) {
      this.addRandomNumber();
      this.checkWin();
      this.checkLose();
    }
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
    return this.status;
  }

  /**
   * Starts the game.
   */
  start() {
    this.status = 'playing';
    this.addRandomNumber();
    this.addRandomNumber();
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
    this.start();
  }

  // Add your own methods here

  getEmptyCells() {
    const emptyCells = [];

    for (let i = 0; i < this.board.length; i++) {
      for (let j = 0; j < this.board[i].length; j++) {
        if (this.board[i][j] === 0) {
          emptyCells.push([i, j]);
        }
      }
    }

    return emptyCells;
  }

  addRandomNumber() {
    const empty = this.getEmptyCells();

    if (!empty.length) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * empty.length);
    const [row, column] = empty[randomIndex];

    this.board[row][column] = this.getRandomNumber();
  }

  getRandomNumber() {
    if (Math.random() < 0.1) {
      return 4;
    } else {
      return 2;
    }
  }

  changeDirection(array) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
      const copy = [];

      for (let j = 0; j < array[i].length; j++) {
        copy.push(array[j][i]);
      }
      result.push(copy);
    }

    return result;
  }

  hasBoardChanged(previousBoard) {
    return JSON.stringify(previousBoard) !== JSON.stringify(this.board);
  }

  checkWin() {
    const boardFlat = this.board.flat();

    if (boardFlat.includes(2048)) {
      this.status = 'win';
    }
  }

  checkLose() {
    const boardFlat = this.board.flat();

    let count = 0;

    for (let i = 0; i < boardFlat.length; i++) {
      if (boardFlat[i] > 0) {
        count++;
      }
    }

    if (count === 16) {
      for (let i = 0; i < this.board.length; i++) {
        for (let j = 0; j < this.board[i].length; j++) {
          if (
            this.board[i][j] === this.board[i][j + 1] ||
            this.board[i][j] === this.board[i + 1]?.[j]
          ) {
            return false;
          }
        }
      }
      this.status = 'lose';

      return true;
    }

    return false;
  }
}

module.exports = Game;
