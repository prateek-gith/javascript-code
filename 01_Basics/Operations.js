console.log( 1 + "2");
console.log( "1" + 2);
console.log( 1 + 2 + "2" + 2);
console.log( "1"+ 2 + 2);

console.log("" + 1);
console.log(true + 1);
console.log(true + true);


// ------------ Comparision ------------

console.log("1" == 1);
console.log("2" > 1);


console.log(null > 0); 
console.log(null == 0)
console.log(null >= 0)
// In the Null, Comparision(>,<,>=,<=) treat deferentlly and equality ( == ) treat diffrently
// In the comparision (>,<,>=,<=) in this case javascritp convert null into 0
// but in the equality check JS not convert null into 0 


console.log(undefined > 0);
console.log(undefined == 0);
console.log(undefined >= 0);
console.log(undefined <= 0);

//  === 
console.log(undefined === undefined);
console.log(null === null);
// In the strict equality check (===) JS treat both null and undefined as same
console.log("2" === 2);



