// escribe tu función acá
function password(str) {
    let res = str.toLowerCase().split(" ").join("");
    let passFinal = "";
    for (let i = 0; i < res.length; i++) {
    let letra = res[i];
    if (letra === "a") {
      passFinal += "4";
    }else if (letra === "e") {
      passFinal += "3";
    }else if (letra === "i") {
      passFinal += "1";
    }else if (letra === "o") {
      passFinal += "0";
    }else {
      passFinal += letra;
    }
}
    return passFinal;
}
// código de prueba
console.log(password("hola")) // "h0l4"
console.log(password("esta es una prueba")) // "3st43sun4pru3b4"
console.log(password("")) // ""