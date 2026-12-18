'use strict';

const TAMANHO = 4;
const criarLinhaVazia = () => Array(TAMANHO).fill(0);
const ESTADO_VAZIO = Array.from({ length: TAMANHO }, criarLinhaVazia);

class Game {
  constructor(estadoInicial = ESTADO_VAZIO) {
    this.estadoInicial = this.copiarTabuleiro(estadoInicial);
    this.tabuleiro = this.copiarTabuleiro(estadoInicial);
    this.pontuacao = 0;
    this.situacao = 'idle';
  }

  moveLeft() {
    this.mover(false, false);
  }

  moveRight() {
    this.mover(false, true);
  }

  moveUp() {
    this.mover(true, false);
  }

  moveDown() {
    this.mover(true, true);
  }

  getScore() {
    return this.pontuacao;
  }

  getState() {
    return this.copiarTabuleiro(this.tabuleiro);
  }

  getStatus() {
    return this.situacao;
  }

  start() {
    if (this.situacao !== 'idle') {
      return;
    }

    this.situacao = 'playing';
    this.adicionarPeca();
    this.adicionarPeca();
    this.atualizarSituacao();
  }

  restart() {
    this.tabuleiro = this.copiarTabuleiro(this.estadoInicial);
    this.pontuacao = 0;
    this.situacao = 'idle';
  }

  mover(transpor, inverter) {
    if (this.situacao !== 'playing') {
      return;
    }

    const anterior = this.copiarTabuleiro(this.tabuleiro);
    const linhas = transpor
      ? this.transpor(this.tabuleiro)
      : this.copiarTabuleiro(this.tabuleiro);

    const novasLinhas = linhas.map((linha) => {
      const linhaPreparada = inverter ? [...linha].reverse() : linha;
      const linhaMovida = this.juntarLinha(linhaPreparada);

      return inverter ? linhaMovida.reverse() : linhaMovida;
    });

    this.tabuleiro = transpor ? this.transpor(novasLinhas) : novasLinhas;

    if (this.saoIguais(anterior, this.tabuleiro)) {
      return;
    }

    this.adicionarPeca();
    this.atualizarSituacao();
  }

  juntarLinha(linha) {
    const valores = linha.filter(Boolean);
    const resultado = [];

    for (let indice = 0; indice < valores.length; indice++) {
      if (valores[indice] === valores[indice + 1]) {
        const valorJuntado = valores[indice] * 2;

        resultado.push(valorJuntado);
        this.pontuacao += valorJuntado;
        indice++;
      } else {
        resultado.push(valores[indice]);
      }
    }

    while (resultado.length < TAMANHO) {
      resultado.push(0);
    }

    return resultado;
  }

  adicionarPeca() {
    const vazias = [];

    this.tabuleiro.forEach((linha, linhaIndice) => {
      linha.forEach((valor, colunaIndice) => {
        if (valor === 0) {
          vazias.push([linhaIndice, colunaIndice]);
        }
      });
    });

    if (vazias.length === 0) {
      return;
    }

    const posicao = Math.floor(Math.random() * vazias.length);
    const [linhaEscolhida, colunaEscolhida] = vazias[posicao];

    this.tabuleiro[linhaEscolhida][colunaEscolhida] =
      Math.random() < 0.1 ? 4 : 2;
  }

  atualizarSituacao() {
    if (this.tabuleiro.some((linha) => linha.includes(2048))) {
      this.situacao = 'win';

      return;
    }

    if (!this.temMovimentoDisponivel()) {
      this.situacao = 'lose';
    }
  }

  temMovimentoDisponivel() {
    for (let linha = 0; linha < TAMANHO; linha++) {
      for (let coluna = 0; coluna < TAMANHO; coluna++) {
        const valor = this.tabuleiro[linha][coluna];

        if (valor === 0) {
          return true;
        }

        if (
          this.tabuleiro[linha + 1]?.[coluna] === valor ||
          this.tabuleiro[linha][coluna + 1] === valor
        ) {
          return true;
        }
      }
    }

    return false;
  }

  transpor(tabuleiro) {
    return tabuleiro[0].map((_, coluna) => {
      return tabuleiro.map((linha) => linha[coluna]);
    });
  }

  copiarTabuleiro(tabuleiro) {
    return tabuleiro.map((linha) => [...linha]);
  }

  saoIguais(primeiro, segundo) {
    return primeiro.every((linha, indice) => {
      return linha.every((valor, coluna) => valor === segundo[indice][coluna]);
    });
  }
}

module.exports = Game;
