// escribe tu función acá
function distancia(str1, str2){
    let diferencia = 0;
    let longMini = Math.min(str1.length, str2.length);
    for(let i = 0; i < longMini; i++){
        if(str1[i] !== str2[i]){
            diferencia++;
        }
    }
    let extra = Math.abs(str1.length - str2.length);
    return diferencia + extra;
}
// código de prueba
console.log(distancia("hola", "hola")) // 0
console.log(distancia("sol", "tol")) // 1
console.log(distancia("carro", "correr")) // 3