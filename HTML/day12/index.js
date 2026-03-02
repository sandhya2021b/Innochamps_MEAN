//FIFO & LIFO
//Execution context & Call Stack ------------ LIFO

function a(){
    console.log("A");
}
function b(){
    a();
    console.log("B");
}

b();

function login(){
    authenticate();
    loadProfile();
}

function authenticate(){
    console.log("Authenticating.......");
}

function loadProfile(){
    console.log("Profile Loaded");
}

login();

console.log("....................................");

// Hoisting

console.log(x);
var x = 10;
console.log(x);

calculate();

function calculate(){
    console.log("calculation done");
}

var total = 100;

// Scope - 3 types of scopes
//1. Global scopes
//2. Function scopes
//3. Block scope (let, const)

let y = 10;
function test(){
    let y = 20;
    console.log(y);
}
test();
console.log(y);

let balance = 1000;
function deposit(amount){
    if(amount > 0){
        let bonus = 50;
        balance += amount + bonus;
    }
}
deposit(500);
console.log(balance);

// Closure

function outer(){
    let p = 10;
    return function inner(){
        console.log(p);
    }
}

let fn = outer();
fn();

function createCounter(){
    let count = 0;
    return function(){
        count++;
        return count;
    }
}
let counter = createCounter();
console.log(counter());
console.log(counter());


// this keyword

let user = {
    name : "JS",
    show(){
        console.log(this.name);
    }
}
user.show();

let employee = {
    name: "Arjun",
    salary: 30000,
    bonus(){
        return this.salary + 5000;
    }
}
console.log(employee.bonus());

console.log("=========================================");

let c = 10;
let d = 20;
let sum = c+d;
console.log(sum);

// Arrow Functions

let add = (c,d) => c+d;
console.log(add(5,3));

let counter1 = {
    count : 0,
    start(){
        setTimeout(() => {
           this.count++;
           console.log(this.count);
        }, 1000);
    }
}

counter1.start();

// Destructuring

//let [a,b] = [10,20]
//console.log(a,b);

let user1 = {
    name : "Asha",
    age : 26,
    city : "Bangalore"
}

console.log(user1.name);

let {name, age, city} = user1;

console.log(name, age, city);

// Asynchronous Javascript

console.log("Start");

setTimeout(() => {
    console.log("Delayed")
}, 1000);

console.log("End");

// Promises
// 1 => pending
// 2 => resolved
// 3 => rejected

let promise = new Promise((resolve, reject) => {
    resolve("Success");
});

promise.then((resolve) => {
    console.log(resolve);
}).catch(() => {
    console.log("Operation Failed");
});

console.log("===================================");

// Async / Await
function fetchData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });
}

async function showData(){
    let data = await fetchData();
    console.log(data);
}

showData();