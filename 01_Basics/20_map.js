// Map is array specific loop

/* syntax :

    myarra.map( (items)=> {
        // code to be executed
        return You_Wnat_To
        } );

*/

// When We Want To Perform Some Operations In Array 
// eg. array = [1,2,3,4,5] we want to add 10 in every element and return a new array

// We use callback function
const numbers = [1,2,3,4,5]
// const newNumbers = numbers.map((item) => {
//     // return item + 10;
//     return item * item
// });


// We want to pass function 

function squreNumber(number){
    return number * number
}

// const newNumbers = numbers.map(squreNumber)


// We Can use more than one map function

const newNumbers = numbers
.map( (item) => {return item + 1} )
.map( (item) => {return item*item})


// console.log(newNumbers);
