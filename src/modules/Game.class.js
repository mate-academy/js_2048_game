'use strict';

/**
 * This class represents the game.
 * Now it has a basic structure, that is needed for testing.
 * Feel free to add more props and methods if needed.
 */
class Game {
  static STATUS = Object.freeze({
    IDLE: 'idle',
    PLAYING: 'playing',
    WIN: 'win',
    LOSE: 'lose',
  });

  static #NEW_TILES_OPTIONS = Object.freeze(
    [
      { value: 2, chance: 0.9 },
      { value: 4, chance: 0.1 },
    ].map((tile) => Object.freeze(tile)),
  );

  static #EMPTY_TILE = 0;
  static #GAME_FIELD_SIZE = 4;

  static #DEFAULT_GAME_FIELD = Array.from(
    { length: Game.#GAME_FIELD_SIZE },
    () => Array(Game.#GAME_FIELD_SIZE).fill(Game.#EMPTY_TILE),
  );

  static #WIN_TILE = 2048;

  static #isArrayOfLength(arr, arrLength) {
    return Array.isArray(arr) && arr.length === arrLength;
  }

  static #isPowerOf2(num) {
    return Number.isInteger(Math.log2(num));
  }

  static #isValidState(board) {
    const isValid = (num) =>
      Number.isInteger(num) &&
      (num === Game.#EMPTY_TILE || (num >= 2 && Game.#isPowerOf2(num)));

    if (!Game.#isArrayOfLength(board, Game.#GAME_FIELD_SIZE)) {
      return false;
    }

    for (let i = 0; i < board.length; i++) {
      if (!Game.#isArrayOfLength(board[i], Game.#GAME_FIELD_SIZE)) {
        return false;
      }

      for (let j = 0; j < board[i].length; j++) {
        if (!isValid(board[i][j])) {
          return false;
        }
      }
    }

    return true;
  }

  static #transposeGameField(board) {
    const transposedBoard = [];

    for (let i = 0; i < board.length; i++) {
      const transposedRow = [];

      for (let j = 0; j < board.length; j++) {
        transposedRow.push(board[j][i]);
      }

      transposedBoard.push(transposedRow);
    }

    return transposedBoard;
  }

  static #areEqualGameFields(board1, board2) {
    const areEqualArrays = (arr1, arr2) =>
      arr1.length === arr2.length && arr1.every((item, i) => item === arr2[i]);

    return (
      board1.length === board2.length &&
      board1.every((row, i) => areEqualArrays(row, board2[i]))
    );
  }

  /**
   * Slides all tiles of one row to the left and merges equal neighbors.
   * A merged tile can't be merged again in the same call.
   *
   * @param {number[]} row
   * One row of the game field, for example [2, 2, 0, 0].
   * @returns {[number[], number]}
   * A pair: the new row (same length as the original),
   * and the sum of all tiles created by merges (the score gain).
   */

  static #slideRow(row) {
    const nonEmptyTiles = row.filter((cell) => cell !== Game.#EMPTY_TILE);
    const mergedTiles = [];
    let mergedSum = 0;

    for (let j = 0; j < nonEmptyTiles.length; j++) {
      const currentTile = nonEmptyTiles[j];
      const nextTile = nonEmptyTiles[j + 1];

      if (currentTile === nextTile) {
        mergedTiles.push(currentTile + nextTile);
        mergedSum += currentTile + nextTile;
        j++;
      } else {
        mergedTiles.push(currentTile);
      }
    }

    while (mergedTiles.length < row.length) {
      mergedTiles.push(Game.#EMPTY_TILE);
    }

    return [mergedTiles, mergedSum];
  }

  static #slideRows(gameField) {
    const slidGameField = [];
    let scoreSum = 0;

    for (let i = 0; i < gameField.length; i++) {
      const [slidTiles, mergedSum] = Game.#slideRow(gameField[i]);

      slidGameField.push(slidTiles);
      scoreSum += mergedSum;
    }

    return [slidGameField, scoreSum];
  }

  #initialState;
  #currentGameField;

  #score = 0;
  #status;

  #hasMoved = false;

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

  constructor(initialState = Game.#DEFAULT_GAME_FIELD) {
    if (!Game.#isValidState(initialState)) {
      throw new Error('Wrong initial state: tile can be 0 or power of 2');
    }
    this.#initialState = structuredClone(initialState);
    this.#currentGameField = structuredClone(this.#initialState);
    this.#status = Game.STATUS.IDLE;
  }

  /**
   * @returns {number}
   */
  getScore() {
    return this.#score;
  }

  /**
   * @returns {number[][]}
   */
  getState() {
    return structuredClone(this.#currentGameField);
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
    return this.#status;
  }

  hasMoved() {
    return this.#hasMoved;
  }

  /**
   * Starts the game.
   */
  start() {
    if (this.#status !== Game.STATUS.IDLE) {
      return;
    }

    this.#addRandomTile();
    this.#addRandomTile();

    this.#status = Game.STATUS.PLAYING;
  }

  /**
   * Resets the game.
   */
  restart() {
    this.#currentGameField = structuredClone(this.#initialState);
    this.#status = Game.STATUS.IDLE;
    this.#score = 0;
    this.#hasMoved = false;
  }

  moveLeft() {
    const [slidLeftGameField, scoreSum] = Game.#slideRows(
      this.#currentGameField,
    );

    this.#applyMove(slidLeftGameField, scoreSum);
  }

  moveRight() {
    const reverseRow = (row) => [...row].reverse();
    const reversedGameField = this.#currentGameField.map(reverseRow);

    const [slidGameField, scoreSum] = Game.#slideRows(reversedGameField);
    const slidRightGameField = slidGameField.map((row) => row.reverse());

    this.#applyMove(slidRightGameField, scoreSum);
  }

  moveUp() {
    const transposedGameField = Game.#transposeGameField(
      this.#currentGameField,
    );

    const [slidGameField, scoreSum] = Game.#slideRows(transposedGameField);
    const slidUpGameField = Game.#transposeGameField(slidGameField);

    this.#applyMove(slidUpGameField, scoreSum);
  }

  moveDown() {
    const reverseRow = (row) => [...row].reverse();
    const transposedGameField = Game.#transposeGameField(
      this.#currentGameField,
    );
    const reversedTransposedGameField = transposedGameField.map(reverseRow);

    const [slidGameField, scoreSum] = Game.#slideRows(
      reversedTransposedGameField,
    );
    const slidDownTransposedGameField = slidGameField.map(reverseRow);

    const slidDownGameField = Game.#transposeGameField(
      slidDownTransposedGameField,
    );

    this.#applyMove(slidDownGameField, scoreSum);
  }

  #getEmptyPositions() {
    const emptyPositions = [];

    for (let row = 0; row < this.#currentGameField.length; row++) {
      for (
        let column = 0;
        column < this.#currentGameField[row].length;
        column++
      ) {
        if (this.#currentGameField[row][column] === Game.#EMPTY_TILE) {
          emptyPositions.push([row, column]);
        }
      }
    }

    return emptyPositions;
  }

  #getRandomEmptyPosition() {
    const emptyPositions = this.#getEmptyPositions();

    if (emptyPositions.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * emptyPositions.length);

    return emptyPositions[randomIndex];
  }

  #getRandomTileValue() {
    const roll = Math.random();

    let chancePoint = 0;

    for (let i = 0; i < Game.#NEW_TILES_OPTIONS.length; i++) {
      const currentChance = Game.#NEW_TILES_OPTIONS[i].chance;
      const currentValue = Game.#NEW_TILES_OPTIONS[i].value;

      let currentChancePoint;

      if (i === Game.#NEW_TILES_OPTIONS.length - 1) {
        currentChancePoint = 1;
      } else {
        currentChancePoint = chancePoint + currentChance;
      }

      if (roll < currentChancePoint) {
        return currentValue;
      }

      chancePoint = currentChancePoint;
    }
  }

  #addRandomTile() {
    const emptyPosition = this.#getRandomEmptyPosition();

    if (emptyPosition) {
      const [row, column] = emptyPosition;

      const randomTile = this.#getRandomTileValue();

      this.#currentGameField[row][column] = randomTile;
    }
  }

  #hasWinTile() {
    return this.#currentGameField.flat().includes(Game.#WIN_TILE);
  }

  #hasAvailableMoves() {
    const hasEmptyCells = this.#currentGameField
      .flat()
      .includes(Game.#EMPTY_TILE);

    if (!hasEmptyCells) {
      const slidGameField = this.#currentGameField.map(
        (row) => Game.#slideRow(row)[0],
      );
      const canMoveHorizontally = !Game.#areEqualGameFields(
        this.#currentGameField,
        slidGameField,
      );

      const transposedGameField = Game.#transposeGameField(
        this.#currentGameField,
      );
      const transposedslidGameField = transposedGameField.map(
        (row) => Game.#slideRow(row)[0],
      );
      const canMoveVertically = !Game.#areEqualGameFields(
        transposedGameField,
        transposedslidGameField,
      );

      if (!canMoveHorizontally && !canMoveVertically) {
        return false;
      }
    }

    return true;
  }

  #applyMove(newGameField, scoreGain) {
    if (this.#status !== Game.STATUS.PLAYING) {
      return;
    }

    if (Game.#areEqualGameFields(this.#currentGameField, newGameField)) {
      return;
    }

    this.#currentGameField = newGameField;
    this.#score += scoreGain;
    this.#hasMoved = true;

    if (this.#hasWinTile()) {
      this.#status = Game.STATUS.WIN;

      return;
    }

    this.#addRandomTile();

    if (!this.#hasAvailableMoves()) {
      this.#status = Game.STATUS.LOSE;
    }
  }
}

module.exports = Game;
