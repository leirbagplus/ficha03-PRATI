const PROMPT = require("prompt-sync")();
//=============================================================================================
//ATIVIDADE 1 Crie um objeto representando um produto com as propriedades: nome, preço,
//categoria e quantidade em estoque. Use for...in para percorrer e exibir todas as
//propriedades e seus valores. Em seguida, adicione uma nova propriedade
//desconto ao objeto e exiba o preço final calculado.
//=============================================================================================

// let produto = {
//   nome: "A",
//   preco: 25,
//   categoria: "B",
//   estoque: 30,
// };
// for (let propriedade in produto) {
//   console.log(produto[propriedade]);
// }
// produto.desconto = produto.preco - 0.1 * produto.preco;
// console.log(`Preço final: ${produto.desconto}`);

//=============================================================================================
//ATIVIDADE 2 Crie dois objetos representando personagens de um jogo, cada um com as
//propriedades: nome, vida, ataque e defesa. Use for...in para exibir os atributos de
//cada personagem lado a lado e determine qual deles tem maior poder total
//(soma de vida + ataque + defesa).
//=============================================================================================

// // Propriedades do primeiro personagem
// let personagem1 = {
//   nome: "Oro",
//   vida: 950,
//   ataque: 1050,
//   defesa: 5,
//   //define o total somando a vida, ataque e defesa
//   get total() {
//     return this.vida + this.ataque + this.defesa;
//   },
// };

// // Propriedades do segundo personagem
// let personagem2 = {
//   nome: "Birdie",
//   vida: 1050,
//   ataque: 1000,
//   defesa: 1,
//   get total() {
//     return this.vida + this.ataque + this.defesa;
//   },
// };

// // Mostra todas as propriedades de ambos os personagens lado a lado
// for (let atributo in personagem1) {
//   console.log(
//     `
//     ${atributo}: ${personagem1[atributo] ?? "-"}| ${personagem2[atributo] ?? "-"}
//     `,
//   );
// }

// // Mostra quem é o melhor entre os dois personagens comparando o total de ambos
// if (personagem1.total === personagem2.total) {
//   console.log("Empate");
// } else {
//   console.log(
//     `${personagem1.total > personagem2.total ? personagem1.nome : personagem2.nome} Ganhou!`,
//   );
// }

//=============================================================================================
//ATIVIDADE 3 Crie um objeto representando um funcionário com nome, cargo, salário e anos de
//experiência. Use for...in para listar todos os dados. Com base nos anos de
//experiência, calcule e exiba o bônus anual: até 2 anos = 5% do salário, de 3 a 5
//anos = 10%, acima de 5 anos = 15%.
//=============================================================================================

// let funcionario = {
//   nome: "a",
//   cargo: "b",
//   salario: 7000,
//   exp: 5,
// };

// for (let obj in funcionario) {
//   console.log(funcionario[obj]);
// }
// if (funcionario.exp === 2) {
//   funcionario.salario = 0.05 * funcionario.salario + funcionario.salario;
// } else if (funcionario.exp >= 3 && funcionario.exp < 5) {
//   funcionario.salario = 0.1 * funcionario.salario + funcionario.salario;
// } else if (funcionario.exp >= 5) {
//   funcionario.salario = 0.15 * funcionario.salario + funcionario.salario;
// }
// console.log(`Novo salário: ${funcionario.salario}`);

//=============================================================================================
//ATIVIDADE 4 Crie um objeto onde cada chave é o nome de um item e o valor é a quantidade
//no inventário do jogador (ex: { espada: 1, poção: 5, escudo: 2 }). Use for...in para
//listar o inventário completo. Permita que o usuário informe um item para usar:
//reduza a quantidade em 1 ou exiba "item esgotado" se for zero.
//=============================================================================================

// //inventario principal
// let inventario = {
//   espada: 1,
//   pocao: 3,
//   escudo: 1,
//   armadura: 1,
//   mapa: 1,
// };

// //função que chama todas as outras
// function menu() {
//   console.log(`========MENU========`);
//   listar(inventario);
//   acao();
// }

