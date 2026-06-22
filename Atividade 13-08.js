let maior = null;
let menor = null;
let numero = Number(prompt("Digite um número inteiro positivo (ou 0 para sair):"));
while (numero !== 0) {
    if (numero > 0) {
        if (maior === null || menor === null) {
            maior = numero;
            menor = numero;
        } else {
            if (numero > maior) {
                maior = numero;
            }
            if (numero < menor) {
                menor = numero;
            }
        }
    } else {
        alert("Por favor, digite apenas números positivos.");
    }
    numero = parseInt(prompt("Digite um número inteiro positivo (ou 0 para sair):"));
}
if (maior !== null && menor !== null) {
    alert(`Resultados:\nMaior número: ${maior}\nMenor número: ${menor}`);
} else {
    alert("Nenhum número positivo foi digitado.");
}