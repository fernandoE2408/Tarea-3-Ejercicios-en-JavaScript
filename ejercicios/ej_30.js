// escribe tu función acá
function numAsteriscos(matriz){
  let contador = 0;
  for (let i = 0; i < matriz.length; i++){
    let fila = matriz[i];
    for (let j = 0; j < fila.length; j++){
      if (fila[j] === "*"){
        contador++;
      }
    }
  }
  return contador;
}
// código de prueba
console.log(numAsteriscos([['*', '', '*'],['', '*', ''],['*', '', '*']])) // 5