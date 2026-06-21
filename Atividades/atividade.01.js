const PROMPT = require("prompt-sync")();
//=============================================================================================
//ATIVIDADE 1 Crie um objeto representando um produto com as propriedades: nome, preço,
//categoria e quantidade em estoque. Use for...in para percorrer e exibir todas as
//propriedades e seus valores. Em seguida, adicione uma nova propriedade
//desconto ao objeto e exiba o preço final calculado.
//=============================================================================================

let produto = {
  nome: "A",
  preco: 25,
  categoria: "B",
  estoque: 30,
};
for (let propriedade in produto) {
  console.log(produto[propriedade]);
}
produto.desconto = produto.preco - 0.1 * produto.preco;
console.log(`Preço final: ${produto.desconto}`);
