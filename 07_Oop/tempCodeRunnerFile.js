const my_arr = ["prateek", 'vishal']

const my_obj = {
    'name': 'prateek',
    'age' : '25',

    getData : function(){
        console.log(`Your Name : ${this.name}, Age : ${this.age}`)
    }
}

// we can create a protoype for all object, array,object,function, function
Object.prototype.customPrototype = function(){
    console.log('I am custom prototype for all object, array, object, function, String')
}

Array.prototype.arrayCustomPrototype = function(){
    console.log('I am accessible only in only Array')
}

// my_obj.customPrototype()
// my_arr.customPrototype()
// my_arr.arrayCustomPrototype()


// inheritance proto

const parent = {
    'parentName' : 'late. RajaRam yadav',
}

const child = {
    'childName' : 'Mr. Kuldeep Yadav',

    // We inherit the property of Parent object
    __proto__ : parent
}

const grandChild = {
    'grandChildName' : 'Prateek Yadav'
}

grandChild.__proto__ = parent

const newUser = {
    'newUserName' : 'Vishal Yadav'
}
// modern
Object.setPrototypeOf(newUser, grandChild)



// we can call the property of parent from child because child inherit the parent property
console.log(child.parentName)

// we can't access the child proprty because parent not inherit the child property
// console.log(parent.childName)

console.log(grandChild.parentName)
console.log(newUser.grandChildName)
console.log(newUser.newUserName)



const mystr = "Prateek Yadav   "

String.prototype.truLength = function(){
    return this.length - this.trim().length
}


console.log(mystr.length)
console.log(mystr.truLength())