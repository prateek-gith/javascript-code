let my_arr = [1,2,3,4,5]

// console.log(my_arr[3]);

// Method Of Array

// 1. push() - adds an element to the end of an array
my_arr.push(6)
// console.log(my_arr);

// 2. pop() - removes the last element of an array
my_arr.pop()
console.log(my_arr);

// 3. shift() - removes the first element of an array
my_arr.shift()
// console.log(my_arr);

// 4. unshift() - add element in 0 position
my_arr.unshift(9)
// console.log(my_arr);

// 5. includes() - return a boolean value, if given value is present in array then return true, otherwise false
// console.log(my_arr.includes(9));

// 6. indexof() - return the index of given value, if return -1 it mean value is not present in array
// console.log(my_arr.indexOf(9));

// .join() - 1. convert array into string, 2.if ve give any parameter then join with given parameter
// console.log(my_arr.join("-"));
// console.log(typeof my_arr.join("-"));



// diffrent between slice() and splice()

// slice(start_index, end_index) -> in the slice() do not change the original array, and start_index are include and end_index are exclude, slice copy the array with given range and do not change original array

let my_array = [1,2,3,4,5,6]
let my_slice_array = my_array.slice(1,4)
// console.log("A -> Slice Array", my_slice_array)
// console.log("After Slice Original Array", my_array)

// Splice(start_index, end_index) -> in the splice() it change the original array, start_index, end_index both are included, splice cut the array with given range and remainder array store in original array
let my_splice_array = my_array.splice(1,4)
// console.log("B -> Splice Array", my_splice_array)
// console.log("After Splice Original Array", my_array)

let fruits = ["apple", "orange", "banana", "grape"];
// Remove 1 element starting from index 2 (which is "banana")
// let removedItems = fruits.splice(2, 1); 
// removedItems will be ["banana"], fruits will be ["apple", "orange", "grape"]


// Combine the array 

let marval_heros = ["Thor","Captain America", "Iron Main"]
let indian_heros = ["Shaktiman", "Junior Ji", "Nagraj"]

// 1. it change the first original array and take second array as a element 
marval_heros.push(indian_heros)
// console.log(marval_heros);


// Using Concat function
let all_heros = marval_heros.concat(indian_heros)
// console.log(all_heros)

// Thats Call Spred , most common and widly use
// how many array we want to combine, we want to give as [...first_array, ...second_array, ...third_array ]
// basicalli, ...array -> it take all element one by one from array
let combined_heros = [...marval_heros, ...indian_heros]
// console.log(combined_heros)

// very or most critic situation
let anothr_array = [1,2,3,[4,5],6,[7,8,[9,0]]]
// then we want to this another array convert into single array
// then we use flat() function
let flat_array = anothr_array.flat(Infinity)
// console.log(flat_array)

// check this is array or not
// console.log(Array.isArray(flat_array))

// convert into array
let str = "prateek"
let array = Array.from(str)
// console.log(array)

// object/dictionery dose not convert into array, we can convert either key or value
let myobj = {
    name : "Prateek",
    age : 23,
    islogin : true
};
// convert into array of key
let keys = Object.keys(myobj)
// console.log(keys)
// convert into array of value
let values = Object.values(myobj)













// we can check any array that this array is ittrable/array or not array

/* 
function flatedarray(params) {

    result = []

    if (Array.isArray(params)){
        for (let i = 0; i < params.length; i++) {
            if (Array.isArray(params[i])){
                result = result.concat(flatedarray(params[i]))
                // result = [...result, ...flatedarray(params[i])]

            }
            else{
                result.push(params[i])
            }
        }
        return result
    }
    else{
        return "Not Array"
    }
    
}

let new_a = flatedarray(anothr_array)
console.log(new_a)

*/