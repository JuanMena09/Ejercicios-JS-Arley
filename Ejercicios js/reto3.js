
let salarioMensual = 2000000;


let quincena = salarioMensual / 2;


let salarioBruto = quincena;


let salud = quincena * 0.04;
let pension = quincena * 0.04;
let prestamo = 100000;


quincena -= salud;
quincena -= pension;
quincena -= prestamo;


console.log("salario mensual : $" +salarioMensual);
console.log("Salario bruto quincenal: $" + salarioBruto);
console.log("Descuento salud (4%): $" + salud);
console.log("Descuento pensión (4%): $" + pension);
console.log("Descuento préstamo: $" + prestamo);
console.log("Salario neto final: $" + quincena);
