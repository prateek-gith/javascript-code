// For Loop
// simply we can ittret any object like, array, object, string and etc.
// it will iterate over each element of the object and execute the code inside the loop for each element
// it auto dedect how many element in object, where end the loop, how to encrement 
// for off loop besicaly array spesific

let myArr = [1,2,3,4,5]

// for (const i of myArr) {
//     console.log(i);
// }

// Maps Keyword
// we can declear using map constructor or class
// its same as object but use only unique value

const myMap = new Map()
myMap.set('key1', 'value1')
myMap.set('key2', 'value2')
myMap.set('key3', 'value3')
// myMap.set('key3', 'val3') // when we use then it automatic update key3 value becaue key always unique

// console.log(myMap)
// we can get value using key
// console.log(myMap.get('key1'))

// we can get all key using keys() method
// console.log(myMap.keys())

// we can get all value using values() method
// console.log(myMap.values())

for (const [key,value] of myMap) {
    // console.log(key,value)
}

// we can't use for off loop directly in object, because object are not directly ittrable
let myobj1 = {
    'IN' : 'India',
    'USA' : 'United State Of America',
}

for (const [key, value] of Object.entries(myobj1)) {
    // console.log(key, value);
}


// for in loop
// it is object spesific loop
// it return every oject key as a element

// Note -> 1. it's not work on map

let object1 = {
    'in' : 'india',
    'usa' : 'united state of america',
    'china' : 'china', 
}

for (const key in object1) {
    console.log(key, object1[key]);
}
