const numeros = [12, 45, 67, 23, 89, 11, 56, 34];


const mayores = numeros.filter(n => n > 30);

console.log("Mayores a 30:");
console.log(mayores);


const multiplicados = mayores.map(n => n * 2);

console.log("Multiplicados por 2:");
console.log(multiplicados);


const sumaTotal = multiplicados.reduce((acum, n) => acum + n, 0);

console.log("Suma total:");
console.log(sumaTotal);