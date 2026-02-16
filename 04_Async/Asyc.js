
// Synchronous vs Asynchronous JavaScript

// Understanding how JavaScript handles **synchronous** and **asynchronous** code execution is key for mastering event-driven, non-blocking programming.


// Synchronous JavaScript


// - Code is executed 'line-by-line', top to bottom.
// - Blocking in nature: 'one task must finish before the next starts'.
// - Stored in 'Call Stack', processed one by one.




// javascrip code

console.log("Start");

setTimeout(() => {
    console.log("Inside async function");
}, 2000);

console.log("End");


/* 
    +-----------------------+
    | console.log("Start")  |
    +-----------------------+
            ↓
    +-----------------------+
    | setTimeout(...)       | ← Moved to Web API
    +-----------------------+
            ↓
    +-----------------------+
    | console.log("End")    |
    +-----------------------+

    // After 2s → Callback Queue → Event Loop → Call Stack
    +-----------------------------+
    | console.log("Inside async")|
    +-----------------------------+





    +---------- js Engine ------------+                                 +----------------------+
    | +----------+      ++----------+ |                            +--> |  High Preority Queue |-------> fetch()---+
    | |          |      |           | |       +-----------------+  |    +----------------------+                   |
    | |          |      |  feth() --|-|-----> |                 |  |                                               |
    | |    H     |      | timeout()-|-|---->  |    Web API      |--                                                |
    | |    E     |      |   func()  | |       |                 |  |    +-----------------+                        | FIRST API RUN
    | |    A     |      |   func()  | |       +-----------------+  +--> | Register Queue  |--> timeout()           |
    | |    P     |      |   func()  | |                                 +-----------------+    interval()          |
    | |    P     |      |   Global  | |       +----------------------+            |                                |
    | +----------+      +-----------+ | <--<< | CB(), CB()           |  <---------+                                |
    |                    call stack   |       +----------------------+                                             |
    +---------------------------------+                                                                            |
                              |                 +------------------------+                                         |
                              +-----------  <<< | Callback(), callback() |       <-------------------------------- +
                                                +------------------------+



*/  
