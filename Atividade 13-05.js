let nota = Number(prompt("Digite uma nota entre 0 e 10:"));

while (nota < 0 || nota > 10) {
    alert("Nota inválida!");
    nota = Number(prompt("Digite novamente uma nota entre 0 e 10:"));
}

alert("Nota válida: " + nota);