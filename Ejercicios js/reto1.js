let titulo = "Cien años de soledad";
let autor = "Gabriel García Márquez";
let añoPublicacion = 1967;
let paginas = 417;
let disponible = true;


console.log(titulo, "-", typeof titulo);
console.log(autor, "-", typeof autor);
console.log(añoPublicacion, "-", typeof añoPublicacion);
console.log(paginas, "-", typeof paginas);
console.log(disponible, "-", typeof disponible);


let informacion = `El libro "${titulo}" fue escrito por ${autor}, publicado en el año ${añoPublicacion}, tiene ${paginas} páginas y su disponibilidad es: ${disponible}.`;

console.log(informacion);