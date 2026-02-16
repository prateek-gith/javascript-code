// Most Important Part Which Is Use In React

const course = {
    courseName : "Chai Or Code JavaScript",
    coursePrice : 999,
    courseTeacher : "Hitesh Chodhary"
}

// we can directly use as varible, from any given object key
// We can create object key as varibale using ->  const {My_Object_Key_Name} = My_Object
const {courseTeacher, coursePrice} = course
// console.log(courseTeacher);
// console.log(coursePrice);

// We can give own name 
// we can directly get the value from Object key and store in a variable using -> 
// const {My_Object_Key : Variable_Name} = My_Object
const {courseTeacher:instructor_c , coursePrice:price_c} = course
// console.log(instructor_c);


// for (let i=0; i<(Object.keys(course).length);i++){
//     console.log(Object.keys(course)[i] + " : " + Object.values(course)[i])
// }
