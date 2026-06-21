const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 10 Implemente uma pilha usando um array para simular o histórico de um
//navegador. Crie as funções visitar(pagina) (push), voltar() (pop) e paginaAtual()
//(peek). Simule uma sessão: visite 4 páginas, volte 2 vezes e exiba a página atual a
//cada operação.
//=============================================================================================

//histórico que funciona como pilha
let pilha = [];

function main() {
  let resposta;
  let paginaVisitada;
  if (pilha == 0) {
    console.log(`Visitar(1)|Sair(0)|\x1b[31mVoltar(2)\x1b[0m`);
    resposta = PROMPT(": ");
    if (resposta == 1) {
      paginaVisitada = PROMPT("Nome da página: ");
      visitar(paginaVisitada);
      main();
      return 0;
    } else if (resposta == 0) {
      return 0;
    } else {
      console.log("Opção não encontrada, tente novamente...");
      main();
      return 0;
    }
  } else {
    console.log(`Visitar(1)|Sair(0)|Voltar(2)`);
    resposta = PROMPT(": ");
    if (resposta == 1) {
      paginaVisitada = PROMPT("Nome da página: ");
      visitar(paginaVisitada);
      main();
      return 0;
    } else if (resposta == 0) {
      return 0;
    } else if (resposta == 2) {
      voltar();
      main();
      return 0;
    } else {
      console.log("Opção não encontrada, tente novamente...");
      main();
      return 0;
    }
  }
}
function visitar(pagina) {
  pilha.push(pagina);
  paginaAtual();
}

function voltar() {
  pilha.pop();
  paginaAtual();
}

function paginaAtual() {
  let atual = pilha.at(-1);
  console.log(`\x1b[32m${atual}\x1b[0m`);
  return atual;
}
main();
