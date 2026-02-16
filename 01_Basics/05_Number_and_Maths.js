// simple Way to define number
let score = 100
// console.log(score);


// using object or class
let balance = new Number(100)
// console.log(balance);

// when we want to decide that after . how much value are get
// Most widly use when we make e-commerce or banking application
// console.log(balance.toFixed(2));


// presison Value
/*  it's work : toPrecision(value) -> we define a value which is represent that how much value you want from original value, eg. original_value = 100.678 and original_value.toPrecision(3), that we say that give me start 3 value form original_value so result is 101, 
eg. original_value = 100.678 and original_value.toPrecision(2), then retuen 2 value from starting remainder value show as exponencial result is 10+e2
*/
let newNumber = 100.678
// console.log(newNumber.toPrecision(3));


let rupees = 1000000
// console.log(rupees.toLocaleString('en-IN'));




// ------------------------ Maths ------------------------------

// Use In Browser For See or Run The Method Of Maths
// console.log(Math);

// Absulate value , mean convert negative value to positive value
// console.log(Math.abs(-100));

// When We Want To Round Off Value
// console.log(Math.round(100.678)); //Default

// when we want to Round always upper
// console.log(Math.ceil(100.2));

// When we want to floor value
// console.log(Math.floor(100.2));

// when we want to underoot of any value
// console.log(Math.sqrt(10));

// When we want to power of any vale
// console.log(Math.pow(10,2));

// Max value from array

let arr = [8,2,5,6,1,9]
// console.log(Math.max(...arr)); // spread operator use for get all value from array and pass in

// When We want to a random value between 1 to 100
let random_number = Math.random()
let max_value = 5
let min_value = 1

let val = max_value - min_value + 1
let rand = Math.floor(random_number * val)

console.log(`Random number : ${random_number}\nMax : ${max_value}\nMin : ${min_value}\nRndom Floor : ${rand}\nValue : ${val}`);


console.log((rand) + min_value)
// console.log(Math.floor(Math.random() * (max_value - min_value + 1)) + min_value);



