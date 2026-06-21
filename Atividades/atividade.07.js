const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 7 Crie um array de objetos com nome e nota de 6 alunos. Use for...of para classificar
//cada aluno (Aprovado, Recuperação ou Reprovado) e exibir o resultado. Use
//forEach para calcular e exibir separadamente a média dos aprovados e a média
//dos reprovados.
//=============================================================================================

let turma = [
  (aluno = {
    nome: "Gabriel",
    notas: [0, 0, 0],
  }),
  (aluno = {
    nome: "Pedro",
    notas: [0, 0, 0],
  }),
  (aluno = {
    nome: "Marcos",
    notas: [0, 0, 0],
  }),
  (aluno = {
    nome: "George",
    notas: [0, 0, 0],
  }),
  (aluno = {
    nome: "Bruna",
    notas: [0, 0, 0],
  }),
  (aluno = {
    nome: "Julia",
    notas: [0, 0, 0],
  }),
];

function main() {
  gerarNotas();
  console.table(turma);
  aprovacao();
  console.log(aprovacao());
  mediasAprovacao(aprovacao());
}

//gera notas automaticamente para todos os alunos usando o Math.random
function gerarNotas() {
  for (let aluno of turma) {
    for (let i = 0; i < aluno.notas.length; i++) {
      aluno.notas[i] = +(Math.random() * 10).toFixed(1);
    }
  }
}

//classificação dos alunos usando o for...of com a média das notas sendo 7
function aprovacao() {
  let medias = [];
  let notaMedia;
  let soma;
  for (let aluno of turma) {
    soma = 0;
    for (let i = 0; i < aluno.notas.length; i++) {
      soma += aluno.notas[i];
    }
    notaMedia = soma / aluno.notas.length;
    let status;
    if (notaMedia < 4) {
      status = "Reprovado";
    } else if (notaMedia < 7) {
      status = "Recuperação";
    } else {
      status = "Aprovado";
    }
    medias.push({
      nome: aluno.nome,
      status: status,
      media: +notaMedia.toFixed(1),
    });
  }

  return medias;
}

//medias dos aprovados e reprovados usando o forEach
function mediasAprovacao(medias) {
  let divisorReprovados = 0;
  let divisorAprovados = 0;
  let somaReprovados = 0;
  let somaAprovados = 0;
  medias.forEach((element) => {
    if (element.status == "Reprovado") {
      somaReprovados += element.media;
      divisorReprovados++;
      console.log(`Reprovado: ${element.media}`);
    } else if (element.status == "Aprovado") {
      somaAprovados += element.media;
      divisorAprovados++;
      console.log(`Aprovado: ${element.media}`);
    }
  });
  console.log(
    `média dos aprovados: ${divisorAprovados > 0 ? somaAprovados / divisorAprovados : somaAprovados}`,
  );
  console.log(
    `média dos reprovados: ${(divisorReprovados > 0 ? somaReprovados / divisorReprovados : divisorReprovados).toFixed(1)}`,
  );
}
main();
