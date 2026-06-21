const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 5 Crie um objeto representando o orçamento mensal de uma pessoa, com
//categorias como alimentação, transporte, lazer e saúde, cada uma com valor
//planejado e valor gasto. Use for...in para percorrer as categorias e exibir se cada
//uma ficou dentro ou acima do orçamento, e calcule o saldo geral do mês.
//=============================================================================================

//dentro do array, a 1ª posição são os gastos planejados e a segunda os gastos reais. 3ª posição para digitar no .table se ficou abaixo ou acima
let orcamento = {
  moradia: [0, 0, ""],
  alimentacao: [0, 0, ""],
  transporte: [0, 0, ""],
  saude: [0, 0, ""],
  lazer: [0, 0, ""],
  contas: [0, 0, ""], //contas de casa(água, luz, internet, celular...)
  investimentos: [0, 0, ""],
};

//função principal
function main() {
  let salario = parseInt(PROMPT("Digite aqui o seu salário atual: "));
  gastosPlanejados(salario);
  gastosReais();
  comparadorSaldo();
  console.table(orcamento);
  console.log(
    `O saldo geral do mês foi: ${comparadorSaldo() <= salario ? `\x1b[32m${comparadorSaldo()}\x1b[0m` : `\x1b[31m${comparadorSaldo()}\x1b[0m`}`,
  );
}

//as porcentagens de cada um dos saldos são calculadas referentes ao salario atual
function gastosPlanejados(salario) {
  if (salario <= 5.0) {
    orcamento.moradia[0] = 0.3 * salario;
    orcamento.alimentacao[0] = 0.15 * salario;
    orcamento.transporte[0] = 0.1 * salario;
    orcamento.saude[0] = 0.08 * salario;
    orcamento.lazer[0] = 0.07 * salario;
    orcamento.contas[0] = 0.05 * salario;
    orcamento.investimentos[0] = 0.25 * salario;
  } else if (salario <= 10.0) {
    orcamento.moradia[0] = 0.28 * salario;
    orcamento.alimentacao[0] = 0.13 * salario;
    orcamento.transporte[0] = 0.09 * salario;
    orcamento.saude[0] = 0.08 * salario;
    orcamento.lazer[0] = 0.07 * salario;
    orcamento.contas[0] = 0.04 * salario;
    orcamento.investimentos[0] = 0.31 * salario;
  } else if (salario <= 20.0) {
    orcamento.moradia[0] = 0.25 * salario;
    orcamento.alimentacao[0] = 0.1 * salario;
    orcamento.transporte[0] = 0.08 * salario;
    orcamento.saude[0] = 0.08 * salario;
    orcamento.lazer[0] = 0.07 * salario;
    orcamento.contas[0] = 0.04 * salario;
    orcamento.investimentos[0] = 0.38 * salario;
  } else {
    orcamento.moradia[0] = 0.2 * salario;
    orcamento.alimentacao[0] = 0.1 * salario;
    orcamento.transporte[0] = 0.08 * salario;
    orcamento.saude[0] = 0.08 * salario;
    orcamento.lazer[0] = 0.1 * salario;
    orcamento.contas[0] = 0.04 * salario;
    orcamento.investimentos[0] = 0.4 * salario;
  }
}

function gastosReais() {
  console.log("Digite os gastos referentes a:");
  for (let gasto in orcamento) {
    orcamento[gasto][1] = parseInt(PROMPT(`${gasto}: `));
  }
}

//compara os saldos, além de definir o saldo geral
function comparadorSaldo() {
  let saldoGeral = 0;
  for (let gasto in orcamento) {
    saldoGeral += orcamento[gasto][1];
    if (gasto === "investimentos") {
      orcamento[gasto][2] =
        orcamento[gasto][1] >= orcamento[gasto][0]
          ? "Dentro do orçamento"
          : "Abaixo do orçamento";
    } else {
      orcamento[gasto][2] =
        orcamento[gasto][1] <= orcamento[gasto][0]
          ? "Dentro do orçamento"
          : "Acima do orçamento";
    }
  }
  return saldoGeral;
}
main();
