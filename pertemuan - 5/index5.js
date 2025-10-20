//IIFE & CallBack Function
//1. IIFE (Immediately Invoked Function Expression)
//  selx-executing anonymous Function
(function () {
    console.log("Hello World")
})();

//IIFE with Parameter & return value
//2. Callback Function
//Function passed into another function as an argument

function greetings(Callback) {
    let result = callback ("John");
    console.log(result);
    Callback();
}
//Callback function must be an anonymous function
greetings(function (fullName){
    console.log("Hello Callback" + fullName)
});


