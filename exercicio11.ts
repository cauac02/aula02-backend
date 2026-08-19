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

function validarNumeroNaoNegativo(valor: number): boolean {
  return !Number.isNaN(valor) && valor >= 0;
}

function calcularPontos(vitorias: number, empates: number): number {
  return vitorias * 3 + empates;
}

function calcularSaldoGols(golsMarcados: number, golsSofridos: number): number {
  return golsMarcados - golsSofridos;
}

function verificarSituacao(pontos: number): string {
  if (pontos >= 10) {
    return "Classificada";
  } else if (pontos >= 6) {
    return "Ainda tem chances";
  } else {
    return "Eliminada";
  }
}

function encontrarIndiceMaiorPontuacao(pontos: number[], saldos: number[]): number {
  let indiceMelhor = 0;
  for (let i = 1; i < pontos.length; i++) {
    if (
      pontos[i] > pontos[indiceMelhor] ||
      (pontos[i] === pontos[indiceMelhor] && saldos[i] > saldos[indiceMelhor])
    ) {
      indiceMelhor = i;
    }
  }
  return indiceMelhor;
}

function encontrarIndiceMelhorSaldo(saldos: number[]): number {
  let indiceMelhor = 0;
  for (let i = 1; i < saldos.length; i++) {
    if (saldos[i] > saldos[indiceMelhor]) {
      indiceMelhor = i;
    }
  }
  return indiceMelhor;
}

function encontrarIndiceMaisGols(golsMarcados: number[]): number {
  let indiceMelhor = 0;
  for (let i = 1; i < golsMarcados.length; i++) {
    if (golsMarcados[i] > golsMarcados[indiceMelhor]) {
      indiceMelhor = i;
    }
  }
  return indiceMelhor;
}

function exibirTabela(
  nomes: string[],
  pontos: number[],
  saldos: number[],
  situacoes: string[]
): void {
  console.log("\n=======================================================");
  console.log("EQUIPE\t\t\tPONTOS\tSALDO\tSITUAÇÃO");
  console.log("-------------------------------------------------------");
  for (let i = 0; i < nomes.length; i++) {
    console.log(
      `${nomes[i].padEnd(20)}\t${pontos[i]}\t${saldos[i]}\t${situacoes[i]}`
    );
  }
  console.log("=======================================================");
}

async function executar(): Promise<void> {
  console.log("===== ORGANIZADOR DE CAMPEONATO =====\n");

  const nomes: string[] = [];
  const vitorias: number[] = [];
  const empates: number[] = [];
  const derrotas: number[] = [];
  const golsMarcados: number[] = [];
  const golsSofridos: number[] = [];
  const pontos: number[] = [];
  const saldos: number[] = [];
  const situacoes: string[] = [];

  for (let i = 1; i <= 4; i++) {
    console.log(`--- DADOS DA EQUIPE ${i} ---`);
    const nome = await perguntar("Nome da equipe: ");

    let vit = Number(await perguntar("Vitórias: "));
    while (!validarNumeroNaoNegativo(vit)) {
      console.log("Valor inválido! Digite um número maior ou igual a zero.");
      vit = Number(await perguntar("Vitórias: "));
    }

    let emp = Number(await perguntar("Empates: "));
    while (!validarNumeroNaoNegativo(emp)) {
      console.log("Valor inválido! Digite um número maior ou igual a zero.");
      emp = Number(await perguntar("Empates: "));
    }

    let der = Number(await perguntar("Derrotas: "));
    while (!validarNumeroNaoNegativo(der)) {
      console.log("Valor inválido! Digite um número maior ou igual a zero.");
      der = Number(await perguntar("Derrotas: "));
    }

    let gm = Number(await perguntar("Gols marcados: "));
    while (!validarNumeroNaoNegativo(gm)) {
      console.log("Valor inválido! Digite um número maior ou igual a zero.");
      gm = Number(await perguntar("Gols marcados: "));
    }

    let gs = Number(await perguntar("Gols sofridos: "));
    while (!validarNumeroNaoNegativo(gs)) {
      console.log("Valor inválido! Digite um número maior ou igual a zero.");
      gs = Number(await perguntar("Gols sofridos: "));
    }

    const pts = calcularPontos(vit, emp);
    const saldo = calcularSaldoGols(gm, gs);
    const sit = verificarSituacao(pts);

    nomes.push(nome);
    vitorias.push(vit);
    empates.push(emp);
    derrotas.push(der);
    golsMarcados.push(gm);
    golsSofridos.push(gs);
    pontos.push(pts);
    saldos.push(saldo);
    situacoes.push(sit);

    console.log("");
  }

  exibirTabela(nomes, pontos, saldos, situacoes);

  const idxMelhorEquipe = encontrarIndiceMaiorPontuacao(pontos, saldos);
  const idxMelhorSaldo = encontrarIndiceMelhorSaldo(saldos);
  const idxMaisGols = encontrarIndiceMaisGols(golsMarcados);

  console.log("\n===== DESTAQUES DO TORNEIO =====");
  console.log(`Melhor equipe:    ${nomes[idxMelhorEquipe]}`);
  console.log(
    `Melhor saldo:     ${nomes[idxMelhorSaldo]} (${saldos[idxMelhorSaldo]})`
  );
  console.log(
    `Mais gols marcados: ${nomes[idxMaisGols]} (${golsMarcados[idxMaisGols]})`
  );

  leia.close();
}

executar();