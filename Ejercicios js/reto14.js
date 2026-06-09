let numero;
let intentos = 0;

do {
    numero = Math.floor(Math.random() * 100) + 1;
    intentos++;

    console.log ("numero generado:", numero)
} while (numero >= 10);

console.log("se obtuvo un numero menor a 10");
console.log("total de intentos", intentos);