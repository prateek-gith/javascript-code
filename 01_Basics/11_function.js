function add_two_number(number1, number2){
    return number1+number2
}

const result = add_two_number(4,5)
// console.log(result);


function add_two_number_print(n1,n2) {
    console.log(n1+n2);    
}

// add_two_number_print(9,4)

// When we don't know how many argument receive when function caling
// eg. add_two_number(argmt1, argmt2, argmt3,..........argmnt_infinite)



// ...parameter -> it take all argument and combine in a array
// thats call rest or spred 
function with_multiple_argument(...num){
    return num
}

// console.log(with_multiple_argument(100))
// console.log(with_multiple_argument(100,200))
// console.log(with_multiple_argument(100,200,300))


// we can pass a object

function take_object_function(getobject){
    return `Name is : ${getobject.name}, Age is ${getobject.age}`
}

const myobj1 = {
    name : "Prateek",
    age : 24
}

// console.log(take_object_function(myobj1))

// We Can Take Array

function take_array_function(getarray){
    return getarray[2]
}
const myarr = [100,200,300,400]

console.log(take_array_function(myarr));

// console.log(abc);

