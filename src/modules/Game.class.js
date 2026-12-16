'use strict';

const BOARD_SIZE = 4;

const createEmptyBoard = () =>
  Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(0));

const cloneBoard = (board) => board.map((row) => [...row]);

class Game {
  constructor(initialState) {
    this.initialBoard = initialState
      ? cloneBoard(initialState)
      : createEmptyBoard();
    this.board = cloneBoard(this.initialBoard);
    this.score = 0;
    this.status = 'idle';
  }

  getScore() {
    return this.score;
  }

  getState() {
    return cloneBoard(this.board);
  }

  getStatus() {
    return this.status;
  }

  start() {
    this.status = 'playing';

    if (this.board.flat().every((cell) => cell === 0)) {
      this.addRandomTile();
      this.addRandomTile();
    }
  }

  restart() {
    this.board = cloneBoard(this.initialBoard);
    this.score = 0;
    this.status = 'idle';
  }

  moveLeft() {
    return this.executeMove(
      (board) => board,
      (board) => board,
    );
  }

  moveRight() {
    return this.executeMove(
      (board) => board.map((row) => [...row].reverse()),
      (board) => board.map((row) => [...row].reverse()),
    );
  }

  moveUp() {
    return this.executeMove(
      (board) => this.rotateCounterClockwise(board),
      (board) => this.rotateClockwise(board),
    );
  }

  moveDown() {
    return this.executeMove(
      (board) => this.rotateClockwise(board),
      (board) => this.rotateCounterClockwise(board),
    );
  }

  addRandomTile() {
    const emptyCells = [];

    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (this.board[r][c] === 0) {
          emptyCells.push({ r, c });
        }
      }
    }

    if (emptyCells.length === 0) {
      return false;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const cell = emptyCells[randomIndex];

    this.board[cell.r][cell.c] = Math.random() < 0.9 ? 2 : 4;

    return true;
  }

  slideAndMergeRowLeft(row) {
    const nonZero = row.filter((value) => value !== 0);
    const merged = [];
    let pointsEarned = 0;

    let i = 0;

    while (i < nonZero.length) {
      if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
        const sum = nonZero[i] * 2;

        merged.push(sum);
        pointsEarned += sum;
        i += 2;
      } else {
        merged.push(nonZero[i]);
        i += 1;
      }
    }

    while (merged.length < BOARD_SIZE) {
      merged.push(0);
    }

    const changed = merged.some((value, index) => value !== row[index]);

    return { row: merged, pointsEarned, changed };
  }

  applyLeftMoveToBoard(board) {
    let anyChanged = false;
    let totalPoints = 0;

    const nextBoard = board.map((row) => {
      const result = this.slideAndMergeRowLeft(row);

      if (result.changed) {
        anyChanged = true;
      }

      totalPoints += result.pointsEarned;

      return result.row;
    });

    return { nextBoard, anyChanged, totalPoints };
  }

  executeMove(transformToLeft, transformBack) {
    if (this.status !== 'playing') {
      return false;
    }

    const workingBoard = transformToLeft(this.board);
    const { nextBoard, anyChanged, totalPoints } =
      this.applyLeftMoveToBoard(workingBoard);

    if (!anyChanged) {
      return false;
    }

    this.board = transformBack(nextBoard);
    this.score += totalPoints;
    this.addRandomTile();
    this.updateStatus();

    return true;
  }

  updateStatus() {
    const has2048 = this.board.some((row) => row.includes(2048));

    if (has2048) {
      this.status = 'win';

      return;
    }

    if (!this.hasAvailableMoves()) {
      this.status = 'lose';
    }
  }

  hasAvailableMoves() {
    for (let row = 0; row < BOARD_SIZE; row++) {
      for (let col = 0; col < BOARD_SIZE; col++) {
        const current = this.board[row][col];

        if (current === 0) {
          return true;
        }

        if (col + 1 < BOARD_SIZE && current === this.board[row][col + 1]) {
          return true;
        }

        if (row + 1 < BOARD_SIZE && current === this.board[row + 1][col]) {
          return true;
        }
      }
    }

    return false;
  }

  rotateClockwise(board) {
    const result = createEmptyBoard();

    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        result[c][BOARD_SIZE - 1 - r] = board[r][c];
      }
    }

    return result;
  }

  rotateCounterClockwise(board) {
    const result = createEmptyBoard();

    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        result[BOARD_SIZE - 1 - c][r] = board[r][c];
      }
    }

    return result;
  }
}

module.exports = Game;
