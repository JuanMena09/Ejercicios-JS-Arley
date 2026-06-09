const invitados = [];

invitados.push("Juan");
invitados.push("Pedro");
invitados.push("Ana");
invitados.push("Carlos");

invitados.unshift("VIP");

invitados.splice(2, 1);

const existePedro = invitados.includes("Pedro");

console.log("¿Pedro está en la lista?", existePedro);

invitados.sort();

console.log("Lista final de invitados:");
console.log(invitados);