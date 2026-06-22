let numero = Number(prompt("Digite um número inteiro positivo:"));

function verificarPrimo(num) {
    if (num <= 1) return "Não Primo"; 

    let divisores = 0;
 
    for (let i = 1; i <= num; i++) {
        if (num % i === 0) {
            divisores++;
        }
    }

    
    if (divisores === 2) {
        return "Primo";
    } else {
        return "Não Primo";
    }
}

let resultado = verificarPrimo(numero);
alert(`O número ${numero} é: ${resultado}`);