// escribe tu función acá
function empiezanConA(arreglo) {
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    let palabra = arreglo[i];
        if (palabra[0] === "a" || palabra[0] === "A") {
      resultado.push(palabra);
    }
  }
  return resultado;
}

// código de prueba
console.log(empiezanConA(["beta", "alfa", "Arbol", "gama"])) //["alfa", "Arbol"]
console.log(empiezanConA(["beta", "delta", "gama"])) // []
console.log(empiezanConA([])) // []