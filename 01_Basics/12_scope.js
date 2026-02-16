const const_variable = "Prateek"
let let_variable = "Yadav"
var var_variable = "Prateek_Yadav"

if(true){
    const const_variable = "Shri"
    let let_variable = "Ram"
    var var_variable = "Shree_Ram"

    // console.log(const_variable, let_variable, var_variable);
    
}
// console.log(const_variable, let_variable, var_variable);


// In Function Inside The Function

function one(){
    const username = "Prateek"

    function two(){
        const website = "prateek.com"

        console.log(username); // we can access this variable because this is define in parent function
        console.log(website); // this is child function varible, do not access outside two()
    }

    console.log(username);
    // console.log(website); // we can't access this variable because this is define in child function

    two()
}

// one()


// We can define function Like 


//  this type function act like global scope we can call before initilization
console.log(addone(3,2));

function addone(num1,num2){
    return num1+num2
}



// in this type of function, we store in a variable
// But we can't call before initilization

// it give error because we call this function before initilization
// console.log(addtwo(4,5))

const addtwo = function (num1,num2){
    return num1+num2
}
// console.log(addtwo(4,5)) // always call after initilization