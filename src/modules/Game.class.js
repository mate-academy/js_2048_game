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
    @default
   * [[0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0],
   *  [0, 0, 0, 0]]
   *
   * If passed, the board will be initialized with the provided
   * initial state.
   */
  rows = 4;
  columns = 4;

  constructor(
    initialState = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  ) {
    // eslint-disable-next-line no-console
    // console.log(initialState);
    this.status = 'idle';
    this.defaultBoard = cloneBoard(initialState);
    this.board = cloneBoard(initialState);
    this.score = 0;
  }

  moveLeft() {
    this.applyMove((board) => slideLeft(board));
  }

  moveRight() {
    this.applyMove((board) => {
      const reversedBoard = board.map((row) => [...row].reverse());
      const { board: movedBoard, scoreGained } = slideLeft(reversedBoard);
      const restoredBoard = movedBoard.map((row) => [...row].reverse());

      return { board: restoredBoard, scoreGained };
    });
  }

  moveUp() {
    this.applyMove((board) => {
      const transposedBoard = transpose(board);
      const { board: movedBoard, scoreGained } = slideLeft(transposedBoard);
      const restoredBoard = transpose(movedBoard);

      return { board: restoredBoard, scoreGained };
    });
  }

  moveDown() {
    this.applyMove((board) => {
      const transposedBoard = transpose(board).map((col) => col.reverse());

      const { board: movedBoard, scoreGained } = slideLeft(transposedBoard);
      const restoredBoard = transpose(
        movedBoard.map((column) => [...column].reverse()),
      );

      return { board: restoredBoard, scoreGained };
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
    if (this.status !== 'idle') {
      return;
    }
    this.status = 'playing';
    this.spawnTile();
    this.spawnTile();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.board = cloneBoard(this.defaultBoard);
    this.status = 'idle';
    this.score = 0;
  }

  // Add your own methods here
  spawnTile() {
    const emptyCells = [];

    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.columns; j++) {
        if (this.board[i][j] === 0) {
          emptyCells.push([i, j]);
        }
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    const randomCell = Math.floor(Math.random() * emptyCells.length);
    const randomValue = Math.floor(Math.random() * 10);

    const row = emptyCells[randomCell][0];
    const col = emptyCells[randomCell][1];

    this.board[row][col] = randomValue === 9 ? 4 : 2;
  }

  applyMove(moveFn) {
    if (this.status !== 'playing') {
      return;
    }

    const oldBoard = cloneBoard(this.board);

    const { board, scoreGained } = moveFn([...this.board]);

    this.board = board;
    this.score += scoreGained;

    if (!boardsAreEqual(oldBoard, this.board)) {
      this.spawnTile();
    }

    this.updateStatus();
  }

  updateStatus() {
    for (const row of this.board) {
      if (row.includes(2048)) {
        this.status = 'win';

        return;
      }
    }

    let movesAvailable = false;

    for (let i = 0; i < this.rows; i++) {
      for (let j = 0; j < this.columns; j++) {
        if (this.board[i][j] === 0) {
          movesAvailable = true;

          return;
        }

        if (j < this.columns - 1 && this.board[i][j] === this.board[i][j + 1]) {
          movesAvailable = true;

          return;
        }

        if (i < this.rows - 1 && this.board[i][j] === this.board[i + 1][j]) {
          movesAvailable = true;

          return;
        }
      }
    }

    if (!movesAvailable) {
      this.status = 'lose';
    }
  }
}

function cloneBoard(board) {
  const cloned = board.map((row) => [...row]);

  return cloned;
}

function mergeCells(row) {
  const merged = [];
  let scoreToAdd = 0;
  const tiles = row.filter((cell) => cell > 0);

  for (let i = 0; i < tiles.length; i++) {
    const current = tiles[i];
    const next = tiles[i + 1];

    if (current === next) {
      const value = current + next;

      merged.push(value);
      scoreToAdd += value;
      i++;
    } else {
      merged.push(current);
    }
  }

  while (merged.length < 4) {
    merged.push(0);
  }

  return { row: merged, scoreToAdd };
}

function slideLeft(board) {
  const boardCopy = cloneBoard(board);
  let scoreGained = 0;

  for (let i = 0; i < 4; i++) {
    const { row, scoreToAdd } = mergeCells(boardCopy[i]);

    boardCopy[i] = row;
    scoreGained += scoreToAdd;
  }

  return { board: boardCopy, scoreGained };
}

function transpose(board) {
  return board.map((_, colIndex) => board.map((row) => row[colIndex]));
}

function boardsAreEqual(board1, board2) {
  const rowsMatch = (row, i) => row.every((cell, j) => cell === board2[i][j]);

  return board1.every(rowsMatch);
}

module.exports = Game;
