// For Each
// Syntax :     array.forEach( callback_function(item, index, array){
//                 // code to be executed
//               })



let myArray = ["Kuldeep", "Sunita", "Vishal", "Vaishali"]

// basic forEach Loop

// myArray.forEach( function (item) {
//     console.log(item);
// } );

// we can pass arrow function also

// myArray.forEach( (item) => {
//     console.log(item);
// });

// ForEach With All Parameter

// myArray.forEach( (item, index, array) =>{
//     console.log(item, "     ", index, "     ", array)
// });

// We can pass a outer funcion and give only refrence of function

// function printMe(item){
//     console.log(item);
// }

// myArray.forEach(printMe)



// Important thinks 
// Some Time When We Get Data From API Or DataBase Then My Array Is like : [{},{},{}]


// So We Can Use forEach Loop Like This

let myArray_data = [
    {
        name:"Kuldeep", 
        age:25
    },
    {
        name:"Sunita", 
        age:26
    },
    {
        name:"Vishal", 
        age:27

    },
    {
        name:"Vaishali", 
        age:28
    }
]

myArray_data.forEach( (item) => {
    // console.log(`Name : ${item.name}`);
} )