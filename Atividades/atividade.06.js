const PROMPT = require("prompt-sync")();

//=============================================================================================
//ATIVIDADE 6 Crie um array de objetos representando músicas, cada uma com título, artista e
//duração em segundos. Use for...of para exibir cada música no formato "Artista —
//Título (mm:ss)". Ao final, use forEach para somar a duração total e exiba-a no
//mesmo formato.
//=============================================================================================

let musicas = [
  (yesterday = {
    titulo: "Yesterday",
    artista: "Beatles",
    duracao: 125,
  }),
  (bohemianRhapsody = {
    titulo: "Bohemian Rhapsody",
    artista: "Queen",
    duracao: 354,
  }),
  (vienna = {
    titulo: "Vienna",
    artista: "Billy Joel",
    duracao: 214,
  }),
];

function main() {
  tocarMusicas();
  tempoTotal();
}

//mostra todas as músicas usando o for...of e mostra duração de cada um usando mm/ss a partir do padStart e a duração em segundos
function tocarMusicas() {
  for (obj of musicas) {
    let minutos = Math.floor(obj.duracao / 60);
    let segundos = obj.duracao % 60;
    console.log(
      `${obj.artista} — ${obj.titulo} (${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")})`,
    );
  }
}

//soma todos os tempos para ter uma duração total da playlist usando o forEach
function tempoTotal() {
  let tempo = 0;
  musicas.forEach((obj) => (tempo += obj.duracao));
  let tempoMin = Math.floor(obj.duracao / 60);
  let tempoSec = obj.duracao % 60;
  console.log(
    `\x1b[32mTempo total da playlist: ${String(tempoMin).padStart(2, "0")}:${String(tempoSec).padStart(2, "0")}\x1b[0m`,
  );
}
main();
