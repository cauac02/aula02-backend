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

function validarValorNaoNegativo(valor: number): boolean {
  return !Number.isNaN(valor) && valor >= 0;
}

function calcularNiveisConquistados(exp: number): number {
  return Math.floor(exp / 100);
}

function calcularExperienciaRestante(exp: number): number {
  return exp % 100;
}

function calcularNovoNivel(nivelAtual: number, niveis: number): number {
  return nivelAtual + niveis;
}

function calcularNovaVida(vidaAtual: number, niveis: number): number {
  return vidaAtual + niveis * 20;
}

function calcularNovaForca(forcaAtual: number, niveis: number): number {
  return forcaAtual + niveis * 5;
}

function exibirFicha(
  nome: string,
  nivel: number,
  vida: number,
  forca: number,
  expRestante: number
): void {
  console.log("\n===== FICHA ATUALIZADA =====");
  console.log(`Nome: ${nome}`);
  console.log(`Nível: ${nivel}`);
  console.log(`Experiência: ${expRestante} / 100`);
  console.log(`Vida: ${vida} ❤️`);
  console.log(`Força: ${forca} ⚔️`);
}

async function executar(): Promise<void> {
  console.log("===== EVOLUÇÃO DE PERSONAGEM =====\n");

  const nome: string = await perguntar("Nome do personagem: ");

  const nivelAtual: number = Number(
    await perguntar("Nível atual: ")
  );

  const expAtual: number = Number(
    await perguntar("Experiência atual: ")
  );

  const vidaAtual: number = Number(
    await perguntar("Pontos de vida atuais: ")
  );

  const forcaAtual: number = Number(
    await perguntar("Pontos de força atuais: ")
  );

  const expRecebida: number = Number(
    await perguntar("Experiência recebida: ")
  );

  if (
    !validarValorNaoNegativo(nivelAtual) ||
    !validarValorNaoNegativo(expAtual) ||
    !validarValorNaoNegativo(vidaAtual) ||
    !validarValorNaoNegativo(forcaAtual) ||
    !validarValorNaoNegativo(expRecebida)
  ) {
    console.log(
      "\nErro: os valores numéricos devem ser números válidos e não negativos."
    );
    leia.close();
    return;
  }

  const niveisConquistados: number = calcularNiveisConquistados(expRecebida);
  const expRestante: number = calcularExperienciaRestante(expRecebida);
  const novoNivel: number = calcularNovoNivel(nivelAtual, niveisConquistados);
  const novaVida: number = calcularNovaVida(vidaAtual, niveisConquistados);
  const novaForca: number = calcularNovaForca(forcaAtual, niveisConquistados);

  console.log(`\nNíveis conquistados: ${niveisConquistados}`);

  exibirFicha(nome, novoNivel, novaVida, novaForca, expRestante);

  leia.close();
}

executar();