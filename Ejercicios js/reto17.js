
function imprimirReloj() {

    let fecha = new Date();

    let horas = fecha.getHours();
    let minutos = fecha.getMinutes();
    let segundos = fecha.getSeconds();

    console.log(`${horas}:${minutos}:${segundos}`);
}


function imprimirFraseDelDia() {

    let frases = [
        "Nunca te rindas",
        "El esfuerzo tiene recompensa",
        "Cada dia es una nueva oportunidad",
        "Confia en ti mismo",
        "Los sueños se cumplen con disciplina"
    ];

    let posicion = Math.floor(Math.random() * frases.length);

    console.log(frases[posicion]);
}

for (let i = 1; i <= 3; i++) {

    console.log("------ INTENTO " + i + " ------");

    imprimirReloj();
    imprimirFraseDelDia();

}