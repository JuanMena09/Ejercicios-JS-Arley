
function pesosADolares(pesos, tasa = 4100) {

    let dolares = pesos / tasa;

    return dolares.toFixed(2);
}


console.log("100000 pesos son $" + pesosADolares(100000) + " dolares");

console.log("500000 pesos son $" + pesosADolares(500000) + " dolares");

console.log("800000 pesos son $" + pesosADolares(800000, 4000) + " dolares");