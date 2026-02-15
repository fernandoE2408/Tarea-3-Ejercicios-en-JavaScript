// escribe tu función acá
function duplicar(arreglo) {
  let nuevoArreglo = [];
  for (let i = 0; i < arreglo.length; i++) {
    nuevoArreglo.push(arreglo[i] * 2);
  }
  return nuevoArreglo;
}
// código de prueba
console.log(duplicar([1, 2, 3])) // [2, 4, 6]
console.log(duplicar([])) // []