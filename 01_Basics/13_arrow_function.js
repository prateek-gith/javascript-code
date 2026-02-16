// We discuss about "this" 
// when we console.log(this) then, in the node environment it return empty but when we call in browser then it return many 

// console.log(this)

// basically "this" use for object and class
// "This" use for current context

const obj1 = {
    username : "Prateek",
    age : 24,
    weclome_message : function(){
        console.log(`${this.username}, Welcome Sir`);
        
    }
}

// obj1.weclome_message()


// This Not use for function, like arrow function, simple function
function firstFunction(){
    let name = "Prateek Yadav"
    // console.log(this.name); // it reurn undefine 
    console.log(this);
    
}

// firstFunction()

// Arrow Function

// console.log(myArrowFunction(4,5)); // we can't call before initilization
const myArrowFunction = (num1,num2)=>{
    // console.log(this);
    return num1+num2
}

// console.log(myArrowFunction(4,5));

// one line arrow function
// When we use one line of arrow function then we do not neen to use return keyword
const myArrowTwo = (num1,num2) => num1 + num2;
// const myArrowTwo = (num1,num2) => (num1 + num2);

// console.log(myArrowTwo(4,2));


// We can return object in arrow function
const myArrowReturnObject = ()=> ({name : "Prateek"})
console.log(myArrowReturnObject());


const my_new_obj = (prateek_element)

console.log(my_new_obj, typeof my_new_obj)