// //função que lista todos os itens dentro do inventario principal
// function listar(inventario) {
//   let numeroLista = 0;
//   for (let item in inventario) {
//     numeroLista++;
//     console.log(
//       `${numeroLista}.${item}: ${inventario[item] == 0 ? "\x1b[31mItem esgotado\x1b[0m" : `\x1b[33m${inventario[item]}\x1b[0m`}`,
//     );
//   }
// }

// //função da ação que o usuário vai tomar
// function acao() {
//   console.log(`USAR UM ITEM (1) | SAIR (0)`);
//   let usarItem = parseInt(PROMPT("Digite aqui: "));
//   if (usarItem === 1) {
//     acaoUsar(inventario);
//   } else if (usarItem === 0) {
//     return 0;
//   } else {
//     console.log(
//       `\x1b[31mação não encontrada. Por favor, tente novamente...\x1b[0m`,
//     );
//     acao();
//   }
// }

// //função que escolhe e usa o item selecionado
// function acaoUsar(inventario) {
//   console.log(`========USAR ITEM========`);
//   listar(inventario);
//   let itemUsado = PROMPT(
//     `Item(se não deseja mais fazer essa ação, digite "0"):`,
//   );
//   if (itemUsado == 0) {
//     menu();
//     return;
//   } else if (inventario[itemUsado] !== undefined) {
//     if (inventario[itemUsado] == 0) {
//       console.log(`\x1b[31mEsse item já está esgotado\x1b[0m`);
//       acaoUsar(inventario);
//     }
//     console.log(`\x1b[32mItem utilizado com sucesso!\x1b[0m`);
//     inventario[itemUsado]--;
//     console.log(inventario);
//     menu();
//     return;
//   } else {
//     console.log(`\x1b[31mItem não encontrado. Digite novamente...\x1b[0m`);
//     acaoUsar(inventario);
//   }
// }
// menu();

//=============================================================================================
//ATIVIDADE 5 Crie um objeto representando o orçamento mensal de uma pessoa, com
//categorias como alimentação, transporte, lazer e saúde, cada uma com valor
//planejado e valor gasto. Use for...in para percorrer as categorias e exibir se cada
//uma ficou dentro ou acima do orçamento, e calcule o saldo geral do mês.
//=============================================================================================

// //dentro do array, a 1ª posição são os gastos planejados e a segunda os gastos reais. 3ª posição para digitar no .table se ficou abaixo ou acima
// let orcamento = {
//   moradia: [0, 0, ""],
//   alimentacao: [0, 0, ""],
//   transporte: [0, 0, ""],
//   saude: [0, 0, ""],
//   lazer: [0, 0, ""],
//   contas: [0, 0, ""], //contas de casa(água, luz, internet, celular...)
//   investimentos: [0, 0, ""],
// };

// //função principal
// function main() {
//   let salario = parseInt(PROMPT("Digite aqui o seu salário atual: "));
//   gastosPlanejados(salario);
//   gastosReais();
//   comparadorSaldo();
//   console.table(orcamento);
//   console.log(
//     `O saldo geral do mês foi: ${comparadorSaldo() <= salario ? `\x1b[32m${comparadorSaldo()}\x1b[0m` : `\x1b[31m${comparadorSaldo()}\x1b[0m`}`,
//   );
// }

