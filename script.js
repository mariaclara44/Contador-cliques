let contador = 0; //variavel global

function incrementar () {
    contador +=1; // Soma 1 ao contador 
    document.getElementById("contador").innerText = contador; // Atualiza a tela 
}

function resetar () {
    document.getElementById("contador").innerText = 0;
}