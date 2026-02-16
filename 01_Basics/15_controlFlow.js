// IF ELSE

let age = 20

/* 

if (age < 10){
    console.log("Age Is Less Then 5 ");
}else if (age < 15){
    console.log("Age Is Less Then 10");
}else{
    console.log("Age Is Greater Then 15");
}

*/

/*

let userLoggedIn = false
let debitCard = true
let userUpi = false

if (userLoggedIn && (debitCard || userUpi)){
    console.log("You Can Make Payment");
}else{
    console.log("You Can't Make Payment");
}

*/


// SWITCH CASE

const months = 3
switch (months) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("February");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    case 6:
        console.log("June");
        break;
    case 7:
        console.log("July");
        break;
    case 8:
        console.log("August");
        break;
    case 9:
        console.log("September");
        break;
    case 10:
        console.log("October");
        break;
    case 11:
        console.log("November");
        break;
    case 12:
        console.log("December");
        break;
    default:
        console.log("Invalid Month");
        break;
}