// //as porcentagens de cada um dos saldos são calculadas referentes ao salario atual
// function gastosPlanejados(salario) {
//   if (salario <= 5.0) {
//     orcamento.moradia[0] = 0.3 * salario;
//     orcamento.alimentacao[0] = 0.15 * salario;
//     orcamento.transporte[0] = 0.1 * salario;
//     orcamento.saude[0] = 0.08 * salario;
//     orcamento.lazer[0] = 0.07 * salario;
//     orcamento.contas[0] = 0.05 * salario;
//     orcamento.investimentos[0] = 0.25 * salario;
//   } else if (salario <= 10.0) {
//     orcamento.moradia[0] = 0.28 * salario;
//     orcamento.alimentacao[0] = 0.13 * salario;
//     orcamento.transporte[0] = 0.09 * salario;
//     orcamento.saude[0] = 0.08 * salario;
//     orcamento.lazer[0] = 0.07 * salario;
//     orcamento.contas[0] = 0.04 * salario;
//     orcamento.investimentos[0] = 0.31 * salario;
//   } else if (salario <= 20.0) {
//     orcamento.moradia[0] = 0.25 * salario;
//     orcamento.alimentacao[0] = 0.1 * salario;
//     orcamento.transporte[0] = 0.08 * salario;
//     orcamento.saude[0] = 0.08 * salario;
//     orcamento.lazer[0] = 0.07 * salario;
//     orcamento.contas[0] = 0.04 * salario;
//     orcamento.investimentos[0] = 0.38 * salario;
//   } else {
//     orcamento.moradia[0] = 0.2 * salario;
//     orcamento.alimentacao[0] = 0.1 * salario;
//     orcamento.transporte[0] = 0.08 * salario;
//     orcamento.saude[0] = 0.08 * salario;
//     orcamento.lazer[0] = 0.1 * salario;
//     orcamento.contas[0] = 0.04 * salario;
//     orcamento.investimentos[0] = 0.4 * salario;
//   }
// }

// function gastosReais() {
//   console.log("Digite os gastos referentes a:");
//   for (let gasto in orcamento) {
//     orcamento[gasto][1] = parseInt(PROMPT(`${gasto}: `));
//   }
// }

// //compara os saldos, além de definir o saldo geral
// function comparadorSaldo() {
//   let saldoGeral = 0;
//   for (let gasto in orcamento) {
//     saldoGeral += orcamento[gasto][1];
//     if (gasto === "investimentos") {
//       orcamento[gasto][2] =
//         orcamento[gasto][1] >= orcamento[gasto][0]
//           ? "Dentro do orçamento"
//           : "Abaixo do orçamento";
//     } else {
//       orcamento[gasto][2] =
//         orcamento[gasto][1] <= orcamento[gasto][0]
//           ? "Dentro do orçamento"
//           : "Acima do orçamento";
//     }
//   }
//   return saldoGeral;
// }
// main();

//=============================================================================================
//ATIVIDADE 6 Crie um array de objetos representando músicas, cada uma com título, artista e
//duração em segundos. Use for...of para exibir cada música no formato "Artista —
//Título (mm:ss)". Ao final, use forEach para somar a duração total e exiba-a no
//mesmo formato.
//=============================================================================================

// let musicas = [
//   (yesterday = {
//     titulo: "Yesterday",
//     artista: "Beatles",
//     duracao: 125,
//   }),
//   (bohemianRhapsody = {
//     titulo: "Bohemian Rhapsody",
//     artista: "Queen",
//     duracao: 354,
//   }),
//   (vienna = {
//     titulo: "Vienna",
//     artista: "Billy Joel",
//     duracao: 214,
//   }),
// ];

// function main() {
//   tocarMusicas();
//   tempoTotal();
// }

// //mostra todas as músicas usando o for...of e mostra duração de cada um usando mm/ss a partir do padStart e a duração em segundos
// function tocarMusicas() {
//   for (obj of musicas) {
//     let minutos = Math.floor(obj.duracao / 60);
//     let segundos = obj.duracao % 60;
//     console.log(
//       `${obj.artista} — ${obj.titulo} (${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")})`,
//     );
//   }
// }

// //soma todos os tempos para ter uma duração total da playlist usando o forEach
// function tempoTotal() {
//   let tempo = 0;
//   musicas.forEach((obj) => (tempo += obj.duracao));
//   let tempoMin = Math.floor(obj.duracao / 60);
//   let tempoSec = obj.duracao % 60;
//   console.log(
//     `\x1b[32mTempo total da playlist: ${String(tempoMin).padStart(2, "0")}:${String(tempoSec).padStart(2, "0")}\x1b[0m`,
//   );
// }
// main();

