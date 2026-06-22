let K = Number(prompt("Digite K:"));
let a = 0, b = 1, resultado = "";

for (let i = 0; i < K; i++) {
    resultado += a + (i < K - 1 ? ", " : "");
    [a, b] = [b, a + b];
}

alert("Sequência de Fibonacci:\n" + resultado);