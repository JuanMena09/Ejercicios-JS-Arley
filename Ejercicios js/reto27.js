const productos = [
  { nombre: "Laptop", precio: 2500, stock: 5 },
  { nombre: "Mouse", precio: 50, stock: 10 },
  { nombre: "Teclado", precio: 120, stock: 0 },
  { nombre: "Monitor", precio: 800, stock: 3 }
];

const disponibles = productos.filter(producto => producto.stock > 0);

console.log("Productos con stock:");
console.log(disponibles);

const nombresMayusculas = disponibles.map(producto =>
  producto.nombre.toUpperCase()
);

console.log("Nombres en mayúsculas:");
console.log(nombresMayusculas);

const valorInventario = productos.reduce(
  (acum, producto) => acum + producto.precio * producto.stock,
  0
);

console.log("Valor total del inventario:");
console.log(valorInventario);