import * as readline from "readline";

const leia = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta: string): Promise<string> {
  return new Promise((resolve) => {
    leia.question(pergunta, (resposta: string) => {
      resolve(resposta);
    });
  });
}

function validarNota(nota: number): boolean {
  return !Number.isNaN(nota) && nota >= 0 && nota <= 10;
}

function calcularMedia(notas: number[]): number {
  const soma = notas.reduce((acc, curr) => acc + curr, 0);
  return soma / notas.length;
}

function maiorNota(notas: number[]): number {
  return Math.max(...notas);
}

function menorNota(notas: number[]): number {
  return Math.min(...notas);
}

function contarNotasAltas(notas: number[]): number {
  return notas.filter((nota) => nota >= 8).length;
}

function classificarAvaliacao(media: number): string {
  if (media < 5) {
    return "Fraco";
  } else if (media < 7) {
    return "Regular";
  } else if (media < 9) {
    return "Muito bom";
  } else {
    return "Excelente";
  }
}

function exibirRelatorio(
  titulo: string,
  notas: number[],
  media: number,
  maior: number,
  menor: number,
  qtAltas: number,
  classificacao: string
): void {
  console.log("\n=================================");
  console.log(`AVALIAÇÃO: ${titulo}`);
  console.log(`Notas: ${notas.join(", ")}`);
  console.log(`Média: ${media.toFixed(2)}`);
  console.log(`Maior nota: ${maior}`);
  console.log(`Menor nota: ${menor}`);
  console.log(`Notas >= 8: ${qtAltas}`);
  console.log(`Classificação: ${classificacao}`);
  console.log("=================================");
}

async function executar(): Promise<void> {
  console.log("===== AVALIADOR DE FILMES OU JOGOS =====\n");

  const titulo: string = await perguntar("Nome do filme ou jogo: ");
  const notas: number[] = [];

  for (let i = 1; i <= 5; i++) {
    let notaValida = false;
    while (!notaValida) {
      const entrada = await perguntar(`Digite a nota ${i}: `);
      const nota = Number(entrada);

      if (validarNota(nota)) {
        notas.push(nota);
        notaValida = true;
      } else {
        console.log("Nota inválida! Por favor, insira uma nota entre 0 e 10.");
      }
    }
  }

  const media = calcularMedia(notas);
  const maior = maiorNota(notas);
  const menor = menorNota(notas);
  const qtAltas = contarNotasAltas(notas);
  const classificacao = classificarAvaliacao(media);

  exibirRelatorio(
    titulo,
    notas,
    media,
    maior,
    menor,
    qtAltas,
    classificacao
  );

  leia.close();
}

executar();