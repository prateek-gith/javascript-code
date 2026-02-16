function user(name, email, pass){
    name_user = name
    email_user = email
    pass_user = pass
    
    function username(name_user){
        console.log(name_user)
    }

    return username
}

const first = user('prateek', 'prateekya23@gmail.com', '1234')
const second = user('vishal', 'vishalya23@gmail.com', '0987')

// first.username()
console.log(second)