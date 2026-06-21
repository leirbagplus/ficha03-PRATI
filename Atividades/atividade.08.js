const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 8 Crie um array de objetos representando produtos com nome, preço e quantidade.
//Use forEach para calcular o valor total em estoque de cada produto (preço ×
//quantidade) e exibir um relatório. Ao final, exiba o valor total geral de todo o
//estoque.
//=============================================================================================

let produtos = [
  (produto1 = {
    nome: "coca-cola",
    preco: 4.99,
    quantidade: 30,
  }),
  (produto2 = {
    nome: "arroz branco",
    preco: 5.3,
    quantidade: 200,
  }),
  (produto3 = {
    nome: "feijão carioca",
    preco: 8.59,
    quantidade: 250,
  }),
];
function relatorio() {
  console.log(`====Valor total====`);
  let valorTotal = 0;
  produtos.forEach((element) => {
    console.log(
      `${element.nome}: ${(element.preco * element.quantidade).toFixed(1)}`,
    );
    valorTotal += element.preco * element.quantidade;
  });
  console.log(`Valor geral do estoque: ${valorTotal}`);
}
relatorio();
