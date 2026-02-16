console.log(a)
console.log(b)
myfunction()

let a=9;
var b=9;
function myfunction(){
    console.log("my name is prateek yadav");
}


/*

🧠 Behind the scenes (how JavaScript reads it):
var b = 20; is hoisted like this:


var b;         // Declaration is hoisted
console.log(b); // undefined
b = 20;        // Assignment happens here
let a = 10; is also hoisted, but into a "Temporal Dead Zone" (TDZ):


// a is hoisted to the top in TDZ
console.log(a); // ❌ ReferenceError: Cannot access 'a' before initialization
let a = 10;     // Initialization

*/