//Exercise #02
//Poluakan, Marcelo Ralfi

let people = ["Greg", "Mary", "Devon", "James"];

//1. for-loop
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
}

//2. forEach()
people.forEach(function(person) {
    console.log(person);
});

//3. Remove "Greg"
people.shift();
console.log(people);

//4. Remove "James"
people.pop();
console.log(people);

//5. Add "Matt" to the front
people.unshift("Matt");
console.log(people);

//6. Add your name to the end
people.push("Ralfi");
console.log(people);

//7. Loop sampai Mary, lalu break
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
    if (people[i] === "Mary") {
        break;
    }
}

//8. Copy array tanpa "Mary" dan "Matt"
let copyPeople = people.slice(2);
console.log(copyPeople);

//9. Redefine people, hapus Devon, tambah Elizabeth & Artie
people = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1, "Elizabeth", "Artie");
people.shift(); 
people.unshift("Matt");
people.pop(); 
people.push("Ralfi"); 
console.log(people);

//10. Concat dengan "Bob"
let withBob = people.concat("Bob");
console.log(withBob);



//--------------------------//


let programming = { 
    languages: ["JavaScript", "Python", "Ruby"], 
    isChallenging: true, 
    isRewarding: true, 
    difficulty: 8, 
    jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke" 
};

//1. Add "Go"
programming.languages.push("Go");
console.log(programming.languages);

//2. Change difficulty ke 7 (bracket notation)
programming["difficulty"] = 7;
console.log(programming.difficulty);

//3. Remove jokes
delete programming.jokes;
console.log(programming);

//4. Add isFun = true
programming.isFun = true;
console.log(programming);

// 5. map() languages dengan index
let updatedLanguages = programming.languages.map((lang, index) => {
    return index + " - " + lang;
});
console.log(updatedLanguages);

