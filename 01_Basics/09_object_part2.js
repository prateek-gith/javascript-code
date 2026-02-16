// we can use nested object inside any object

const firstUser = {
    email : "firstuser@gmail.com",
    fullName : {
        username : {
            firstName : "Prateek",
            lastName : "Yadav",
        }
    }
}

// console.log(firstUser.fullName.username.firstName);

// Combine the tow or more object

const obj1={1:"A",2:"B"}
const obj2={3:"C",4:"D"}

// type 1
// console.log({...obj1,...obj2});

// type 2
// it is nessery to give a {}, in start, because all copied value store in start {}, if we not give a {} obj then it change the first given object
// console.log(Object.assign({},obj1,obj2));
// console.log(obj1);


// When We check any key is present  or not in object , retun value is true or false
console.log(obj1.hasOwnProperty("1"));





