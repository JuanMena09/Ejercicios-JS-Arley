let nombre = "   pEDRO peRez   ";


nombre = nombre.trim();


let palabras = nombre.split(" ");


let nombreFormateado = palabras.map(palabra => {
    return palabra.charAt(0).toUpperCase() + 
           palabra.slice(1).toLowerCase();
}).join(" ");


console.log(nombreFormateado);