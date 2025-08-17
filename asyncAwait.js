// what is Async ?

const a = new Promise((resolve, reject) => {
    resolve("Promise Resolved Value")
})

// Always return a Promise
async function getData() {
    return a
}

const dataPromise = getData()  //p came into datapromise
// console.log(dataPromise);
// dataPromise.then((res) => console.log(res));
// its similar to a.then & result is resolve("Promise Resolved Value")

// ---------------------------------------------------------------------



// How We used to handle promises Before async await
const b = new Promise((resolve, reject) => {
    resolve("Promise Resolved Value Old Method")
})

function getDataold(params) {
    // Js Engine  will not wait for promise to be resolved
    b.then(res => console.log(res));
    console.log("Namaste JS");
}
// getDataold()


// What is Await ?
// Def => Await is a keyword that can only be used inside an Async Function.
// Async and await Combo is used to handle promises.
// How We used to handle promises with async await

const c = new Promise((resolve, reject) => {
    resolve("async await Promise Resolved Value")
})

// instead of doing c.then() we will use await c;
async function handlePromiseForC(params) {
    const val = await c;
    console.log(val);
}
// handlePromiseForC()


// ---------------------------------------------------------------------
// Deep  Dive Into Async / Await 
// Promise Take Some Time to Execut, It doesn't happen immediately. In this below ex. let fake delay
const d1 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise Resolved Value After some Time")
    },20000)
})
const d2 = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promise Resolved Value After some Time")
    },40000)
})
async function handlePromiseForD(params) {

    console.log("Hello World");
    
    // Js Engine was waiting for Promise to be resolved
    // Js not wait for anyone, Its Engine just  Appears to be waiting Actual it was not waiting, It Looks Like Engine is waiting but it's not waiting
    const val = await d1;
    console.log("Namaste!!, Async Await Engine Waits for Promise to be resolved 1 ");
    console.log(val);

    const val2 = await d2;
    console.log("Namaste!!, Async Await Engine Waits for Promise to be resolved 2 ");
    console.log(val2);
}
// handlePromiseForD()



// function getDataOldForD(params) {
//     // Js Engine  will not wait for promise to be resolved
//     d.then((res) => console.log(res));
//     console.log("Namaste, it doesn't wait here");
// }
// getDataOldForD()


const API_URL = "https://api.github.com/users/kamlesh077"

// how fetch works ?
    // fetch function is basically a promise when this promise is resolved, fetch returns a response object (readable stream) 
    // here fetch() & json() are promises
    // fetch() => Response.json() => result which is json value

async function handlePromiseForF(params) {

    // for error handling we use try catch 
    // this is new method
    try {
    const data = await fetch(API_URL) // its promise so we used await
    const jsonValue = await data.json() // its promise so we used await
    console.log(jsonValue);
    } catch (err) {
        console.log("error");
        console.log(err);
        
    }
  
    // similarly it can be written in Arrow function
    // fetch(API_URL).then(res => res.json()).then(res => console.log(res))
}
handlePromiseForF()


const ERROR_URL = "htFBD:/DFBub.com/users/kamlesh077"

// traditional way to handle error
// async function oldMethodOfError(params) {
//     const data = await fetch(ERROR_URL)
//     const jsonValue = await data.json()
//     console.log(jsonValue);
// }
// oldMethodOfError().catch( (err) => console.log(`ERROR url SAHI NAHI HAI`,err))


// INTERVIEW QUESTIONS
// what is async await ?
// Async is a keyword which is used with function & async functions are different thing.
// And await can be only used inside async functions

// Async await vs Promise.then/.catch
// async await is just a syntactic sugar on the top of then/catch 

// what is better ? 
// Async Await resolve promise chaining so this is better, new way
// Easier to read Improve readability of program

