

// 1* Questão

let inicio = 1;
let fim = 20; 

for (let i = inicio; i <= fim; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 2* Questão

let senha = "minhaSenhaSegura123";

for (let i = 0; i < senha.length; i++) {
    console.log(senha[i]);
}


// 3* Questão

for (let i = 1; i <= 20; i++) {
    if (i === 10) {
        console.log("Número proibido encontrado! Encerrando...");
        break;
    }
    console.log(i);
}




// 4* Questão 

let dias = 10;
let totalEconomizado = 0;
let valorDoDia = 0;

for (let i = 1; i <= dias; i++) {
    valorDoDia += 1; 
    totalEconomizado += valorDoDia;
    console.log(`Dia ${i}: R$${totalEconomizado}`);
}



// 5* Questão

let segundosTotais = 5;
let temperaturaAtingidaNoSegundo = 3; 

for (let i = 1; i <= segundosTotais; i++) {
    console.log(`Aquecendo... segundo ${i}`);
    
    if (i === temperaturaAtingidaNoSegundo) {
        console.log("Temperatura ideal atingida.");
    }
}
console.log(`Sistema desligado. Total de tempo: ${segundosTotais} segundos.`);



// 6* Questão

let senhaCorreta = "1234";
let tentativas = 0;
let maxTentativas = 3;
let sucesso = false;


let tentativasUsuario = ["0000", "1111", "1234"]; 

while (tentativas < maxTentativas) {
    let senhaDigitada = tentativasUsuario[tentativas];
    tentativas++;

    if (senhaDigitada === senhaCorreta) {
        console.log("Acesso permitido!");
        sucesso = true;
        break;
    } else {
        console.log(`Tentativa ${tentativas} inválida.`);
    }
}

if (!sucesso) {
    console.log("Acesso bloqueado. Número máximo de tentativas atingido.");
}
