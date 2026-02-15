// escribe tu función acá
function imprimirMatriz(matriz) {
  for (let i = 0; i < matriz.length; i++) {
    let fila = matriz[i];
    for (let j = 0; j < fila.length; j++) {
      console.log(fila[j]);
    }
  }
}
// código de prueba
console.log(imprimirMatriz([[1, 2, 3],[4, 5, 6],[7, 8, 9]]))
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9