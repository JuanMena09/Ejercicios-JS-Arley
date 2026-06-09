const agenda = new Map();

agenda.set("Juan", "3001234567");
agenda.set("Pedro", "3012345678");
agenda.set("Ana", "3023456789");
agenda.set("María", "3034567890");
agenda.set("Carlos", "3045678901");

console.log("Teléfono de Juan:");
console.log(agenda.get("Juan"));

console.log("Teléfono de María:");
console.log(agenda.get("María"));

console.log("¿Existe Pedro?");
console.log(agenda.has("Pedro"));

agenda.delete("Carlos");

console.log("Agenda completa:");

agenda.forEach((telefono, nombre) => {
  console.log(nombre + ": " + telefono);
});

console.log("Tamaño final de la agenda:");
console.log(agenda.size);