//=============================================================================================
//ATIVIDADE 7 Crie um array de objetos com nome e nota de 6 alunos. Use for...of para classificar
//cada aluno (Aprovado, Recuperação ou Reprovado) e exibir o resultado. Use
//forEach para calcular e exibir separadamente a média dos aprovados e a média
//dos reprovados.
//=============================================================================================

// let turma = [
//   (aluno = {
//     nome: "Gabriel",
//     notas: [0, 0, 0],
//   }),
//   (aluno = {
//     nome: "Pedro",
//     notas: [0, 0, 0],
//   }),
//   (aluno = {
//     nome: "Marcos",
//     notas: [0, 0, 0],
//   }),
//   (aluno = {
//     nome: "George",
//     notas: [0, 0, 0],
//   }),
//   (aluno = {
//     nome: "Bruna",
//     notas: [0, 0, 0],
//   }),
//   (aluno = {
//     nome: "Julia",
//     notas: [0, 0, 0],
//   }),
// ];

// function main() {
//   gerarNotas();
//   console.table(turma);
//   aprovacao();
//   console.log(aprovacao());
//   mediasAprovacao(aprovacao());
// }

// //gera notas automaticamente para todos os alunos usando o Math.random
// function gerarNotas() {
//   for (let aluno of turma) {
//     for (let i = 0; i < aluno.notas.length; i++) {
//       aluno.notas[i] = +(Math.random() * 10).toFixed(1);
//     }
//   }
// }

// //classificação dos alunos usando o for...of com a média das notas sendo 7
// function aprovacao() {
//   let medias = [];
//   let notaMedia;
//   let soma;
//   for (let aluno of turma) {
//     soma = 0;
//     for (let i = 0; i < aluno.notas.length; i++) {
//       soma += aluno.notas[i];
//     }
//     notaMedia = soma / aluno.notas.length;
//     let status;
//     if (notaMedia < 4) {
//       status = "Reprovado";
//     } else if (notaMedia < 7) {
//       status = "Recuperação";
//     } else {
//       status = "Aprovado";
//     }
//     medias.push({
//       nome: aluno.nome,
//       status: status,
//       media: +notaMedia.toFixed(1),
//     });
//   }

//   return medias;
// }

// //medias dos aprovados e reprovados usando o forEach
// function mediasAprovacao(medias) {
//   let divisorReprovados = 0;
//   let divisorAprovados = 0;
//   let somaReprovados = 0;
//   let somaAprovados = 0;
//   medias.forEach((element) => {
//     if (element.status == "Reprovado") {
//       somaReprovados += element.media;
//       divisorReprovados++;
//       console.log(`Reprovado: ${element.media}`);
//     } else if (element.status == "Aprovado") {
//       somaAprovados += element.media;
//       divisorAprovados++;
//       console.log(`Aprovado: ${element.media}`);
//     }
//   });
//   console.log(
//     `média dos aprovados: ${divisorAprovados > 0 ? somaAprovados / divisorAprovados : somaAprovados}`,
//   );
//   console.log(
//     `média dos reprovados: ${(divisorReprovados > 0 ? somaReprovados / divisorReprovados : divisorReprovados).toFixed(1)}`,
//   );
// }
// main();

//=============================================================================================
//ATIVIDADE 8 Crie um array de objetos representando produtos com nome, preço e quantidade.
//Use forEach para calcular o valor total em estoque de cada produto (preço ×
//quantidade) e exibir um relatório. Ao final, exiba o valor total geral de todo o
//estoque.
//=============================================================================================

// let produtos = [
//   (produto1 = {
//     nome: "coca-cola",
//     preco: 4.99,
//     quantidade: 30,
//   }),
//   (produto2 = {
//     nome: "arroz branco",
//     preco: 5.3,
//     quantidade: 200,
//   }),
//   (produto3 = {
//     nome: "feijão carioca",
//     preco: 8.59,
//     quantidade: 250,
//   }),
// ];
// function relatorio() {
//   console.log(`====Valor total====`);
//   let valorTotal = 0;
//   produtos.forEach((element) => {
//     console.log(
//       `${element.nome}: ${(element.preco * element.quantidade).toFixed(1)}`,
//     );
//     valorTotal += element.preco * element.quantidade;
//   });
//   console.log(`Valor geral do estoque: ${valorTotal}`);
// }
// relatorio();

