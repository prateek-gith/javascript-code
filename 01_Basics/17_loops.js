// ------------------------- For Loops -----------------------------------------

for (let i=1; i<=10; i++){
    // console.log(i);
}
// Output: 1 2 3 4 5 6 7 8 9 10

for (let i=1; i<=10; i++){
    // console.log(i);
    for (let j=1; j<=10; j++){
        // console.log(`Value Of i is : ${i}, Value Of j is ${j}`);
    }
}

// Break And continue

for (let i = 1; i <=10; i++){
    if (i == 5) {
        // console.log("5 Is Dedect, We break The Loop or Go Outside The Loop");
        break
    }
    // console.log(`Value Of I Is : ${i}`);
}

for (let i = 1; i <=10; i++){
    if (i == 5) {
        // console.log("5 Is Dedect, We break only one (Fifth) itration and Continue The Loop");
        continue
    }
    // console.log(`Value Of I Is : ${i}`);
}



// ---------------------------------- While Loop ------------------------------


let i = 1;
while (i <=10){
    // console.log(i);
    i++;
}

let myArr = ["Sunita", "Kuldeep","Prateek", "Vishal", "vaishali"]

let index = 0
while (index < myArr.length){
    // console.log(myArr[index]);
    index ++
}

// ---------------------------- do while loop -----------------------

let score = 100

do{
    console.log(`Score Is ${score}`);
    score ++
}while(score<120)
    
// Do while loop run atleast one time after run one time it check the given condition

do {
    console.log(`Value Of Score is ${score}`);
}while(score<100)



