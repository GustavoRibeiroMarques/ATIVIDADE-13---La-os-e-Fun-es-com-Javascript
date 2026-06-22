let numero = Number(prompt("Digite um número inteiro positivo:"));

if (isNaN(numero) || numero < 0 || !Number.isInteger(numero)) {
    alert("Erro: Digite um número inteiro positivo válido.");
} else {
    let fatorial = 1;
    for (let i = numero; i > 1; i--) {
        fatorial *= i;
    }
    alert("O fatorial de " + numero + " é " + fatorial);
}