
let tipo = "moto";
let horas = 5;


let valorHora = tipo === "carro" 
    ? 3000 
    : tipo === "moto" 
    ? 1500 
    : 0;


let totalPagar = valorHora * horas;


console.log(`Vehículo: ${tipo} | Horas: ${horas} | Total a pagar: $${totalPagar}`);