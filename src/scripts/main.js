'use strict';

const Game = require('../modules/Game.class');

const jogo = new Game();
const celulas = [...document.querySelectorAll('.field-cell')];
const pontuacao = document.querySelector('.game-score');
const botao = document.querySelector('.button');
const mensagemInicial = document.querySelector('.message-start');
const mensagemVitoria = document.querySelector('.message-win');
const mensagemDerrota = document.querySelector('.message-lose');

const movimentos = {
  ArrowLeft: () => jogo.moveLeft(),
  ArrowRight: () => jogo.moveRight(),
  ArrowUp: () => jogo.moveUp(),
  ArrowDown: () => jogo.moveDown(),
};

function exibir(elemento, deveExibir) {
  elemento.classList.toggle('hidden', !deveExibir);
}

function desenhar() {
  jogo
    .getState()
    .flat()
    .forEach((valor, indice) => {
      celulas[indice].textContent = valor || '';
      celulas[indice].className = 'field-cell';

      if (valor) {
        celulas[indice].classList.add(`field-cell--${valor}`);
      }
    });

  pontuacao.textContent = jogo.getScore();

  const situacao = jogo.getStatus();

  exibir(mensagemInicial, situacao === 'idle');
  exibir(mensagemVitoria, situacao === 'win');
  exibir(mensagemDerrota, situacao === 'lose');
}

function transformarBotaoEmReinicio() {
  botao.textContent = 'Restart';
  botao.classList.remove('start');
  botao.classList.add('restart');
}

botao.addEventListener('click', () => {
  if (jogo.getStatus() === 'idle') {
    jogo.start();
  } else {
    jogo.restart();
    jogo.start();
    transformarBotaoEmReinicio();
  }

  desenhar();
});

document.addEventListener('keydown', (evento) => {
  const mover = movimentos[evento.key];

  if (!mover || jogo.getStatus() !== 'playing') {
    return;
  }

  evento.preventDefault();

  const estadoAntes = JSON.stringify(jogo.getState());
  const pontuacaoAntes = jogo.getScore();

  mover();

  const estadoDepois = JSON.stringify(jogo.getState());
  const pontuacaoDepois = jogo.getScore();
  const mudou = estadoAntes !== estadoDepois || pontuacaoAntes !== pontuacaoDepois;

  if (!mudou) {
    return;
  }

  transformarBotaoEmReinicio();
  desenhar();
});

desenhar();
