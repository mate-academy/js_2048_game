'use strict';

/**
 * This class represents the game.
 * Now it has a basic structure, that is needed for testing.
 * Feel free to add more props and methods if needed.
 */
class Game {
  static STATUS = {
    IDLE: 'idle',
    PLAYING: 'playing',
    WIN: 'win',
    LOSE: 'lose',
  };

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
      : this.#createEmptyBoard();

    this.state = this.initialState.map((row) => [...row]);
    this.score = 0;
    this.status = Game.STATUS.IDLE;
  }

  #createEmptyBoard() {
    return Array.from({ length: 4 }, () => Array(4).fill(0));
  }

  moveLeft() {
    this.#move('left');
  }

  moveRight() {
    this.#move('right');
  }

  moveUp() {
    this.#move('up');
  }

  moveDown() {
    this.#move('down');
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
    if (this.status !== Game.STATUS.IDLE) {
      return;
    }

    this.status = Game.STATUS.PLAYING;
    this.#addRandomTile();
    this.#addRandomTile();
    this.#updateStatus();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.state = this.initialState.map((row) => [...row]);
    this.score = 0;
    this.status = Game.STATUS.IDLE;
  }

  #move(direction) {
    if (this.status !== Game.STATUS.PLAYING) {
      return;
    }

    let moved = false;
    let scoreGained = 0;
    const nextState = this.state.map((row) => [...row]);

    const slideAndMerge = (line) => {
      const filtered = line.filter((cell) => cell !== 0);
      const merged = [];
      let i = 0;

      while (i < filtered.length) {
        if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
          const doubled = filtered[i] * 2;

          merged.push(doubled);
          scoreGained += doubled;
          i += 2;
        } else {
          merged.push(filtered[i]);
          i += 1;
        }
      }

      while (merged.length < 4) {
        merged.push(0);
      }

      return merged;
    };

    if (direction === 'left' || direction === 'right') {
      for (let r = 0; r < 4; r += 1) {
        const row = direction === 'right'
          ? [...nextState[r]].reverse()
          : [...nextState[r]];
        const processed = slideAndMerge(row);
        const resultRow = direction === 'right'
          ? processed.reverse()
          : processed;

        if (resultRow.some((val, c) => val !== nextState[r][c])) {
          moved = true;
          nextState[r] = resultRow;
        }
      }
    } else {
      for (let c = 0; c < 4; c += 1) {
        const col = [];

        for (let r = 0; r < 4; r += 1) {
          col.push(nextState[r][c]);
        }

        const orientedCol = direction === 'down' ? col.reverse() : col;
        const processed = slideAndMerge(orientedCol);
        const resultCol = direction === 'down' ? processed.reverse() : processed;

        for (let r = 0; r < 4; r += 1) {
          if (resultCol[r] !== nextState[r][c]) {
            moved = true;
            nextState[r][c] = resultCol[r];
          }
        }
      }
    }

    if (!moved) {
      return;
    }

    this.state = nextState;
    this.score += scoreGained;
    this.#addRandomTile();
    this.#updateStatus();
  }

#addRandomTile() {
    const emptyCells = [];

    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        if (this.state[row][col] === 0) {
          emptyCells.push({
            row,
            col,
          });
        }
      }
    }

    if (emptyCells.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const selectedCell = emptyCells[randomIndex];

    this.state[selectedCell.row][selectedCell.col] = Math.random() < 0.1 ? 4 : 2;
  }

  #updateStatus() {
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        if (this.state[row][col] === 2048) {
          this.status = Game.STATUS.WIN;

          return;
        }
      }
    }

    if (!this.#hasAvailableMoves()) {
      this.status = Game.STATUS.LOSE;
    }
  }

  #hasAvailableMoves() {
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 4; col += 1) {
        const current = this.state[row][col];

        if (current === 0) {
          return true;
        }

        if (col < 3 && current === this.state[row][col + 1]) {
          return true;
        }

        if (row < 3 && current === this.state[row + 1][col]) {
          return true;
        }
      }
    }

    return false;
  }
}

module.exports = Game;