// escribe la función bmi acá
function bmi (peso, altura){
    let valorBmi = peso / (altura * altura);
    if (valorBmi < 18.5) {
        return "Bajo de peso";
    }else if (valorBmi >= 18.5 && valorBmi <= 24.9) {
        return "Normal";
    }else if (valorBmi >= 25 && valorBmi <= 29.9) {
        return "Sobrepeso";
    }else{
        return "Obeso";
    }
}
// código de prueba
console.log(bmi(65, 1.8)) // "Normal"
console.log(bmi(72, 1.6)) // "Sobrepeso"
console.log(bmi(52, 1.75)) // "Bajo de peso"
console.log(bmi(135, 1.7)) // "Obeso"