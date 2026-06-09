
function calcularIMC(peso, altura) {

    let imc = peso / (altura * altura);

    return imc.toFixed(2);
}


function clasificarIMC(imc) {

    if (imc < 18.5) {

        return "Bajo peso";

    } else if (imc >= 18.5 && imc < 25) {

        return "Normal";

    } else if (imc >= 25 && imc < 30) {

        return "Sobrepeso";

    } else {

        return "Obesidad";
    }
}

let peso = 72;
let altura = 1.70;

let resultadoIMC = calcularIMC(peso, altura);


let clasificacion = clasificarIMC(resultadoIMC);


console.log("El IMC es: " + resultadoIMC);
console.log("Clasificacion: " + clasificacion);

