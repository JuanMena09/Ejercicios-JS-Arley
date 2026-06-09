let edad = 16;
let conAcompañante = true;

if (edad < 13) {
    console.log("No puede entrar al evento.");
} else if (edad >= 13 && edad <= 17) {
    if (conAcompañante) {
        console.log("Puede entrar al evento con acompañante.");
    } else {
        console.log("No puede entrar sin acompañante.");
    }
} else {
    console.log("Puede entrar solo al evento.");
}
