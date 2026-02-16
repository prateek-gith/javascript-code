// Usualli Data Start From 01-01-1970
// Mean data calculate from 01-01-1970 and give us in miliseconds
// So we need to convert it to Date Object

let myDate = new Date()
// console.log(myDate); 
// 2025-06-04T12:49:53.099Z

// We can convert date into string
// console.log(myDate.toString()); 
// Wed Jun 04 2025 18:21:07 GMT+0530 (India Standard Time)


// console.log(myDate.toLocaleString()); 
// 4/6/2025, 6:23:01 pm

// console.log(myDate.toISOString()); 
// 2025-06-04T12:53:50.542Z

// console.log(myDate.toDateString()); 
// Wed Jun 04 2025

// console.log(myDate.toTimeString());
// 19:11:15 GMT+0530 (India Standard Time)

// we can create own date
let myDate1 = new Date('2025-06-04')
// console.log(myDate1.toLocaleString());
// console.log(myDate1.toDateString());

// Time Stamp
let myTimeStamp = Date.now()
// console.log(myTimeStamp);
// 1749045109697 give in milisecond from 01-01-1970

let date_is = new Date()
// console.log(date_is.getDate());
// console.log(date_is.getMonth());
// console.log(date_is.getFullYear());
// console.log(date_is.getHours());
// console.log(date_is.getMinutes());
// console.log(date_is.getSeconds());
// console.log(date_is.getMilliseconds());
// console.log(`${date_is.getDate()}-${(date_is.getMonth()+1)}-${date_is.getFullYear()} : ${date_is.getHours()}-${date_is.getMinutes()}-${date_is.getSeconds()}-${date_is.getMilliseconds()} ${date_is.getDay()}`);


// Impotant

let customization_date = date_is.toLocaleString('default',{
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    weekday : "long"
})

console.log(customization_date);


