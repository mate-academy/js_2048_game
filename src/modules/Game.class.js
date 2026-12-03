'use strict';

/**
 * This class represents the game.
 * Now it has a basic structure, that is needed for testing.
 * Feel free to add more props and methods if needed.
 */
class Game {
  #defaultState = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];

  #firstState = [];

  #state = [];

  #isStateCustom = false;

  #score = 0;

  #status = 'idle';

  constructor(initialState) {
    if (initialState) {
      this.#state = initialState.map((x) => [...x]);
      this.#defaultState = initialState.map((x) => [...x]);
      this.#isStateCustom = true;
    } else {
      this.#state = this.#defaultState.map((x) => [...x]);
    }

    // console.log(initialState);
  }

  moveLeft() {
    if (this.#status === 'playing') {
      const noZerosArray = this.removeZeros(this.#state);
      const result = this.combineNumbres(noZerosArray);

      this.#score += result.additionalScore;

      this.addZeros(result.state, noZerosArray);

      this.changeState(result.state);
    }
  }

  moveRight() {
    if (this.#status === 'playing') {
      const temporaryState = this.reverseRows(this.#state);

      const noZerosArray = this.removeZeros(temporaryState);
      const result = this.combineNumbres(noZerosArray);

      this.#score += result.additionalScore;

      this.addZeros(result.state, noZerosArray);

      const newState = this.reverseRows(result.state);

      this.changeState(newState);
    }
  }

  moveUp() {
    if (this.#status === 'playing') {
      const temporaryState = this.transposition(this.#state);

      const noZerosArray = this.removeZeros(temporaryState);
      const result = this.combineNumbres(noZerosArray);

      this.#score += result.additionalScore;

      this.addZeros(result.state, noZerosArray);

      const newState = this.transposition(result.state);

      this.changeState(newState);
    }
  }

  moveDown() {
    if (this.#status === 'playing') {
      let temporaryState = this.transposition(this.#state);

      temporaryState = this.reverseRows(temporaryState);

      const noZerosArray = this.removeZeros(temporaryState);
      const result = this.combineNumbres(noZerosArray);

      this.#score += result.additionalScore;

      this.addZeros(result.state, noZerosArray);

      let newState = this.reverseRows(result.state);

      newState = this.transposition(newState);

      this.changeState(newState);
    }
  }

  getScore() {
    return this.#score;
  }

  getState() {
    return this.#state.map((x) => [...x]);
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

  getFirstState() {
    return this.#firstState.map((x) => [...x]);
  }

  start() {
    if (this.#status === 'idle') {
      this.#status = 'playing';

      if (!this.#isStateCustom) {
        this.addNewNumber(this.#state);
        this.addNewNumber(this.#state);
      }
      this.#firstState = this.#state.map((x) => [...x]);
    }
  }

  restart() {
    this.#state = this.#defaultState.map((x) => [...x]);
    this.#status = 'idle';
    this.#score = 0;
  }

  // Inside methods

  randomNum(minCeiled, maxFloored) {
    return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
  }

  addNewNumber(mainState) {
    let amount = 2;

    const emptyCells = [];

    if (this.randomNum(1, 100) <= 10) {
      amount = 4;
    }

    for (let i = 0; i <= mainState.length - 1; i++) {
      for (let y = 0; y <= mainState[i].length - 1; y++) {
        if (mainState[i][y] === 0) {
          emptyCells.push([i, y]);
        }
      }
    }

    if (emptyCells.length > 0) {
      const rNum = this.randomNum(0, emptyCells.length - 1);
      const positionOne = emptyCells[rNum][0];
      const positionTwo = emptyCells[rNum][1];

      mainState[positionOne][positionTwo] = amount;
    }

    this.checkWinCondition(this.#state);

    if (emptyCells.length <= 1 && this.#status !== 'win') {
      this.checkLoseCondition(this.#state);
    }
  }

  removeZeros(mainState) {
    const result = [];

    for (let i = 0; i < mainState.length; i++) {
      result.push(mainState[i].filter((x) => x > 0));
    }

    return result;
  }

  combineNumbres(noZerosArray) {
    const state = [];
    let additionalScore = 0;

    for (let i = 0; i < noZerosArray.length; i++) {
      state[i] = [];

      for (let x = 0; x < noZerosArray[i].length; x++) {
        if (noZerosArray[i][x] === noZerosArray[i][x + 1]) {
          state[i].push(noZerosArray[i][x] * 2);
          additionalScore += noZerosArray[i][x] * 2; // update score
          x++;
        } else {
          state[i].push(noZerosArray[i][x]);
        }
      }
    }

    return { state, additionalScore };
  }

  addZeros(result, noZerosArray) {
    for (let i = 0; i < noZerosArray.length; i++) {
      for (let y = 0; result[i].length < this.#state[i].length; y++) {
        result[i].push(0);
      }
    }
  }

  changeState(result) {
    const isArraysSame = this.#state.every((x, indexOne) => {
      return x.every((y, indexTwo) => {
        return y === result[indexOne][indexTwo];
      });
    });

    if (!isArraysSame) {
      // update state if array was changed
      this.#state = result.map((x) => [...x]);
      // attach new random numbers except zeros
      this.addNewNumber(this.#state);
    }
  }

  transposition(state) {
    const temporaryState = [];

    for (let i = 0; i < state.length; i++) {
      for (let x = 0; x < state[i].length; x++) {
        if (temporaryState.length < x + 1) {
          temporaryState.push([]);
        }

        temporaryState[x].push(state[i][x]);
      }
    }

    return temporaryState;
  }

  reverseRows(state) {
    const newState = state.map((x) => [...x]);

    for (let i = 0; i < newState.length; i++) {
      newState[i].reverse();
    }

    return newState;
  }

  checkWinCondition(mainState) {
    for (let i = 0; i <= mainState.length - 1; i++) {
      for (let y = 0; y <= mainState[i].length - 1; y++) {
        if (mainState[i][y] === 2048) {
          this.#status = 'win';

          return;
        }
      }
    }
  }

  checkLoseCondition(mainState) {
    for (let i = 0; i <= mainState.length - 1; i++) {
      for (let y = 0; y <= mainState[i].length - 1; y++) {
        if (
          mainState[i][y] === mainState[i - 1]?.[y] ||
          mainState[i][y] === mainState[i + 1]?.[y] ||
          mainState[i][y] === mainState[i][y + 1] ||
          mainState[i][y] === mainState[i][y - 1]
        ) {
          return;
        }
      }
    }
    this.#status = 'lose';
  }
}

module.exports = Game;
