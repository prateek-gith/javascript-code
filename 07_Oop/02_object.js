// in the javaScript Everything Is Object including function

function multiplyByFive(number){
    this.number = number
    return number * 5;
}

// we can treat as a object 
// multiplyByFive.power = 2

// console.log(multiplyByFive(5))
// console.log(multiplyByFive.power)
// console.log(multiplyByFive.prototype)


// we can simply crate a function 
function newUser(num){
    // this define a current context value this is usefull for create prototype of function
    this.num = num
    return this.num*5
}

// we can create a own protype of function that take a function
newUser.prototype.increment = function(){    
    // this use for current context, eg. we can call function or prototype with multiple value the how protype take current value or working on current value
    this.num++
}

newUser.prototype.printMe = function(){
    console.log(this.num)
}



// we can call the function in simple way
console.log(newUser(5))

// we create a intance of newUser function and use "new" keyword which is create a line or a newely object 
const firstInstance = new newUser(10)

// console.log(firstInstance)

// we can call the prototype 
firstInstance.increment()
firstInstance.printMe()

/*
    1. A new object is created -> the 'new' keyword initiates the creation of new javaScript Object
    2. A protype is linked -> the newly create obeject gets linked to the prototype property of constructor function. this mean that it has access to the properties and method defined on the constructor's prototype
    3. the constructor is called -> the constructor function is called with the specified argument and this is bond to the newly created object. if no explicit return value is specified from the constructor/ javaScript assumes this.

*/