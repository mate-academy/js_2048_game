/* eslint-disable function-paren-newline */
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
    this.status = 'idle';
    this.score = 0;
    this.nextId = 0;
    this.initialState = initialState;
    this.deleteTile = [];

    this.state = this.createFromInitialState();
  }

  movingMethod(row) {
    let newArr = row.filter((el) => el !== null);

    newArr = newArr.map((element, index) => {
      if (newArr[index + 1] === undefined) {
        return element;
      }

      if (element.value === newArr[index + 1].value) {
        element.value *= 2;
        this.score += element.value;

        this.deleteTile = [
          ...this.deleteTile,
          [...newArr.splice(index + 1, 1), element],
        ];

        return element;
      }

      return element;
    });

    return Array(4)
      .fill(null)
      .map((_, index) => newArr[index] ?? null);
  }

  rowsInColumns(arrayOfArrays) {
    const newArr = Array.from({ length: arrayOfArrays.length }, () => []);

    arrayOfArrays.forEach((element, index) => {
      element.forEach((el, ind) => {
        newArr[ind][index] = el;
      });
    });

    return newArr;
  }

  findEmptyTileAndCreate() {
    const arraysOfEmpty = [];

    this.state.forEach((element, index) =>
      element.forEach((el, ind) => {
        if (el === null) {
          arraysOfEmpty.push({ row: index, column: ind });
        }
      }),
    );

    if (arraysOfEmpty.length !== 0) {
      const coordsTile =
        arraysOfEmpty[Math.floor(Math.random() * arraysOfEmpty.length)];
      const value = Math.random() < 0.1 ? 4 : 2;

      this.state[coordsTile.row][coordsTile.column] = this.createTile(
        value,
        coordsTile.row,
        coordsTile.column,
      );
    }
  }

  loseOrWinCheckMethod() {
    const currentValues = this.getState();

    if (
      currentValues.some((element) =>
        element.some((el) => {
          if (el === 2048) {
            return true;
          }
        }),
      )
    ) {
      this.status = 'win';
    } else {
      const currentValuesColumns = this.rowsInColumns(currentValues);

      let haveSomeMove = false;

      currentValues.forEach((element, index) =>
        element.forEach((el, ind) => {
          if (el === currentValues[index][ind + 1] || el === 0) {
            haveSomeMove = true;
          }
        }),
      );

      currentValuesColumns.forEach((element, index) =>
        element.forEach((el, ind) => {
          if (el === currentValuesColumns[index][ind + 1] || el === 0) {
            haveSomeMove = true;
          }
        }),
      );

      if (!haveSomeMove) {
        this.status = 'lose';
      }
    }
  }

  createRandomTile(copyOfId) {
    this.state.forEach((element, index) =>
      element.forEach((el, ind) => {
        if (el !== null) {
          el.col = ind;
          el.row = index;
        }
      }),
    );

    this.currentStateSame = true;

    copyOfId.forEach((element, index) =>
      element.forEach((el, ind) => {
        if ((this.state[index][ind]?.id ?? null) !== el) {
          this.currentStateSame = false;
        }
      }),
    );

    if (!this.currentStateSame) {
      this.findEmptyTileAndCreate();
    }

    this.loseOrWinCheckMethod();
  }

  moveLeft() {
    if (this.status === 'playing') {
      this.deleteTile = [];

      const copyOfId = this.state.map((element) =>
        element.map((el) => el?.id ?? null),
      );

      this.state = this.state.map((element) => this.movingMethod(element));

      this.createRandomTile(copyOfId);
    }
  }
  moveRight() {
    if (this.status === 'playing') {
      this.deleteTile = [];

      const copyOfId = this.state.map((element) =>
        element.map((el) => el?.id ?? null),
      );

      this.state = this.state.map((element) =>
        this.movingMethod([...element].reverse()).reverse(),
      );

      this.createRandomTile(copyOfId);
    }
  }
  moveUp() {
    if (this.status === 'playing') {
      this.deleteTile = [];

      const copyOfId = this.state.map((element) =>
        element.map((el) => el?.id ?? null),
      );

      const newState = this.rowsInColumns(this.state);

      this.state = this.rowsInColumns(
        newState.map((element) => this.movingMethod(element)),
      );

      this.createRandomTile(copyOfId);
    }
  }
  moveDown() {
    if (this.status === 'playing') {
      this.deleteTile = [];

      const copyOfId = this.state.map((element) =>
        element.map((el) => el?.id ?? null),
      );

      const newState = this.rowsInColumns(this.state);

      this.state = this.rowsInColumns(
        newState.map((element) =>
          this.movingMethod([...element].reverse()).reverse(),
        ),
      );

      this.createRandomTile(copyOfId);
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
    return this.state.map((element) =>
      element.map((el) => {
        if (el === null) {
          return 0;
        } else {
          return el.value;
        }
      }),
    );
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
    if (this.status === 'idle') {
      this.status = 'playing';

      for (let i = 0; i < 2; i++) {
        this.findEmptyTileAndCreate();
      }
    }
  }

  /**
   * Resets the game.
   */
  restart() {
    this.status = 'idle';
    this.deleteTile = [];
    this.nextId = 0;
    this.score = 0;
    this.currentStateSame = true;

    this.state = this.createFromInitialState();
  }

  createTile(value, row, col) {
    this.nextId++;

    return {
      value: value,
      row: row,
      col: col,
      id: this.nextId,
    };
  }

  createFromInitialState() {
    return this.initialState.map((elementRow, index) =>
      elementRow.map((elCell, ind) => {
        if (elCell === 0) {
          return null;
        } else {
          return this.createTile(elCell, index, ind);
        }
      }),
    );
  }

  getTiles() {
    const newArray = [];

    this.state.forEach((element) =>
      element.forEach((el) => {
        if (el !== null) {
          newArray.push(el);
        }
      }),
    );

    return newArray;
  }
}

module.exports = Game;
