for(let i = 1; i <= 10; i++){
    console.log("Numero:", i)
}

// ------------- // -------------------------- // ------------------- //

let numero = Number(prompt("Insira um numero:"))

for(let i = 1; i <=10; i++ ){
        console.log(numero * i)
}

// ------------- // -------------------------- // ------------------- //

let numeroN = Number(prompt("Insira um numero N:"))
let soma = 0;

for (let i = 1 ; i <= numeroN; i++){
    soma += i;
    console.log(" A soma é: " + soma)
}

// ------------- // -------------------------- // ------------------- //

for(let i = 0; i <= 50; i += 2){
    console.log(i)
}

// ------------- // -------------------------- // ------------------- //
let numero2 = Number(prompt("Insira um numero"))

while (numero2 >=0){
    console.log(numero2)
    numero2 --;
}

// ------------- // -------------------------- // ------------------- //

let senhacorreta = (1234)
let tentativa = Number(prompt("insira a senha:"))

while ( tentativa !== senhacorreta){
    tentativa = Number(prompt("Senha incorreta!, tente novamente:"))
}
    alert("Acesso liberado!")
    
// ------------- // -------------------------- // ------------------- //

let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let palpite = 0;

while (palpite !== numeroSecreto) {
    palpite = Number(prompt("Adivinhe o número (1 a 100):"));

    if (palpite > numeroSecreto) {
        alert("O número é MENOR!");
    } else if (palpite < numeroSecreto) {
        alert("O número é MAIOR!");
    } else {
        alert("Parabéns! Você acertou!");
    }
}