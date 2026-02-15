// escribe tu respuesta acá
function multiplicarArreglo(arreglo) {
  if (arreglo.length === 0) return 1;
  let resultado = 1;
  for (let i = 0; i < arreglo.length; i++) {
    resultado = resultado * arreglo[i];
  }
  return resultado;
}
// código de prueba
console.log(multiplicarArreglo([4, 1, 2, 3])) // 24
console.log(multiplicarArreglo([1, 2, 3, 4, 5, 6, 7, 8])) // 40320
console.log(multiplicarArreglo([])) // 1