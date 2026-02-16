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
    return this.length =  this.trim().length
}


console.log(mystr.length)
console.log(mystr.truLength())





/*

in Js Everything is object 
for that a concept come "prototype inheritance"
mean we can access the property of object thats call prototype 
if property present in object (array [], object {}, functions  ) then return the value of property otherwise go to the deep or go the "Object" and search property present or not as so on...... till property value == null

yani jb hm kisi bhi object ki property yani eg. my_arry = [1,2,3,4] , my_arry.length() ko fetch krna chahte to sbse phle vo dekhta h ki my_arry kis type ka object h eg Array to vah Array ki property me dekhta h ki "length" prototype h ya nhi yadi h to return kr do nhi h to fir "Object" jo ki main h uski property me "length" hai yadi hai to fir return kr do agar yaha pr bhi nhi h to error de do

*/