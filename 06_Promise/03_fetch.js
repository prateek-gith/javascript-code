const response = fetch('https://jsonplaceholder.typicode.com/users')

response.then( function(dta){
    return dta
} ).then((d)=>{
    console.log(d)
}).catch( function(err){
    console.log(err)
})