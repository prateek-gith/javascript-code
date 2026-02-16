const myPromise = new Promise( function(resolve, reject){
    setTimeout( function(){
        let error = false
        if (!error){
            resolve({'lastName': 'Yadav', 'gender':'Male'})
        }
        else{
            reject({'Error': 'This Is Error'})
        }
    }, 1000 )
});


async function myAsncFunction() {
    try {
        const response = await myPromise;
        console.log(response);
    } catch (error) {
        console.log(error)
    }
}

// myAsncFunction()



// example 2

async function getUserData(params) {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}

// getUserData()
