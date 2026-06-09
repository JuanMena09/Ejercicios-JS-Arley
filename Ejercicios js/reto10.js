let num1 = 0;
let num2 = 4;

let operador = "/";

switch (operador) {
    case "+":
        let suma = num1 + num2;
        console.log("El resultado es " + suma);
        break;

    case "-":
        let resta = num1 - num2;
        console.log("El resultado es " + resta);
        break;

    case "*":
        let mult = num1 * num2;
        console.log("El resultado es " + mult);
        break;

    case "/":
         let div = num1 / num2;
        if (num1!=0) {
         console.log("El resultado es " + div);
        
        }else{
            console.log("no se puede dividir por cero");
        }
       break;

    default:
        console.log("No existe la operación");
        break;
}