
const celsiusAFahrenheit = (c) => c * 9 / 5 + 32;


const kilometrosAMillas = (km) => km * 0.621;


const kilogramosALibras = (kg) => kg * 2.205;



let temperatura = 30;
let distancia = 15;
let peso = 70;

console.log(
    temperatura + "°C = " +
    celsiusAFahrenheit(temperatura).toFixed(2) + "°F"
);

console.log(
    distancia + " km = " +
    kilometrosAMillas(distancia).toFixed(2) + " millas"
);

console.log(
    peso + " kg = " +
    kilogramosALibras(peso).toFixed(2) + " libras"
);