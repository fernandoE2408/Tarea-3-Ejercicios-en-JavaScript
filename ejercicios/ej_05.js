// escribe tu respuesta acá
function likes (numeros){
    if (numeros >= 1000000){
        //Math.floor es para quitar los decimales y solo de el número entero
        return Math.floor(numeros / 1000000) + "M";
    }else if(numeros >= 1000){
        return Math.floor(numeros / 1000) + "K";
    }else{
        return numeros.toString();
    }   
}
// código de prueba
console.log(likes(983)) // "983"
console.log(likes(1900)) // "1K"
console.log(likes(54000)) // "54K"
console.log(likes(120800)) // "120K"
console.log(likes(25222444)) // "25M"