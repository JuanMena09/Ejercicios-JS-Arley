function contarVocales(texto) {
    
  
    texto = texto.toLowerCase();

    let contador = 0;

    
    for (let i = 0; i < texto.length; i++) {

        let letra = texto[i];

      
        if (letra === "a" || letra === "e" || letra === "i" || letra === "o" ||letra === "u") {
            contador++;
        }
    }

    return contador;
}

console.log(contarVocales("Hola mundo"));
console.log(contarVocales("JavaScript es genial"));
console.log(contarVocales("Contador de vocales"));