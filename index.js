// Lista de heróis com nome e XP para exemplo
let herois = [
  { nome: "Thalita", xp: 950 },
  { nome: "Aurora", xp: 1500 },
  { nome: "Kael", xp: 3000 },
  { nome: "Luna", xp: 6200 },
  { nome: "Drax", xp: 8500 },
  { nome: "Nova", xp: 9100 },
  { nome: "Vega", xp: 10500 }
];

// Laço de repetição para percorrer todos os heróis
for (let i = 0; i < herois.length; i++) {
  let nome = herois[i].nome;
  let xp = herois[i].xp;
  let nivel = "";

  // Estrutura de decisão para definir o nível
  if (xp <= 1000) {
    nivel = "Ferro";
  } else if (xp > 1001 && xp <= 2000) {
    nivel = "Bronze";
  } else if (xp > 2001 && xp <= 5000) {
    nivel = "Prata";
  } else if (xp > 5001 && xp <= 7000) {
    nivel = "Ouro";
  } else if (xp > 7001 && xp <= 8000) {
    nivel = "Platina";
  } else if (xp > 8001 && xp <= 9000) {
    nivel = "Ascendente";
  } else if (xp > 9001 && xp <= 10000) {
    nivel = "Imortal";
  } else {
    nivel = "Radiante";
  }

  // Exibindo a mensagem
  console.log(`O Herói de nome **${nome}** está no nível de **${nivel}**`);
}