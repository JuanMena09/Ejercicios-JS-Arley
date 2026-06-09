const opciones = [1, 2, 3, 0];

let i = 0;
let seguir = true;

do {
    


    let opcion = opciones[i];

    console.log("=== MENU CALCULADORA ===");
    console.log("1. Sumar");
    console.log("2. Restar");
    console.log("3. Multiplicar");
    console.log("0. Salir");

    console.log(`Opcion elegida: ${opcion}`);

    if (opcion == 1) {

        console.log("Elegiste SUMAR");

    } else if (opcion == 2) {

        console.log("Elegiste RESTAR");

    } else if (opcion == 3) {

        console.log("Elegiste MULTIPLICAR");

    } else if (opcion == 0) {

        console.log("Saliendo del programa...");
        seguir = false;

    } else {

        console.log("Opcion invalida");

    }

    i++;

    console.log("----------------");
}while (seguir)