//=============================================================================================
//ATIVIDADE 9 Crie um array de objetos onde cada objeto representa um contato com nome,
//telefone e e-mail. Use forEach para listar todos os contatos formatados. Permita
//buscar um contato pelo nome usando for...of e exiba os dados encontrados ou
//uma mensagem de "não encontrado".
//=============================================================================================

// let agenda = [
//   (contato1 = {
//     nome: "Gabriel",
//     telefone: 81999881803,
//     email: "gabriel@gmail.com",
//   }),
//   (contato2 = {
//     nome: "Pedro",
//     telefone: 81999881803,
//     email: "pedro@gmail.com",
//   }),
//   (contato3 = {
//     nome: "Marcos",
//     telefone: 81999881803,
//     email: "marcos@gmail.com",
//   }),
//   (contato4 = {
//     nome: "George",
//     telefone: 81999881803,
//     email: "george@gmail.com",
//   }),
//   (contato5 = {
//     nome: "Bruna",
//     telefone: 81999881803,
//     email: "bruna@gmail.com",
//   }),
//   (contato6 = {
//     nome: "Julia",
//     telefone: 81999881803,
//     email: "julia@gmail.com",
//   }),
// ];
// function main() {
//   lista();
//   acao();
// }

// function lista() {
//   agenda.forEach((element) => {
//     console.log(element);
//   });
// }

// function acao() {
//   console.log("O que deseja fazer?");
//   console.log("Ver contato(1)| Sair(0) | lista(2)");
//   let resposta = PROMPT("Digite aqui:");
//   if (resposta == 1) {
//     busca();
//   } else if (resposta == 0) {
//     return 0;
//   } else if (resposta == 2) {
//     lista();
//   } else {
//     console.log("Mensagem inválida. Tente novamente");
//     acao();
//   }
// }
// function busca() {
//   let buscaContato = PROMPT("Nome do contato(0 para sair):");
//   if (buscaContato == 0) {
//     return 0;
//   }
//   for (contato of agenda) {
//     if (buscaContato == contato.nome) {
//       console.log(contato);
//       acao();
//       return 0;
//     }
//   }
//   console.log("\x1b[31mNome não encontrado, tente novamente\x1b[0m");
//   busca();
// }
// main();

//=============================================================================================
//ATIVIDADE 10 Implemente uma pilha usando um array para simular o histórico de um
//navegador. Crie as funções visitar(pagina) (push), voltar() (pop) e paginaAtual()
//(peek). Simule uma sessão: visite 4 páginas, volte 2 vezes e exiba a página atual a
//cada operação.
//=============================================================================================

// //histórico que funciona como pilha
// let pilha = [];

// function main() {
//   let resposta;
//   let paginaVisitada;
//   if (pilha == 0) {
//     console.log(`Visitar(1)|Sair(0)|\x1b[31mVoltar(2)\x1b[0m`);
//     resposta = PROMPT(": ");
//     if (resposta == 1) {
//       paginaVisitada = PROMPT("Nome da página: ");
//       visitar(paginaVisitada);
//       main();
//       return 0;
//     } else if (resposta == 0) {
//       return 0;
//     } else {
//       console.log("Opção não encontrada, tente novamente...");
//       main();
//       return 0;
//     }
//   } else {
//     console.log(`Visitar(1)|Sair(0)|Voltar(2)`);
//     resposta = PROMPT(": ");
//     if (resposta == 1) {
//       paginaVisitada = PROMPT("Nome da página: ");
//       visitar(paginaVisitada);
//       main();
//       return 0;
//     } else if (resposta == 0) {
//       return 0;
//     } else if (resposta == 2) {
//       voltar();
//       main();
//       return 0;
//     } else {
//       console.log("Opção não encontrada, tente novamente...");
//       main();
//       return 0;
//     }
//   }
// }
// function visitar(pagina) {
//   pilha.push(pagina);
//   paginaAtual();
// }

