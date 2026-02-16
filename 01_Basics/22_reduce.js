const myNumbers = [1,2,3,4,5]

// const myNewNumber = myNumbers.reduce( (fistNum, secondNum) =>{
//     return fistNum * secondNum
// } )

const inisialvalue = 0
const myNewNumber = myNumbers.reduce( (firstvalue, secondvale)=> {
    // console.log(firstvalue, secondvale);
        return firstvalue + secondvale 
    }, 0)
// console.log(myNewNumber);

// We Can pass a normal function

function sumofnumber(accumulater, currentvalue){
    return accumulater + currentvalue
}

const after_normal_function = myNumbers.reduce( sumofnumber, 0)
console.log(after_normal_function);



const myarr = [
    {name: 'John', price : 100},
    {name: 'Jane', price : 200},
    {name: 'John', price : 300},
    {name: 'Jane', price : 400},
    {name: 'John', price : 300},

]

const totalval = myarr.filter( (item)=> item.name === 'John')
.reduce( (acc, curr) => {
    return acc + curr.price
},0)
// console.log(totalval);