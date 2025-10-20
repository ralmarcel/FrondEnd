//array = variable yg dpt menyimpan bnyk data
//1. array
//cara mendeklarasikan array
//cara 1. Array Literal
let students = ["john", "jack", "jane", "peter"];
let john = ["John Doe", 30, true, [80, 90, 100]];
//cara 2. kata kunci
let employees = new Array("john", "jack", "jane", "peter")

//menampilkan semua element array sekaligus
console.log(students); //menampilkan semua student
//menampilkan salah satu element berdasarkan index
console.log(students[2]);
john[2] = false;
console.log(john);
//menampilkan element terakhir dalam array
console.log(students.length);
console.log(students[students.length -1]);

//array method
let array = [1,2,3, "hello", false, true];
//1. toString() - cara merubah array menjadi string
console.log(array.toString());

//2. join()
console.log(array.join("-"));
console.log(array.join(" "));
console.log(array.join("#"));

//3. pop() - menghapus element terakhir
array.pop();
console.log(array);

//4. push() - menambah element terakhir
array.push("selamat pagi");
console.log(array);

//5. shift() - menghapus element pertama
array.shift();
console.log(array)

//6. unshift() - menambah element pertama
array.unshift("selamat pagi");
console.log(array);

//7. splice() - tambah/hapus element yg ada di tengah
array.splice(3, 0, 4);
console.log(array);
array.splice(4, 1, "hello world");
console.log(array);

//8. slices() - ambil element array dan simpan ke array baru
let numbers = array.slice(1, 4);
console.log(numbers);

//9. concat() - menggabungkan array
let num1 = [1, 2, 3]
let num2 = [4, 5, 6]
let num3 = [7, 8, 9]
let combinedNumbers = num1.concat(num2, num3);
console.log(combinedNumbers);

//___________________________________
//2. Object
let jeno = {
    fullName: "Jeno Doe",
    age: 30,
    isActive: true,
    grade: [80, 90, 100],
    address: {
        street: "Jl. Arnold Mononutu",
        city: "Minahasa Utara",
        privince: "Sulawesi Utara"
    },
    sayHello: function(){
        console.log("hello my name is" + this.fullName);
    }
}

//menampilkan semua element dlm object
console.log(jeno);
//cara akses element dalam object
//cara 1. dot notation
console.log(jeno.fullName);
console.log(jeno.grade[1]);
console.log(jeno.address.city);
jeno.sayHello();

//cara 2. bracket notation
console.log(jeno['fullName']);
console.log(jeno['grade'] [1]);
console.log(jeno['address'] ['city']);
jeno['sayHello']();

jeno.age = 35;
console.log = "programmer"; //menambah property baru
delete jeno.isActive; //menghapus property