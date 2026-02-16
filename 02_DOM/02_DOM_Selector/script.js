// const bgBlackDiv = document.querySelector('.bg-black');

// bgBlackDiv.style.backgroundColor = "red";


const selectById = document.getElementById('title')

/*
    we can select using class
    1. it return HTMLCollection Of class (all class which name is bg-black, return as array but not array)
    3. for perform some array we need to convert this HTML collection into array using Array.from(selectById)

*/

const selectByclassName = document.getElementsByClassName('heading')

// const convertIntoArray = Array.from(selectByclassName)
// convertIntoArray.forEach( (item)=>{
//     item.style.color = "orange"
// } )




/*
    we can select element Using ->  document.querySelector('.CLASS_NAME')
    1. class_name must with '.' eg. ".heading", if we select using id then id must with '#' eg. '#title'
    2. it return only one element which is find first in DOM Tree
*/

const selectByQuerySelectorClass = document.querySelector('.heading')
const selectByQuerySelectorId = document.querySelector('#title')
const selectByQuerySelectorTag = document.querySelector('h1')
const selectByQuerySelectorInput = document.querySelector('input["password"]')





/*  We Can Select Elemnt Using  ->  document.querySelectorAll('.heading')
    1. class_name must with '.' eg. ".heading"
    2. it return nodelist (all element in which is find in DOM Tree) , it's look like array but it is not similer to the array
        in this nodelist foreach function is by default exsist
*/

const selectByquerySelectorAllClass = document.querySelectorAll('.heading')
const selectByquerySelectorAllTag = document.querySelectorAll('h1')

// selectByquerySelectorAllClass.forEach( (heading)=> {
//     heading.style.color = 'red'
// } )





// we can get attribute of selected element

// console.log(selectById.className)
// console.log(selectById.id)
// console.log(selectById.getAttribute('id'))
// console.log(selectById.getAttribute('class'))

// but it remove the previous class if we want to both class are still then give both class
// console.og(selectById.setAttribute('class', 'previous-class new-class'))



// We can change the style 
// syntax : SELECT_ELEMENT.style.PROPERTY = 'VALUE'

// selectById.style.color = "red"

// we can get inner text of selected element

// it return the all text inside the selected element, if for some reson we have a tag with "dispaly:hidden;" then it return the all the text which is hidden or not visible in UI/UX
// console.log(selectById.textContent) 

// it include html tag also, when we want to get/change with HTML tag then we use it
// console.log(selectById.innerHTML) 

// it return the text which is visible in UI/UX from selected element, if any text inside the tag an inside the it will be return also
// console.log(selectById.innerText)



