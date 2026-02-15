// escribe tu función acá
function capitalizar(str) {
  if (str === "") return "";
  let palabras = str.split(" ");
    for (let i = 0; i < palabras.length; i++) {
    let p = palabras[i];
    palabras[i] = p[0].toUpperCase() + p.slice(1);
  }
  return palabras.join(" ");
}
// código de prueba
console.log(capitalizar("hola mundo")) // "Hola Mundo"
console.log(capitalizar("make it real")) // "Make It Real"
console.log(capitalizar("")) // ""