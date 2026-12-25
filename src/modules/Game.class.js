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
    this.score = 0;
    this.status = 'idle';
    this.state = initialState.map((row) => [...row]);
    this.initialState = initialState.map((row) => [...row]);
  }

  /**
   * Performs a move to the left on the game board.
   * Does nothing if the game status is not `'playing'`.
   * Slides and merges each row using `slideRow()`, then checks whether the
   * resulting state differs from the current one via `isStateChanged()`.
   * If the state has changed, updates `this.state`, adds a random tile,
   * and updates the game status via `changeStatus()`.
   *
   * @returns {void}
   */
  moveLeft() {
    if (this.status !== 'playing') {
      return;
    }

    const newState = this.state.map((row) => this.slideRow(row));

    if (!this.isStateChanged(newState)) {
      return;
    }

    this.state = newState;
    this.addRandomTile();
    this.changeStatus();
  }

  /**
   * Performs a move to the right on the game board.
   * Does nothing if the game status is not `'playing'`.
   * For each row, reverses the row, slides it left using `slideRow()`, and then
   * reverses the result back to simulate a rightward slide and merge.
   * Checks whether the resulting state differs from the current one
   * via `isStateChanged()`.
   * If the state has changed, updates `this.state`, adds a random tile,
   * and updates the game status via `changeStatus()`.
   *
   * @returns {void}
   */
  moveRight() {
    if (this.status !== 'playing') {
      return;
    }

    const newState = this.state.map((row) => {
      const rowReversed = [...row].reverse();

      const reversedRow = this.slideRow(rowReversed);

      return reversedRow.reverse();
    });

    if (!this.isStateChanged(newState)) {
      return;
    }

    this.state = newState;
    this.addRandomTile();
    this.changeStatus();
  }

  /**
   * Performs a move upward on the game board.
   * Does nothing if the game status is not `'playing'`.
   * Transposes the current state, slides each row left using `slideRow()`,
   * and transposes the result back to simulate an upward slide and merge.
   * Checks whether the resulting state differs from the current one
   * via `isStateChanged()`.
   * If the state has changed, updates `this.state`, adds a random tile,
   * and updates the game status via `changeStatus()`.
   *
   * @returns {void}
   */
  moveUp() {
    if (this.status !== 'playing') {
      return;
    }

    const transposedState = this.transposeState(this.state);
    const moved = transposedState.map((row) => this.slideRow(row));
    const newState = this.transposeState(moved);

    if (!this.isStateChanged(newState)) {
      return;
    }

    this.state = newState;
    this.addRandomTile();
    this.changeStatus();
  }

  /**
   * Performs a move downward on the game board.
   * Does nothing if the game status is not `'playing'`.
   * Transposes the current state, then for each row reverses it, slides it left
   * using `slideRow()`, and reverses the result back to simulate a downward
   * slide and merge. After that, transposes the result back.
   * Checks whether the resulting state differs from the current one via
   * `isStateChanged()`. If the state has changed, updates `this.state`,
   * adds a random tile, and updates the game status via `changeStatus()`.
   *
   * @returns {void}
   */
  moveDown() {
    if (this.status !== 'playing') {
      return;
    }

    const transposedState = this.transposeState(this.state);
    const moved = transposedState.map((row) => {
      const rowReversed = [...row].reverse();

      const slidRow = this.slideRow(rowReversed);

      return slidRow.reverse();
    });

    const newState = this.transposeState(moved);

    if (!this.isStateChanged(newState)) {
      return;
    }

    this.state = newState;
    this.addRandomTile();
    this.changeStatus();
  }

  /**
   *Returns the current game score.
   *
   * @returns {number}
   */
  getScore() {
    return this.score;
  }

  /**
   * Returns the current game state.
   *
   * @returns {number[][]}
   */
  getState() {
    return this.state;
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
    this.addRandomTile();
    this.addRandomTile();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.score = 0;
    this.status = 'idle';
    this.state = this.initialState.map((row) => [...row]);
  }

  // Add your own methods here
  /**
   * Finds all empty cells on a 4x4 playing field.
   *
   * Walks through the entire state matrix and collects cell coordinates,
   * whose value is `0` (empty cell).
   *
   * @returns {Array<[number, number]>} An array of empty cell coordinates.
   * Each coordinate is represented by a pair `[row, column]`, where:
   * - `row` — row index (0–3),
   * - `column` — column index (0–3).
   * If there are no empty cells, an empty array `[]` is returned.
   *
   * @example
   * // Field with one empty cell in the lower right corner
   * // state = [[2, 4, 8, 16], [4, 8, 16, 32],
   *             [8, 16, 32, 64], [16, 32, 64, 0]]
   * const empty = this.getEmptyCells();
   * // empty => [[3, 3]]
   */
  getEmptyCells() {
    const emptyCells = [];

    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 4; column++) {
        if (this.state[row][column] === 0) {
          emptyCells.push([row, column]);
        }
      }
    }

    return emptyCells;
  }

  /**
   * Adds a random tile to a randomly selected empty cell on the board.
   * The tile value is 2 with a 90% probability and 4 with a 10% probability.
   * If there are no empty cells, the method does nothing.
   *
   * @returns {void}
   */
  addRandomTile() {
    const emptyCells = this.getEmptyCells();

    if (emptyCells.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const [randomRow, randomColumn] = emptyCells[randomIndex];

    if (Math.random() >= 0.1) {
      this.state[randomRow][randomColumn] = 2;
    } else {
      this.state[randomRow][randomColumn] = 4;
    }
  }

  /**
   * Transposes a 4x4 game state matrix.
   * The value at `state[row][column]` becomes
   * the value at `transposedState[column][row]`.
   * The original state is not mutated.
   *
   * @param {Array<Array<number>>} state - A 4x4 matrix.
   * @returns {Array<Array<number>>} A new 4x4 matrix with rows and columns.
   */
  transposeState(state) {
    const transposedState = [];

    for (let column = 0; column < 4; column++) {
      const newRow = [];

      for (let row = 0; row < 4; row++) {
        newRow.push(state[row][column]);
      }

      transposedState.push(newRow);
    }

    return transposedState;
  }

  /**
   * Slides all tiles in a row to the left and merges adjacent
   * tiles of equal value.
   * Zeros are treated as empty cells and are removed before merging.
   * When two adjacent tiles merge, their combined value is
   * added to `this.score`.
   * The resulting row is padded with zeros on the right to maintain
   * a length of 4.
   *
   * @param {number[]} row
   * @returns {number[]}
   * @throws {Error}
   */
  slideRow(row) {
    const tiles = row.filter((cell) => cell !== 0);
    const merged = [];

    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i] === tiles[i + 1]) {
        merged.push(tiles[i] + tiles[i + 1]);
        this.score += tiles[i] + tiles[i + 1];
        i++;
      } else {
        merged.push(tiles[i]);
      }
    }

    while (merged.length < 4) {
      merged.push(0);
    }

    return merged;
  }

  /**
   * Checks whether the provided state differs from the current game state.
   * Compares the two states cell by cell and returns `true` if at least one
   * cell value in `newState` is different from the corresponding cell
   * in `this.state`.
   * Assumes both states have the same dimensions (e.g., 4x4).
   *
   * @param {Array<Array<number>>} newState - The new state matrix to compare
   * against `this.state`.
   * @returns {boolean} `true` if any cell differs between `newState` and
   * `this.state`; otherwise `false`.
   */
  isStateChanged(newState) {
    return newState.some((row, indexRow) => {
      const oldRow = this.state[indexRow];

      return row.some((cel, indexColumn) => cel !== oldRow[indexColumn]);
    });
  }

  /**
   * Checks the ability to sum adjacent cells.
   * @returns {void}
   */
  canBeSummedUp() {
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        if (this.state[row][col] === this.state[row][col + 1]) {
          return true;
        }
      }
    }

    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 3; row++) {
        if (this.state[row][col] === this.state[row + 1][col]) {
          return true;
        }
      }
    }

    return false;
  }

  /**
   * Changes the game status.
   * @returns {void}
   */
  changeStatus() {
    const allCells = this.state.flat();
    const gameIsWon = allCells.includes(2048);

    if (gameIsWon) {
      this.status = 'win';

      return;
    }

    if (!allCells.includes(0) && !this.canBeSummedUp()) {
      this.status = 'lose';
    }
  }
}

module.exports = Game;
