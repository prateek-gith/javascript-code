const emp_Id = 1234 
let emp_Name = "Hanuman"
var emp_Email = "hanuman@shriram.com"
emp_Password = "Hanuman@12"
let emp_state


console.table([emp_Id,emp_Name,emp_Email, emp_Password, emp_state])

// emp_Id = 5678 // This is not allowed because constant are never change
emp_Name = "Bajrang"
emp_Email = "bajrang@shriram.com"
emp_Password = "Bajrang@12"

console.table([emp_Id,emp_Name,emp_Email, emp_Password, emp_state])





/* 
Const : They are not changeble, once when declear and assign a value eg. const emp_Id = 1234 we naver change emp_Id
Let : They are changeble, once when declear and assign a value theay are block level scope
var : they are changeble to, but it's like global lavel scope and we can change 

eg. 
var a =10

for (var a=1; a<20; a++){
    console.log(a)
}

console.log(a) // 20

*/