function calcularTabuada(numeroBase) {
    console.log(`tabuada do ${numeroBase}`);

    for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
        let resultado = numeroBase * multiplicador;
        console.log(`${numeroBase} x ${multiplicador} = ${resultado}`);
    }
}

let entrada = prompt("Qual tabuada você quer ver?");
let numeroEscolhido = Number(entrada);

calcularTabuada(numeroEscolhido);