// function voltar() {
//   pilha.pop();
//   paginaAtual();
// }

// function paginaAtual() {
//   let atual = pilha.at(-1);
//   console.log(`\x1b[32m${atual}\x1b[0m`);
//   return atual;
// }
// main();

//=============================================================================================
//ATIVIDADE 11 Implemente uma fila usando um array para simular o atendimento de uma
//clínica. Crie as funções chegarPaciente(nome) (enqueue), chamarProximo()
//(dequeue) e exibirFila(). Simule a chegada de 5 pacientes e o atendimento de 3,
//exibindo o estado da fila a cada operação.
//=============================================================================================

// let fila = [];

// function main() {
//   let resposta;
//   let nome;
//   if (fila == 0) {
//     console.log(
//       `Novo Paciente(1) | Sair(0) | \x1b[31mChamar Paciente(2)\x1b[0m`,
//     );
//     resposta = PROMPT(": ");
//     if (resposta == 1) {
//       nome = PROMPT("Nome do paciente: ");
//       chegarPaciente(nome);
//       main();
//       return 0;
//     } else if (resposta == 0) {
//       return 0;
//     } else {
//       console.log("\x1b[31mOpção inválida. Tente novamente...\x1b[0m");
//       exibirFila();
//       main();
//       return 0;
//     }
//   } else {
//     console.log(`Novo Paciente(1) | Sair(0) | Chamar Paciente(2)`);
//     resposta = PROMPT(": ");
//     if (resposta == 1) {
//       nome = PROMPT("Nome do paciente: ");
//       chegarPaciente(nome);
//       main();
//       return 0;
//     } else if (resposta == 0) {
//       return 0;
//     } else if (resposta == 2) {
//       chamarProximo();
//       main();
//       return 0;
//     } else {
//       console.log("\x1b[31mOpção inválida. Tente novamente...\x1b[0m");
//       exibirFila();
//       main();
//       return 0;
//     }
//   }
// }
// function chegarPaciente(nome) {
//   fila.push(nome);
//   exibirFila();
// }
// function chamarProximo() {
//   fila.shift();
//   exibirFila();
// }
// function exibirFila() {
//   console.log(`\x1b[32m${fila}\x1b[0m`);
// }

// main();

//=============================================================================================
//ATIVIDADE 12 Implemente uma lista ligada simples usando nós ({ valor, proximo }). Crie as
//funções adicionar(tarefa), remover(tarefa) e exibir() que percorre todos os nós.
//Simule um gerenciador de tarefas: adicione 4 tarefas, remova uma pelo nome e
//exiba a lista antes e depois.
//=============================================================================================

// class Node {
//   constructor(valor) {
//     this.valor = valor;
//     this.next = null;
//   }
// }

// class ListaTarefas {
//   constructor() {
//     this.head = null;
//     this.length = 0;
//   }

//   adicionar(tarefa) {
//     let novaTarefa = new Node(tarefa);
//     novaTarefa.next = this.head;
//     this.head = novaTarefa;
//     this.length++;
//   }

//   remover(tarefa) {
//     if (this.head === null || tarefa === null) {
//       console.log("\x1b[32mTarefa não existe\x1b[0m");
//     }
//     if (this.head.valor === tarefa) {
//       this.head = this.head.next;
//       return true;
//     }

//     let current = this.head;

//     while (current.next !== null) {
//       if (current.next.valor == tarefa) {
//         current.next = current.next.next;
//         return true;
//       }
//       current = current.next;
//     }
//     console.log("A sua tarefa não foi encontrada");
//     return false;
//   }

//   exibir() {
//     let current = this.head;
//     let res = "";
//     while (current !== null) {
//       res += current.valor + "->";
//       current = current.next;
//     }
//     console.log(res + "null");
//   }
// }
// let atividades = new ListaTarefas();
// atividades.adicionar("Ficha");
// atividades.adicionar("Exercícios");
// atividades.adicionar("Faculdade");
// atividades.adicionar("Programacao");
// atividades.exibir();
// atividades.remover("Faculdade");
// atividades.exibir();
