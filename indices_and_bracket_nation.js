// Instructions
// You are managing a library system where books and movies are stored in a 2D
// array, with each row representing a shelf, and each column representing an item
// on that shelf.

// Tasks
// Make sure to write the code for each task using only bracket notation.

// Task 1: Create a multi-dimensional array with nine books and/or movies of your
// choice.
let libararyStstem =[
    ["book1", "book2", "book3"],
    ["book4", "book5", "book6"],
    ["book7", "book8", "book9"]
];
// Task 2: Access and log all the elements in the array using bracket notation with
// numbers.
console.log(libararyStstem[0][0]);
console.log(libararyStstem[0][1]);
console.log(libararyStstem[0][2]);
console.log(libararyStstem[1][0]);
console.log(libararyStstem[1][1]);
console.log(libararyStstem[1][2]);
console.log(libararyStstem[2][0]);
console.log(libararyStstem[2][1]);
console.log(libararyStstem[2][2]);

// Task 3: Access and log all the elements in the array using bracket notation with
// variables as indices. Use the variables row and item.
let row, item;
for (row = 0; row < libararyStstem.length; row++){
    for (item = 0; item < libararyStstem[row].length; item++){
        console.log(libararyStstem[row][item]);
    }
}


// Task 4: Write a loop that prints all the items on the second shelf.
let shelfSecond = [];
for (let i = 0; i < 3; i++){
    shelfSecond.push(libararyStstem[1][i]);
}
console.log(shelfSecond);