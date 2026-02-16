// Filter is array specific loop

// When we want to give any condition on array, according to condition return me a new array
// Filter is used to filter out the unwanted data from the array
// eg. i have a array = [1,2,3,4,5,6,7,8,9,10] then we want return only >5 value from array

/*

syntax : 

const New_Variable_Name = Array.filter(()=>{
    // condition
    // return value
})

*/


const numbers = [1, 2, 3, 4, 5, 6]

const greaterThanFive = numbers.filter((number) => {
    return number>=5;
});

// console.log(greaterThanFive);

// We can pass the simple function instead of callback function 

function greaterThanFiveFunction(number){
  return number>=5
}

const filterWithNormalFunction = greaterThanFive.filter( greaterThanFiveFunction )
console.log(filterWithNormalFunction)


const books = [
  {
    Book_Name: "Adventures of the Mind",
    Book_Title: "Unlocking Creativity",
    Book_Type: "english",
    Publish_Date: "2021-05-14",
    addition: "2nd"
  },
  {
    Book_Name: "गणित की दुनिया",
    Book_Title: "आधुनिक गणित",
    Book_Type: "math",
    Publish_Date: "2020-08-10",
    addition: "1st"
  },
  {
    Book_Name: "History Revealed",
    Book_Title: "Ancient Civilizations",
    Book_Type: "history",
    Publish_Date: "2019-03-22",
    addition: "3rd"
  },
  {
    Book_Name: "Thoughts in Motion",
    Book_Title: "Daily English Essays",
    Book_Type: "english",
    Publish_Date: "2023-07-01",
    addition: "4th"
  },
  {
    Book_Name: "भारत का इतिहास",
    Book_Title: "स्वतंत्रता संग्राम",
    Book_Type: "history",
    Publish_Date: "2018-11-30",
    addition: "5th"
  },
  {
    Book_Name: "Math Mania",
    Book_Title: "Fun with Numbers",
    Book_Type: "math",
    Publish_Date: "2022-04-17",
    addition: "2nd"
  },
  {
    Book_Name: "Hindi Sahitya",
    Book_Title: "कविता संग्रह",
    Book_Type: "hindi",
    Publish_Date: "2020-02-09",
    addition: "3rd"
  },
  {
    Book_Name: "Speak Easy",
    Book_Title: "Basic Spoken English",
    Book_Type: "english",
    Publish_Date: "2021-12-25",
    addition: "1st"
  },
  {
    Book_Name: "इतिहास की झलक",
    Book_Title: "मुग़ल काल",
    Book_Type: "history",
    Publish_Date: "2017-06-05",
    addition: "6th"
  },
  {
    Book_Name: "गणित सूत्र",
    Book_Title: "तेज गणना के तरीके",
    Book_Type: "math",
    Publish_Date: "2024-01-18",
    addition: "1st"
  }
];

const books_with_1st_addition = books.filter( (item) => {
    return item.addition === "1st";
} )

// console.log(books_with_1st_addition);

const maths_books = books.filter( (item)=> item.Book_Type === 'math')
// console.log(maths_books);

const filter_date = books.filter( (item)=> {
    return item.Publish_Date >= '2022-01-01'
} )

// console.log(filter_date);
