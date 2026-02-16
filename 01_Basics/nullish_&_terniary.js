// Nullish Coalescing Operator (??)
// its work on only undefine and null value

// eg. Some time when we fetch data from DATABASE or any API Then vale get null/undefine 
// in this situation we want to assing other value or work with null/undefine

// syntax :  let/const Variable_Name = Fetch_Value ?? other_query_for_fetch_value_OR_assign_a_Value


// let variable1;
// console.log(variable1 ?? "I am a default value");

// In this situation,  if value is undefine then assign 10 in variable1
// variable1 = undefined ?? 10
// console.log(variable1); // 10

// in this situation if value is null then assign 10 in variable 1
// variable1 = null ?? 10
// console.log(variable1); // 10


// Terniary Operator -> it same like if and else  -> one line code of if else 
// syntax :  condition ? value_if_true : value_if_false

let userName = "Prateek"
let greeting = userName ? `Hello, ${userName}` : "Hello, Guest";
console.log(greeting); // Hello, Prateek