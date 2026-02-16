"use strict" // treat all JS code as newer version

// alert("This Is Use Only Browser Not in Nodejs")

/* 
N -> Numbers
N -> Null
S -> String 
S -> Symbole
B -> Boolean
B -> BigInt
U -> undefine
*/

let emp_id = 123
let emp_name = "Rahul"
let emp_loggedin = true
let status = null
let emp_salary;

// console.table([typeof emp_id, typeof emp_name, typeof emp_loggedin, typeof status, typeof emp_salary]);


// let a=10
// let b= a>10?"prateek":"yadav"
// console.log(b);



// Primitive Data Type
/* 
1. They are not Changeble (Immutable)
2. in the memory when we copy the same value (pri_data_copy = pri_data) then give copy of value that is the reson when we change the pri_data_copy then do not change the original (pri_data)
3. They are passed by value
*/


let pri_data = 10
let pri_data_copy = pri_data
console.log(pri_data_copy);
pri_data_copy = 20
console.log(pri_data_copy,pri_data);


// Non Primitive
/* 

1. They are Changeble (Mutable)
2. in the memory when we copy the same value (non_pri_data_copy_2 = non_pri_data_2) then it pass the reference of (non_pri_data_2) original data
3. They are passed by reference
*/
let non_pri_data_2 = [1,2,3,4]
let non_pri_data_copy_2 = non_pri_data_2
console.log(non_pri_data_copy_2);
non_pri_data_copy_2[2] = 33
console.log(non_pri_data_2);