const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 4 Crie um objeto onde cada chave é o nome de um item e o valor é a quantidade
//no inventário do jogador (ex: { espada: 1, poção: 5, escudo: 2 }). Use for...in para
//listar o inventário completo. Permita que o usuário informe um item para usar:
//reduza a quantidade em 1 ou exiba "item esgotado" se for zero.
//=============================================================================================

//inventario principal
let inventario = {
  espada: 1,
  pocao: 3,
  escudo: 1,
  armadura: 1,
  mapa: 1,
};

//função que chama todas as outras
function menu() {
  console.log(`========MENU========`);
  listar(inventario);
  acao();
}

//função que lista todos os itens dentro do inventario principal
function listar(inventario) {
  let numeroLista = 0;
  for (let item in inventario) {
    numeroLista++;
    console.log(
      `${numeroLista}.${item}: ${inventario[item] == 0 ? "\x1b[31mItem esgotado\x1b[0m" : `\x1b[33m${inventario[item]}\x1b[0m`}`,
    );
  }
}

//função da ação que o usuário vai tomar
function acao() {
  console.log(`USAR UM ITEM (1) | SAIR (0)`);
  let usarItem = parseInt(PROMPT("Digite aqui: "));
  if (usarItem === 1) {
    acaoUsar(inventario);
  } else if (usarItem === 0) {
    return 0;
  } else {
    console.log(
      `\x1b[31mação não encontrada. Por favor, tente novamente...\x1b[0m`,
    );
    acao();
  }
}

//função que escolhe e usa o item selecionado
function acaoUsar(inventario) {
  console.log(`========USAR ITEM========`);
  listar(inventario);
  let itemUsado = PROMPT(
    `Item(se não deseja mais fazer essa ação, digite "0"):`,
  );
  if (itemUsado == 0) {
    menu();
    return;
  } else if (inventario[itemUsado] !== undefined) {
    if (inventario[itemUsado] == 0) {
      console.log(`\x1b[31mEsse item já está esgotado\x1b[0m`);
      acaoUsar(inventario);
    }
    console.log(`\x1b[32mItem utilizado com sucesso!\x1b[0m`);
    inventario[itemUsado]--;
    console.log(inventario);
    menu();
    return;
  } else {
    console.log(`\x1b[31mItem não encontrado. Digite novamente...\x1b[0m`);
    acaoUsar(inventario);
  }
}
menu();
