'use strict';

const BOARD_SIZE = 4;

const STATUS = {
  IDLE: 'idle',
  PLAYING: 'playing',
  WIN: 'win',
  LOSE: 'lose',
};

function createEmptyBoard() {
  const board = [];

  for (let i = 0; i < BOARD_SIZE; i++) {
    board.push(new Array(BOARD_SIZE).fill(0));
  }

  return board;
}

function cloneBoard(board) {
  return board.map((row) => [...row]);
}

class Game {
  constructor(initialState) {
    this.initialState = initialState
      ? cloneBoard(initialState)
      : createEmptyBoard();

    this.board = cloneBoard(this.initialState);
    this.score = 0;
    this.status = STATUS.IDLE;
  }

  moveLeft() {
    return this.applyMove((row) => this.slideAndMergeRow(row));
  }

  moveRight() {
    return this.applyMove((row) => {
      const reversed = [...row].reverse();
      const { newRow, rowMoved } = this.slideAndMergeRow(reversed);

      return {
        newRow: newRow.reverse(),
        rowMoved,
      };
    });
  }

  moveUp() {
    this.transpose();

    const moved = this.applyMove((row) => this.slideAndMergeRow(row));

    this.transpose();

    return moved;
  }

  moveDown() {
    this.transpose();

    const moved = this.applyMove((row) => {
      const reversed = [...row].reverse();
      const { newRow, rowMoved } = this.slideAndMergeRow(reversed);

      return {
        newRow: newRow.reverse(),
        rowMoved,
      };
    });

    this.transpose();

    return moved;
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
    if (this.status !== STATUS.IDLE) {
      return;
    }

    this.status = STATUS.PLAYING;

    if (this.isBoardEmpty()) {
      this.spawnTile();
      this.spawnTile();
    }
  }

  restart() {
    this.board = cloneBoard(this.initialState);
    this.score = 0;
    this.status = STATUS.IDLE;
  }

  applyMove(transformRow) {
    if (this.status !== STATUS.PLAYING) {
      return false;
    }

    let moved = false;
    const nextBoard = this.board.map((row) => {
      const { newRow, rowMoved } = transformRow(row);

      if (rowMoved) {
        moved = true;
      }

      return newRow;
    });

    if (!moved) {
      return false;
    }

    this.board = nextBoard;
    this.spawnTile();
    this.updateStatus();

    return true;
  }

  slideAndMergeRow(row) {
    const filtered = row.filter((value) => value !== 0);
    const merged = [];
    let rowMoved = false;

    for (let i = 0; i < filtered.length; i++) {
      if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
        const sum = filtered[i] * 2;

        merged.push(sum);
        this.score += sum;
        i++;
        rowMoved = true;
      } else {
        merged.push(filtered[i]);
      }
    }

    while (merged.length < BOARD_SIZE) {
      merged.push(0);
    }

    if (!rowMoved) {
      rowMoved = merged.some((value, idx) => value !== row[idx]);
    }

    return { newRow: merged, rowMoved };
  }

  transpose() {
    const transposed = [];

    for (let colIndex = 0; colIndex < BOARD_SIZE; colIndex++) {
      const column = [];

      for (let rowIndex = 0; rowIndex < BOARD_SIZE; rowIndex++) {
        column.push(this.board[rowIndex][colIndex]);
      }

      transposed.push(column);
    }

    this.board = transposed;
  }

  spawnTile() {
    const emptyIndices = [];

    for (let i = 0; i < BOARD_SIZE * BOARD_SIZE; i++) {
      const rowIndex = Math.floor(i / BOARD_SIZE);
      const colIndex = i % BOARD_SIZE;

      if (this.board[rowIndex][colIndex] === 0) {
        emptyIndices.push(i);
      }
    }

    if (emptyIndices.length === 0) {
      return;
    }

    const randomOffset = Math.floor(Math.random() * emptyIndices.length);
    const chosenIndex = emptyIndices[randomOffset];
    const targetRow = Math.floor(chosenIndex / BOARD_SIZE);
    const targetCol = chosenIndex % BOARD_SIZE;

    this.board[targetRow][targetCol] = Math.random() < 0.1 ? 4 : 2;
  }

  updateStatus() {
    const has2048 = this.board.some((row) => row.includes(2048));

    if (has2048) {
      this.status = STATUS.WIN;

      return;
    }

    if (!this.hasAvailableMoves()) {
      this.status = STATUS.LOSE;
    }
  }

  hasAvailableMoves() {
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        const current = this.board[r][c];

        if (current === 0) {
          return true;
        }

        if (c + 1 < BOARD_SIZE && current === this.board[r][c + 1]) {
          return true;
        }

        if (r + 1 < BOARD_SIZE && current === this.board[r + 1][c]) {
          return true;
        }
      }
    }

    return false;
  }

  isBoardEmpty() {
    return this.board.every((row) => row.every((cell) => cell === 0));
  }
}

export default Game;
