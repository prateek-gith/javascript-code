const user_data_localstorage = localStorage.getItem('User_Data')
const user_Data = JSON.parse(user_data_localstorage)??[]

// console.log(user_Data)

const my_forms = document.querySelector('form')
// let my_arry_data = []

my_forms.addEventListener('submit', (event)=>{
    event.preventDefault()
    let my_title = document.getElementById('list_title')
    let my_des = document.getElementById('List_description')
    let my_date_time = document.getElementById('list_date')

    let my_obj = {
        title : `${my_title.value}`,
        description : `${my_des.value}`,
        date : `${my_date_time.value}`
    }
    user_Data.push(my_obj)
    localStorage.setItem('User_Data', JSON.stringify(user_Data))


    
})


user_Data.forEach((element, index) => {
    let my_div_ul = document.getElementById('my_ul')
    let new_li = document.createElement('li')
    new_li.setAttribute('classs', 'myli')
    let my_h4 = document.createElement('h4')
    let my_span = document.createElement('span')
    let my_span_2 = document.createElement('span')
    let my_checkbox = document.createElement('input')
    my_checkbox.type = 'checkbox'
    my_checkbox.value = `checkbox`
    my_checkbox.id = `checkbox-${index+1}`

    my_h4.innerText = element.title
    my_span.innerText = element.description
    my_span_2.innerText = element.date
    

    new_li.appendChild(my_h4)
    new_li.appendChild(my_span)
    new_li.appendChild(my_span_2)
    new_li.appendChild(my_checkbox)

    my_div_ul.appendChild(new_li)
    
});
