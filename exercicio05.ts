function verificaridade(idade: number): string{
    if(idade>=18){
        return "Maior de idade"
    }
    return"Menor de idade"
}

const resultado = verificaridade(20);
console.log(resultado);
