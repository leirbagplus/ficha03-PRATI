const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 12 Implemente uma lista ligada simples usando nós ({ valor, proximo }). Crie as
//funções adicionar(tarefa), remover(tarefa) e exibir() que percorre todos os nós.
//Simule um gerenciador de tarefas: adicione 4 tarefas, remova uma pelo nome e
//exiba a lista antes e depois.
//=============================================================================================

class Node {
  constructor(valor) {
    this.valor = valor;
    this.next = null;
  }
}

class ListaTarefas {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  adicionar(tarefa) {
    let novaTarefa = new Node(tarefa);
    novaTarefa.next = this.head;
    this.head = novaTarefa;
    this.length++;
  }

  remover(tarefa) {
    if (this.head === null || tarefa === null) {
      console.log("\x1b[32mTarefa não existe\x1b[0m");
    }
    if (this.head.valor === tarefa) {
      this.head = this.head.next;
      return true;
    }

    let current = this.head;

    while (current.next !== null) {
      if (current.next.valor == tarefa) {
        current.next = current.next.next;
        return true;
      }
      current = current.next;
    }
    console.log("A sua tarefa não foi encontrada");
    return false;
  }

  exibir() {
    let current = this.head;
    let res = "";
    while (current !== null) {
      res += current.valor + "->";
      current = current.next;
    }
    console.log(res + "null");
  }
}
let atividades = new ListaTarefas();
atividades.adicionar("Ficha");
atividades.adicionar("Exercícios");
atividades.adicionar("Faculdade");
atividades.adicionar("Programacao");
atividades.exibir();
atividades.remover("Faculdade");
atividades.exibir();
