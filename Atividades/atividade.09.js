const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 9 Crie um array de objetos onde cada objeto representa um contato com nome,
//telefone e e-mail. Use forEach para listar todos os contatos formatados. Permita
//buscar um contato pelo nome usando for...of e exiba os dados encontrados ou
//uma mensagem de "não encontrado".
//=============================================================================================

let agenda = [
  (contato1 = {
    nome: "Gabriel",
    telefone: 81999881803,
    email: "gabriel@gmail.com",
  }),
  (contato2 = {
    nome: "Pedro",
    telefone: 81999881803,
    email: "pedro@gmail.com",
  }),
  (contato3 = {
    nome: "Marcos",
    telefone: 81999881803,
    email: "marcos@gmail.com",
  }),
  (contato4 = {
    nome: "George",
    telefone: 81999881803,
    email: "george@gmail.com",
  }),
  (contato5 = {
    nome: "Bruna",
    telefone: 81999881803,
    email: "bruna@gmail.com",
  }),
  (contato6 = {
    nome: "Julia",
    telefone: 81999881803,
    email: "julia@gmail.com",
  }),
];
function main() {
  lista();
  acao();
}

function lista() {
  agenda.forEach((element) => {
    console.log(element);
  });
}

function acao() {
  console.log("O que deseja fazer?");
  console.log("Ver contato(1)| Sair(0) | lista(2)");
  let resposta = PROMPT("Digite aqui:");
  if (resposta == 1) {
    busca();
  } else if (resposta == 0) {
    return 0;
  } else if (resposta == 2) {
    lista();
  } else {
    console.log("Mensagem inválida. Tente novamente");
    acao();
  }
}
function busca() {
  let buscaContato = PROMPT("Nome do contato(0 para sair):");
  if (buscaContato == 0) {
    return 0;
  }
  for (contato of agenda) {
    if (buscaContato == contato.nome) {
      console.log(contato);
      acao();
      return 0;
    }
  }
  console.log("\x1b[31mNome não encontrado, tente novamente\x1b[0m");
  busca();
}
main();
