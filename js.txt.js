let cor = "Azul";

function pintar () {
  let cor = "Vermelho"; // Funcionaria tirar o let também
    console.log ("Dentro da função:", cor);
    return cor
}

pintar();
console.log("Fora da função:", cor);



