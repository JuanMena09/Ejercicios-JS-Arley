const visitados = [
  "Colombia",
  "México",
  "España",
  "México",
  "Argentina",
  "Colombia",
  "Perú",
  "Argentina"
];

const paisesUnicos = new Set(visitados);

console.log("Países únicos visitados:");
console.log([...paisesUnicos]);

console.log("Cantidad de países distintos:");
console.log(paisesUnicos.size);

const planeados2027 = new Set([
  "México",
  "Chile",
  "Perú",
  "Brasil",
  "España"
]);

const comunes = [...paisesUnicos].filter(pais =>
  planeados2027.has(pais)
);

console.log("Países comunes entre visitados y planeados para 2027:");
console.log(comunes);