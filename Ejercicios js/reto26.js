const puntajes = [45, 90, 78, 100, 67, 85, 95, 70];

console.log("Puntajes originales:");
console.log(puntajes);

const copiaPuntajes = [...puntajes];

console.log("Copia del arreglo:");
console.log(copiaPuntajes);

copiaPuntajes.sort((a, b) => b - a);

console.log("Ordenados de mayor a menor:");
console.log(copiaPuntajes);

const top3 = copiaPuntajes.slice(0, 3);

console.log("Top 3 puntajes:");
console.log(top3);

const promedio = top3.reduce((acum, n) => acum + n, 0) / top3.length;

console.log("Promedio de los top 3:");
console.log(promedio);