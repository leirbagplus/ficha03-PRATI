const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 3 Crie um objeto representando um funcionário com nome, cargo, salário e anos de
//experiência. Use for...in para listar todos os dados. Com base nos anos de
//experiência, calcule e exiba o bônus anual: até 2 anos = 5% do salário, de 3 a 5
//anos = 10%, acima de 5 anos = 15%.
//=============================================================================================

let funcionario = {
  nome: "a",
  cargo: "b",
  salario: 7000,
  exp: 5,
};

for (let obj in funcionario) {
  console.log(funcionario[obj]);
}
if (funcionario.exp === 2) {
  funcionario.salario = 0.05 * funcionario.salario + funcionario.salario;
} else if (funcionario.exp >= 3 && funcionario.exp < 5) {
  funcionario.salario = 0.1 * funcionario.salario + funcionario.salario;
} else if (funcionario.exp >= 5) {
  funcionario.salario = 0.15 * funcionario.salario + funcionario.salario;
}
console.log(`Novo salário: ${funcionario.salario}`);
