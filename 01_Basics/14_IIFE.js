// IIFE - > IMMEDIATELY INVOKED FUNCTION EXPRESSION (IIFE)


//  Named IIFE
(function hello(){
    console.log("Hello, World!");
})();

// Simple or arrow IIFE

(()=>{
    console.log("Hello, World! TWO");
})();


// When We Want To Pass Argument
(function chai(chaiName){
    console.log(`Hello, ${chaiName}`);
})("Masala Chai");