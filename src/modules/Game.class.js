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
    this.initialState = (
      initialState || Array.from({ length: 4 }, () => Array(4).fill(0))
    ).map((row) => [...row]);
    this.state = this.copyState(this.initialState);
    this.score = 0;
    this.status = 'idle';
  }

  moveLeft() {
    this.move('left');
  }

  moveRight() {
    this.move('right');
  }

  moveUp() {
    this.move('up');
  }

  moveDown() {
    this.move('down');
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
    if (this.status !== 'idle') {
      return;
    }

    this.status = 'playing';

    if (this.state.flat().every((value) => value === 0)) {
      this.addOpeningPair();
    } else {
      this.addRandomTile();
      this.addRandomTile();
    }

    this.updateStatus();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.state = this.copyState(this.initialState);
    this.score = 0;
    this.status = 'idle';
  }

  copyState(state) {
    return state.map((row) => [...row]);
  }

  move(direction) {
    if (this.status !== 'playing') {
      return;
    }

    const previousState = this.copyState(this.state);
    const isVertical = direction === 'up' || direction === 'down';
    const shouldReverse = direction === 'right' || direction === 'down';

    for (let index = 0; index < 4; index++) {
      const line = isVertical
        ? this.state.map((row) => row[index])
        : [...this.state[index]];
      const orderedLine = shouldReverse ? line.reverse() : line;
      const { result, score } = this.mergeLine(orderedLine);
      const finalLine = shouldReverse ? result.reverse() : result;

      this.score += score;

      for (let cell = 0; cell < 4; cell++) {
        if (isVertical) {
          this.state[cell][index] = finalLine[cell];
        } else {
          this.state[index][cell] = finalLine[cell];
        }
      }
    }

    if (this.statesAreEqual(previousState, this.state)) {
      this.updateStatus();

      return;
    }

    this.addRandomTile();
    this.updateStatus();
  }

  mergeLine(line) {
    const tiles = line.filter(Boolean);
    const result = [];
    let score = 0;

    for (let index = 0; index < tiles.length; index++) {
      if (tiles[index] === tiles[index + 1]) {
        const mergedTile = tiles[index] * 2;

        result.push(mergedTile);
        score += mergedTile;
        index++;
      } else {
        result.push(tiles[index]);
      }
    }

    while (result.length < 4) {
      result.push(0);
    }

    return { result, score };
  }

  addRandomTile() {
    const emptyCells = [];

    this.state.forEach((row, rowIndex) => {
      row.forEach((value, columnIndex) => {
        if (value === 0) {
          emptyCells.push([rowIndex, columnIndex]);
        }
      });
    });

    if (emptyCells.length === 0) {
      return;
    }

    const [targetRow, targetColumn] =
      emptyCells[Math.floor(Math.random() * emptyCells.length)];

    this.state[targetRow][targetColumn] = Math.random() < 0.1 ? 4 : 2;
  }

  addOpeningPair() {
    const rowIndex = Math.floor(Math.random() * 4);
    const firstColumn = Math.floor(Math.random() * 4);
    let secondColumn = Math.floor(Math.random() * 3);

    if (secondColumn >= firstColumn) {
      secondColumn++;
    }

    const value = Math.random() < 0.1 ? 4 : 2;

    this.state[rowIndex][firstColumn] = value;
    this.state[rowIndex][secondColumn] = value;
  }

  updateStatus() {
    if (this.state.some((row) => row.some((value) => value >= 2048))) {
      this.status = 'win';

      return;
    }

    const hasEmptyCells = this.state.some((row) => row.includes(0));
    let hasMergeableTiles = false;

    for (let rowIndex = 0; rowIndex < 4; rowIndex++) {
      for (let columnIndex = 0; columnIndex < 4; columnIndex++) {
        const value = this.state[rowIndex][columnIndex];
        const hasMatchingNeighbor =
          this.state[rowIndex][columnIndex + 1] === value ||
          this.state[rowIndex + 1]?.[columnIndex] === value;

        if (value !== 0 && hasMatchingNeighbor) {
          hasMergeableTiles = true;
          break;
        }
      }

      if (hasMergeableTiles) {
        break;
      }
    }

    if (!hasEmptyCells && !hasMergeableTiles) {
      this.status = 'lose';
    }
  }

  statesAreEqual(first, second) {
    for (let rowIndex = 0; rowIndex < 4; rowIndex++) {
      for (let columnIndex = 0; columnIndex < 4; columnIndex++) {
        if (first[rowIndex][columnIndex] !== second[rowIndex][columnIndex]) {
          return false;
        }
      }
    }

    return true;
  }
}

module.exports = Game;
