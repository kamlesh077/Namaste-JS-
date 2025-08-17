// "use strict";

// It is global scope/space
//  this in global space 
// this keyword in global space will always have a value of globalOject
// console.log(this);
// return window in browser
// return global in node.js, etc something else in other env.


// It is functional scope
// this inside a function
// in strict mode value of this -> undefined
function x(params) {
    // if you are inside the function the value depends on strict / non strict mode
    console.log(this)
}

// this inside  non-strict mode - (this substitution)   
// If the value of this keyword is undefined or null then this keyword will be replaced with globalObject only in non strict mode

// IMPORTANT: this value depends on how the function is called (window)
// x(); // undefined (strict mode)
// window.x() //window


// this value inside a object's method
// If you will make a function as a part of an object then it is known as METHOD
const obj = {
    a: 10,
    x: function (params) {  // this is a Method 
        console.log(this.a);  // this.a means it's reffered to obj itself  so it is aka (obj.a)
    }
};
// obj.x()


// call apply bind methods (sharing methods)
const student = {
    firstname: "Kamlesh",
    lastname: "Choudhary",
    printName: function () {
        console.log(this); // this is reffered to student object
        // console.log(this.firstname);  // kamlesh
        console.log(this.firstname + " " + this.lastname);
    }
}
student.printName()

const student2 = {
    firstname: "Sangita",
    lastname: "Choudhary",
}

// here I am overwriting this keyword of student to student2, 
// function borrowing
// CALL
student.printName.call(student2)  // value of this= student2

// use this methood to reuse functions Most USED 
// first parameter will always be the reference to this(Obj) variable & later can be passed as parameter to function
let printFullName= function (hometown, state) {
        console.log(this.firstname + " " + this.lastname + " from " + hometown + " " + state);
    }
    printFullName.call(student,"Dabli","Rajasthan")
    printFullName.call(student2,"Pune","Maharashtra")

// APPLY It takes second args as a array of list 
printFullName.apply(student, ["Pune", "Maharashtra"])

// BIND
// bind gives you the copy which can be invoked later
let printMyName = printFullName.bind(student,"Pune", "Maharashtra")
console.log(printMyName);
printMyName()

console.log("------------------------------------");


// this inside arrow function
const Obj = {
    a: 20,
    x: () => {
        // in arrow function this behaves like this is present ib global Space
        // It will take the value of Global Object
        //Enclosed in lexical Context
        console.log(this.a); 
    }
}
Obj.x()
/**
// wherever we see arrow function the value of this will be where the arrow function is lexically enclosed
eg: global space {
    the value of arrow function will be window  
}
eg: global space {
    let a = 10
    function x(){
        the value of arrow function will be window (a) 
    }
}
 */

// this inside nested arrow function
const Obj2 = {
    a: 30,
    x: function () {
        // enclosing lexical context
        const y = () => {
            console.log(this);
        }
        y()
    },
}

Obj2.x()  


// this inside DOM element => reference to the Html element
// <button onclick="alert(this)">Click Me </button>

// this inside class, constructor and 
// COMING UP............