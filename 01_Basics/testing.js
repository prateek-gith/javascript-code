// var a = 10

// for (var a=1; a<20; a++){
//     console.log(a)
// }

// console.log("last",a)


let arr_1 = [1,2,3]
let arr_2 = [4,5,6]
// let arr_3 = [...arr_1, ...arr_2]
// result = [...result, ...flatedarray(params[i])]

// shortcut of if else or one line of if else

// let a = 10
// let b = a>=10?"prateek":"yadav";
// console.log(b);


// for (let i=1; i<=5; i++){
//     let space = ""
//     for (let k=1 ; k<=5-i; k++){
//         space = space + " "
//     }

//     for (let j=1; j<=(2*i)- 1; j++){
//         space = space + "*"

//     }
//     console.log(space )
// }


let myobj1 = {
    'IN' : 'India',
    'USA' : 'United State Of America',
    'UK' : 'United Kingdom',
    'Australia' : 'Australia',
    'IN' : 'India',
}

// console.log(muobj1)

for (const [key, value] of Object.entries(myobj1)) {
    console.log(key, value);
    
}