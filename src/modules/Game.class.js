'use strict';

class Game {
  static SIZE = 4;
  static WIN_VALUE = 2048;

  constructor(initialState) {
    this._board = this._createBoard(initialState);
    this._score = 0;
    this._status = 'idle';
  }

  getState() {
    return this._board.map((row) => [...row]);
  }

  getScore() {
    return this._score;
  }

  getStatus() {
    return this._status;
  }

  start() {
    this._board = this._createEmptyBoard();
    this._score = 0;
    this._status = 'playing';
    this._spawnRandomTile();
    this._spawnRandomTile();
  }

  restart() {
    this.start();
  }

  moveLeft() {
    if (this._status !== 'playing') {
      return false;
    }

    let moved = false;

    const nextBoard = this._board.map((row) => {
      const { nextRow, rowMoved } = this._slideAndMergeRow(row);

      if (rowMoved) {
        moved = true;
      }

      return nextRow;
    });

    return this._finalizeMove(nextBoard, moved);
  }

  moveRight() {
    if (this._status !== 'playing') {
      return false;
    }

    let moved = false;

    const nextBoard = this._board.map((row) => {
      const reversed = [...row].reverse();
      const { nextRow, rowMoved } = this._slideAndMergeRow(reversed);

      if (rowMoved) {
        moved = true;
      }

      return nextRow.reverse();
    });

    return this._finalizeMove(nextBoard, moved);
  }

  moveUp() {
    if (this._status !== 'playing') {
      return false;
    }

    let moved = false;
    const nextBoard = this._createEmptyBoard();

    for (let col = 0; col < Game.SIZE; col++) {
      const column = [];

      for (let row = 0; row < Game.SIZE; row++) {
        column.push(this._board[row][col]);
      }

      const { nextRow, rowMoved } = this._slideAndMergeRow(column);

      if (rowMoved) {
        moved = true;
      }

      for (let row = 0; row < Game.SIZE; row++) {
        nextBoard[row][col] = nextRow[row];
      }
    }

    return this._finalizeMove(nextBoard, moved);
  }

  moveDown() {
    if (this._status !== 'playing') {
      return false;
    }

    let moved = false;
    const nextBoard = this._createEmptyBoard();

    for (let col = 0; col < Game.SIZE; col++) {
      const column = [];

      for (let row = Game.SIZE - 1; row >= 0; row--) {
        column.push(this._board[row][col]);
      }

      const { nextRow, rowMoved } = this._slideAndMergeRow(column);

      if (rowMoved) {
        moved = true;
      }

      const restored = nextRow.reverse();

      for (let row = 0; row < Game.SIZE; row++) {
        nextBoard[row][col] = restored[row];
      }
    }

    return this._finalizeMove(nextBoard, moved);
  }

  _createEmptyBoard() {
    return Array.from({ length: Game.SIZE }, () => Array(Game.SIZE).fill(0));
  }

  _createBoard(initialState) {
    if (!Array.isArray(initialState)) {
      return this._createEmptyBoard();
    }

    return initialState.map((row) => [...row]);
  }

  _slideAndMergeRow(row) {
    const compact = row.filter((cell) => cell !== 0);
    const merged = [];
    let rowMoved = false;

    for (let i = 0; i < compact.length; i++) {
      if (i + 1 < compact.length && compact[i] === compact[i + 1]) {
        const sum = compact[i] * 2;

        merged.push(sum);
        this._score += sum;
        i++;
      } else {
        merged.push(compact[i]);
      }
    }

    while (merged.length < Game.SIZE) {
      merged.push(0);
    }

    for (let i = 0; i < Game.SIZE; i++) {
      if (row[i] !== merged[i]) {
        rowMoved = true;
        break;
      }
    }

    return { nextRow: merged, rowMoved };
  }

  _finalizeMove(nextBoard, moved) {
    if (!moved) {
      return false;
    }

    this._board = nextBoard;
    this._spawnRandomTile();
    this._updateStatus();

    return true;
  }

  _getEmptyCells() {
    const emptyCells = [];

    for (let row = 0; row < Game.SIZE; row++) {
      for (let col = 0; col < Game.SIZE; col++) {
        if (this._board[row][col] === 0) {
          emptyCells.push({ row, col });
        }
      }
    }

    return emptyCells;
  }

  _spawnRandomTile() {
    const emptyCells = this._getEmptyCells();

    if (emptyCells.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const { row, col } = emptyCells[randomIndex];
    const value = Math.random() < 0.9 ? 2 : 4;

    this._board[row][col] = value;
  }

  _hasWinTile() {
    for (let row = 0; row < Game.SIZE; row++) {
      for (let col = 0; col < Game.SIZE; col++) {
        if (this._board[row][col] >= Game.WIN_VALUE) {
          return true;
        }
      }
    }

    return false;
  }

  _hasAvailableMoves() {
    if (this._getEmptyCells().length > 0) {
      return true;
    }

    for (let row = 0; row < Game.SIZE; row++) {
      for (let col = 0; col < Game.SIZE; col++) {
        const current = this._board[row][col];

        if (col + 1 < Game.SIZE && current === this._board[row][col + 1]) {
          return true;
        }

        if (row + 1 < Game.SIZE && current === this._board[row + 1][col]) {
          return true;
        }
      }
    }

    return false;
  }

  _updateStatus() {
    if (this._hasWinTile()) {
      this._status = 'win';

      return;
    }

    if (!this._hasAvailableMoves()) {
      this._status = 'lose';
    }
  }
}

export default Game;
