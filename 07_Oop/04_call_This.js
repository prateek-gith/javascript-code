function setUser(usernamev) {
    this.usernamev = usernamev
}

function userDetail(userName, userEmail, userPassword) {
    setUser.call(this, userName)
    this.userEmail= userEmail
    this.userPassword = userPassword
    
    return {userName, userEmail, userPassword}
}

const fisrUser = new userDetail('Prateek','prateekya23@gmail.com','prat123')

console.log(fisrUser)

console.log(userDetail('Prateek','prateekya23@gmail.com','prat123'))

// Using 'this' keyword function tread as a object
// console.log(Object.keys(fisrUser))