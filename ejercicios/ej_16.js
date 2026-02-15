// escribe tu función acá
function capitalizar(str){
    if(str === "")
        return "";
    return str[0].toUpperCase() + str.slice(1);
}
// código de prueba
console.log(capitalizar("pedro")) // "Pedro"
console.log(capitalizar("hola mundo")) // "Hola mundo"
console.log(capitalizar("")) // ""