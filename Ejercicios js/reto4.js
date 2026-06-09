
let mayorEdad = true;
let cuentaActiva = true;
let administrador = false;

let puedeEntrar = (mayorEdad && cuentaActiva) || administrador;

console.log("Combinación 1:");
console.log("¿Puede entrar?", puedeEntrar);


mayorEdad = false;
cuentaActiva = true;
administrador = false;

puedeEntrar = (mayorEdad && cuentaActiva) || administrador;

console.log("Combinación 2:");
console.log("¿Puede entrar?", puedeEntrar);


mayorEdad = false;
cuentaActiva = false;
administrador = true;

puedeEntrar = (mayorEdad && cuentaActiva) || administrador;

console.log("Combinación 3:");
console.log("¿Puede entrar?", puedeEntrar);