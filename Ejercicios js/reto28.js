const estudiantes = [
  { nombre: "Juan", nota: 4.5 },
  { nombre: "Ana", nota: 3.8 },
  { nombre: "Pedro", nota: 2.7 },
  { nombre: "María", nota: 4.9 },
  { nombre: "Carlos", nota: 3.2 }
];

const mejorEstudiante = estudiantes.reduce((mejor, estudiante) =>
  estudiante.nota > mejor.nota ? estudiante : mejor
);

console.log("Estudiante con la nota más alta:");
console.log(mejorEstudiante);

const promedio =
  estudiantes.reduce((acum, estudiante) => acum + estudiante.nota, 0) /
  estudiantes.length;

console.log("Promedio del curso:");
console.log(promedio);

const aprobados = estudiantes.filter(estudiante => estudiante.nota >= 3.0);

console.log("Estudiantes aprobados:");
console.log(aprobados);

console.log("Cantidad de aprobados:");
console.log(aprobados.length);

const algunoReprobo = estudiantes.some(estudiante => estudiante.nota < 3.0);

console.log("¿Alguno reprobó?");
console.log(algunoReprobo);

const todosAprobaron = estudiantes.every(estudiante => estudiante.nota >= 3.0);

console.log("¿Todos aprobaron?");
console.log(todosAprobaron);