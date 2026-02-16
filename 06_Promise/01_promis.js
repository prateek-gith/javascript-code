// creation of Promises
const fristPromise = new Promise( function(resolve, reject){
    // do an async task, eg. DB calls, API call, Network Calls, Cryptography
    
    setTimeout( function(){
        console.log('Data Receive')
        resolve()
    }, 1000 )
} )

// consumptions of promise
fristPromise.then( function(){
    console.log('Data Processed')
} )

// type 2

new Promise(function (resolve, reject) {
    setTimeout(function(){
        console.log('ASYNC task-2')
        resolve()
    }, 1000)
}).then( function(){
    console.log('ASYNC task-2 done')
})


// type 3

const thirdPromise = new Promise( function(resolve, reject){
    setTimeout( function(){
        resolve({'name':'Prateek', 'age':'24'})
    },1000)
})

thirdPromise.then(function(data){
    console.log(data)
})

// type 4

const fourthPromise = new Promise( function(resolve, reject){
    setTimeout( function(){
        let error = false
        if (!error){
            resolve({'lastName': 'Yadav', 'gender':'Male'})
        }
        else{
            reject({'Error': 'This Is Error'})
        }
    }, 1000 )
})

fourthPromise.then( function(resData){
    console.log(resData)
    return resData.lastName
}).then(function(userLastName){
    console.log(userLastName)
}).catch( function(rejData){
    console.log(rejData)
} )