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
    this.initialMatrix = structuredClone(initialState);
    this.currentState = structuredClone(this.initialMatrix);
    this.gameFieldSize = this.currentState[0].length;

    this.status = 'idle';
    this.score = 0;
  }

  moveLeft(mutation = true) {
    if (this.getStatus() === 'win' || this.getStatus() === 'lose' || this.getStatus() === 'idle') {
      return;
    }

    const nonMutatedState = [];
    let scorePerMove = 0;

    this.currentState.forEach((row) => {
      let canBeMerged = true;

      if (!row.every((num) => num === 0)) {
        const onlyNumbersArr = row.filter((num) => num !== 0);

        // Merging if posible
        for (let i = 0; i < onlyNumbersArr.length - 1; i++) {
          const first = i;
          const next = i + 1;

          if (onlyNumbersArr[first] === onlyNumbersArr[next] && canBeMerged) {
            onlyNumbersArr[first] *= 2;
            onlyNumbersArr[next] = 0;
            scorePerMove += onlyNumbersArr[first];

            canBeMerged = false;
          } else if (onlyNumbersArr[first] === 0) {
            onlyNumbersArr[first] = onlyNumbersArr[next];
            onlyNumbersArr[next] = 0;
          }
        }

        while (onlyNumbersArr.length !== this.gameFieldSize) {
          onlyNumbersArr.push(0);
        }

        // Мутирующая часть логики
        if (mutation) {
          for (let i = 0; i < row.length; i++) {
            row[i] = onlyNumbersArr[i];
          }
        } else {
          nonMutatedState.push(onlyNumbersArr);
        }
      }
    });

    if (mutation) {
      this.score += scorePerMove;
      this.getRandomSpawn();

      return this.currentState;
    } else {
      return nonMutatedState;
    }
  }

  moveRight(mutation = true) {
    if (this.getStatus() === 'win' || this.getStatus() === 'lose' || this.getStatus() === 'idle') {
      return;
    }

    const nonMutatedState = [];
    let scorePerMove = 0;

    this.currentState.forEach((row) => {
      let canBeMerged = true;

      if (!row.every((num) => num === 0)) {
        const onlyNumbersArr = row.filter((num) => num !== 0);

        // Merging if posible
        for (let i = onlyNumbersArr.length - 1; i > 0; i--) {
          const first = i;
          const next = i - 1;

          if (onlyNumbersArr[first] === onlyNumbersArr[next] && canBeMerged) {
            onlyNumbersArr[first] *= 2;
            onlyNumbersArr[next] = 0;
            scorePerMove += onlyNumbersArr[first];

            canBeMerged = false;
          } else if (onlyNumbersArr[first] === 0) {
            onlyNumbersArr[first] = onlyNumbersArr[next];
            onlyNumbersArr[next] = 0;
          }
        }

        while (onlyNumbersArr.length !== this.gameFieldSize) {
          onlyNumbersArr.unshift(0);
        }

        // Мутирующая часть логики
        if (mutation) {
          for (let i = 0; i < row.length; i++) {
            row[i] = onlyNumbersArr[i];
          }
        } else {
          nonMutatedState.push(onlyNumbersArr);
        }
      }
    });

    if (mutation) {
      this.score += scorePerMove;
      this.getRandomSpawn();

      return this.currentState;
    } else {
      return nonMutatedState;
    }
  }

  moveUp(mutation = true) {
    if (this.getStatus() === 'win' || this.getStatus() === 'lose' || this.getStatus() === 'idle') {
      return;
    }

    const nonMutatedState = [];
    let scorePerMove = 0;

    for (let i = 0; i < this.currentState.length; i++) {
      const col = [];
      let canBeMerged = true;

      for (let y = 0; y < this.currentState.length; y++) {
        col.push(this.currentState[y][i]);
      }

      const onlyNumbersArr = col.filter((num) => num !== 0);

      // Merging if posible
      for (let j = 0; j < onlyNumbersArr.length - 1; j++) {
        const first = j;
        const next = j + 1;

        if (onlyNumbersArr[first] === onlyNumbersArr[next] && canBeMerged) {
          onlyNumbersArr[first] *= 2;
          onlyNumbersArr[next] = 0;
          scorePerMove += onlyNumbersArr[first];

          canBeMerged = false;
        } else if (onlyNumbersArr[first] === 0) {
          onlyNumbersArr[first] = onlyNumbersArr[next];
          onlyNumbersArr[next] = 0;
        }
      }

      while (onlyNumbersArr.length !== this.gameFieldSize) {
        onlyNumbersArr.push(0);
      }

      // Мутирующая часть логики
      if (mutation) {
        for (let q = 0; q < this.currentState.length; q++) {
          this.currentState[q][i] = onlyNumbersArr[q];
        }
      } else {
        while (nonMutatedState.length !== this.gameFieldSize) {
          nonMutatedState.push([]);
        }

        for (let q = 0; q < this.currentState.length; q++) {
          nonMutatedState[q][i] = onlyNumbersArr[q];
        }
      }
    }

    if (mutation) {
      this.score += scorePerMove;
      this.getRandomSpawn();

      return this.currentState;
    } else {
      return nonMutatedState;
    }
  }

  moveDown(mutation = true) {
    if (this.getStatus() === 'win' || this.getStatus() === 'lose' || this.getStatus() === 'idle') {
      return;
    }

    const nonMutatedState = [];
    let scorePerMove = 0;

    for (let i = 0; i < this.currentState.length; i++) {
      const col = [];
      let canBeMerged = true;

      for (let y = 0; y < this.currentState.length; y++) {
        col.push(this.currentState[y][i]);
      }

      const onlyNumbersArr = col.filter((num) => num !== 0);

      // Merging if posible
      for (let j = onlyNumbersArr.length - 1; j > 0; j--) {
        const first = j;
        const next = j - 1;

        if (onlyNumbersArr[first] === onlyNumbersArr[next] && canBeMerged) {
          onlyNumbersArr[first] *= 2;
          onlyNumbersArr[next] = 0;
          scorePerMove += onlyNumbersArr[first];

          canBeMerged = false;
        } else if (onlyNumbersArr[first] === 0) {
          onlyNumbersArr[first] = onlyNumbersArr[next];
          onlyNumbersArr[next] = 0;
        }
      }

      while (onlyNumbersArr.length !== this.gameFieldSize) {
        onlyNumbersArr.unshift(0);
      }

      // Мутирующая часть логики
      if (mutation) {
        for (let q = 0; q < this.currentState.length; q++) {
          this.currentState[q][i] = onlyNumbersArr[q];
        }
      } else {
        while (nonMutatedState.length !== this.gameFieldSize) {
          nonMutatedState.push([]);
        }

        for (let q = 0; q < this.currentState.length; q++) {
          nonMutatedState[q][i] = onlyNumbersArr[q];
        }
      }
    }

    if (mutation) {
      this.score += scorePerMove;
      this.getRandomSpawn();

      return this.currentState;
    } else {
      return nonMutatedState;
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
    return structuredClone(this.currentState);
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
    this.getRandomSpawn();
    this.getRandomSpawn();
  }

  /**
   * Resets the game.
   */
  restart() {
    this.currentState = structuredClone(this.initialMatrix);
    this.status = 'idle';
    this.score = 0;
  }

  // Spawns 2 or 4 at random empty cell
  getRandomSpawn() {
    const data = [];

    // Filling data with information of zero numbers positions in current matrix
    this.currentState.forEach((row, rowIndex) => {
      row.forEach((cell, cellIndex) => {
        if (cell === 0) {
          data.push([rowIndex, cellIndex]);
        } else if (cell === 2048) {
          this.status = 'win';
        }
      });
    });

    if (this.getStatus() === 'win' || this.getStatus() === 'lose') {
      return;
    }

    // Checks for posibility of any move if not than player looses
    if (data.length === 0) {
      this.isThereAnyPosibleMove();

      return;
    }

    // Chosing one of the empty cells
    const max = data.length;
    const randomZeroElement = Math.floor(Math.random() * max);

    // Takes coords in matrix for chosen one
    const randomedRowIndex = data[randomZeroElement][0];
    const randomedCellIndex = data[randomZeroElement][1];

    // Adds new cell to matrix - 2 or 4 value
    const randomValue = Math.floor(Math.random() * 9);

    if (randomValue === 0) {
      this.currentState[randomedRowIndex][randomedCellIndex] = 4;
    } else {
      this.currentState[randomedRowIndex][randomedCellIndex] = 2;
    }

    this.isThereAnyPosibleMove();
  }

  isThereAnyPosibleMove() {
    const currentState = this.getState();
    const checkResults = [];
    const moveResults = [
      this.moveLeft(false),
      this.moveRight(false),
      this.moveUp(false),
      this.moveDown(false),
    ];

    // Checks every move results for differences with current matrix
    for (let i = 0; i < moveResults.length; i++) {
      moveResults[i].forEach((row, yCoord) => {
        row.forEach((cellValue, xCoord) => {
          if (cellValue !== currentState[yCoord][xCoord]) {
            checkResults.push('diff');
          }
        });
      });
    }

    // If there is no posible moves, changes game status to 'lose'
    if (!checkResults.includes('diff')) {
      this.status = 'lose';
    }
  }
}

module.exports = Game;
