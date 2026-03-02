
// Higher Order Function Example
function greet(fn){
    fn();
}   

greet(function(){
    console.log("Hello from callback");
});

function calculator(Operation){
    return function(a,b){
        if(Operation === "add") return a+b;
        else if(Operation === "sub") return a-b;
        else if(Operation === "mul") return a*b;
        else if(Operation === "div") return a/b;
        else return NaN;
    }
}
let addFn = calculator("add");
console.log(addFn(10,20));

//  Array methods using HOF

let numbers = [10,15,20,25,30];
let squares = numbers.map(n => n*n);
console.log(squares);

let students = [
    {name: "A", score: 85},
    {name: "B", score: 92},
    {name: "C", score: 78},
    {name: "D", score: 90}
];

let result = students.map(s => {
    return {
        name: s.name,
        grade: s.score >= 90 ? 'A' : s.score >= 80 ? 'B' : 'C'
    }
})

console.log(result);

let highScorers = students.filter(s => s.score >= 90);
console.log(highScorers);


let employees = [
    {name: "E1", salary: 40000},
    {name: "E2", salary: 60000},
    {name: "E3", salary: 55000},
    {name: "E4", salary: 30000}
];

let highPaid = employees.filter(e => e.salary > 50000);

// .reduce
let numbersForReduce = [5,10,15,20];
let sum = numbersForReduce.reduce((total, curr) => total + curr, 0);
console.log("Sum using reduce:", sum);


let orders = [
    { amount: 250},
    { amount: 400},
    { amount: 150}
];

let totalAmount = orders.reduce((total, order) => total + order.amount, 0);
console.log("Total Order Amount:", totalAmount);