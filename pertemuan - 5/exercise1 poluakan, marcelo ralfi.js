//Exercise #01
//Poluakan, Marcelo Ralfi
//Buatlah program untuk menghitung BMI dimana menggunakan

//1. IIFE
console.log(
    (function (weight, height) {
        return weight / (height * height);
    })(70, 1.90)
);

//2. Callback Function
function hBMI(berat, tinggi, callback) {
    return callback(berat, tinggi);
}

function rumusBMI(berat, tinggi) {
    return berat / (tinggi * tinggi);
}

console.log(hBMI(70, 1.80, rumusBMI));


//yang memiliki parameter dan return value
