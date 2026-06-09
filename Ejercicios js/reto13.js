let secreto = 88;
const intusu = [];

let seguir = true

while(seguir){
    let ingresadousuario = Number(prompt("ingrese el valor a adivinar"))

    if(secreto==ingresadousuario){
        console.log("adivino el numero");
        seguir = false

    }else{
        intusu.push(ingresadousuario)

    }
}

console.log(`la cantidad de intentos fallido es ${intusu.length} e ingresaste ${intusu}`)