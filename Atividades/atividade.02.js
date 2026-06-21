const PROMPT = require("prompt-sync")();
//=============================================================================================
//ATIVIDADE 2 Crie dois objetos representando personagens de um jogo, cada um com as
//propriedades: nome, vida, ataque e defesa. Use for...in para exibir os atributos de
//cada personagem lado a lado e determine qual deles tem maior poder total
//(soma de vida + ataque + defesa).
//=============================================================================================

// Propriedades do primeiro personagem
let personagem1 = {
  nome: "Oro",
  vida: 950,
  ataque: 1050,
  defesa: 5,
  //define o total somando a vida, ataque e defesa
  get total() {
    return this.vida + this.ataque + this.defesa;
  },
};

// Propriedades do segundo personagem
let personagem2 = {
  nome: "Birdie",
  vida: 1050,
  ataque: 1000,
  defesa: 1,
  get total() {
    return this.vida + this.ataque + this.defesa;
  },
};

// Mostra todas as propriedades de ambos os personagens lado a lado
for (let atributo in personagem1) {
  console.log(
    `
    ${atributo}: ${personagem1[atributo] ?? "-"}| ${personagem2[atributo] ?? "-"}
    `,
  );
}

// Mostra quem é o melhor entre os dois personagens comparando o total de ambos
if (personagem1.total === personagem2.total) {
  console.log("Empate");
} else {
  console.log(
    `${personagem1.total > personagem2.total ? personagem1.nome : personagem2.nome} Ganhou!`,
  );
}
