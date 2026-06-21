const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 11 Implemente uma fila usando um array para simular o atendimento de uma
//clínica. Crie as funções chegarPaciente(nome) (enqueue), chamarProximo()
//(dequeue) e exibirFila(). Simule a chegada de 5 pacientes e o atendimento de 3,
//exibindo o estado da fila a cada operação.
//=============================================================================================

let fila = [];

function main() {
  let resposta;
  let nome;
  if (fila == 0) {
    console.log(
      `Novo Paciente(1) | Sair(0) | \x1b[31mChamar Paciente(2)\x1b[0m`,
    );
    resposta = PROMPT(": ");
    if (resposta == 1) {
      nome = PROMPT("Nome do paciente: ");
      chegarPaciente(nome);
      main();
      return 0;
    } else if (resposta == 0) {
      return 0;
    } else {
      console.log("\x1b[31mOpção inválida. Tente novamente...\x1b[0m");
      exibirFila();
      main();
      return 0;
    }
  } else {
    console.log(`Novo Paciente(1) | Sair(0) | Chamar Paciente(2)`);
    resposta = PROMPT(": ");
    if (resposta == 1) {
      nome = PROMPT("Nome do paciente: ");
      chegarPaciente(nome);
      main();
      return 0;
    } else if (resposta == 0) {
      return 0;
    } else if (resposta == 2) {
      chamarProximo();
      main();
      return 0;
    } else {
      console.log("\x1b[31mOpção inválida. Tente novamente...\x1b[0m");
      exibirFila();
      main();
      return 0;
    }
  }
}
function chegarPaciente(nome) {
  fila.push(nome);
  exibirFila();
}
function chamarProximo() {
  fila.shift();
  exibirFila();
}
function exibirFila() {
  console.log(`\x1b[32m${fila}\x1b[0m`);
}

main();
