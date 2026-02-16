// Singleton -> when we ceate using constructure 
// Object.create()


// Object literals
// we can ue symbol in object
const mysymbol = Symbol("My First Symbole")
const user = {
    name: 'John',
    "full name" : "john macarty",
    [mysymbol]: "My First Symbol", //when use symbol in the object we can give in [] that define it's symbole
    age: 30,
    city: 'New York',
    mysymbol : "This iS Normal String", // this is not a symbole this is a normal sring
}
// this is not use because when we give any key like "full name" then we never access this key or value
// console.log(user.name); 
// console.log(user["city"]);

// console.log(user[mysymbol]); // for symbol we can use [key] not like string
// console.log(user["mysymbol"]); // but in the simple way we use ["key"] for not symbol

// we can change any value in object
user.name = "Johny";
// console.log(user.name);

// we can add new key and value in object
user.country = "USA";
// console.log(user.country);

// we can freez the object, mean no changes in object
// Object.freeze(user);

// user.name = "Johny Johny";
// console.log(user.name);


// we can define anything inside the object, like, array,string,boolean,oject,function
user.myfunction = function(){
    console.log("Hello, I am a function");
}

// console.log(user.myfunction) // it return the reference of object
// user.myfunction(); // it call the function and print the message

user.anotherFunction = function(){
    console.log(`Hello, I am another function ${this["full name"]}`);
}
user.anotherFunction(); // it call the function and print the name of current object




// console.log(user);




const userKey = Object.keys(user)
console.log(userKey); // it return the array of keys of object

const userValue = Object.values(user)
console.log(userValue); // it return the array of values of object