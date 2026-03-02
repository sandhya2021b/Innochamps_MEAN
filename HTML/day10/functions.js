const { useMemo } = require("react");

function add(a,b){
    return a+b;
}

console.log(add(10,20));


console.log("===================================");

function isEven(n){
    if(n%2 === 0){
        console.log("Even");        
    }else {
        console.log("Odd");
    }
}

isEven(14);

console.log("===================================");

function factorial(n){
    let f = 1;
    for (let i = 1; i<=n; i++){
        f *=i;       
    }
    return f;
}
console.log(factorial(5));

console.log("===================================");

function maxOfThree(a,b,c){
    if(a>b && a>C) return a;
    else if(b>c) return b;
    else return c;
}

console.log(maxOfThree(10, 40, 30));

console.log("===================================");

//Arrays logic with loops

let nums = [10,20,30,40,50];
let sum = 0;

for(let i = 0; i < nums.length; i++){
    sum += nums[i];    
}
console.log(sum);

let max = nums[0];
for(let i =1; i<nums.length; i++){
    if(nums[i] > max) max = nums[i];
}

console.log(max);

console.log("===================================");

function findElement(arr, key){
    for(let i=0; i<arr.length; i++){
        if(arr[i] === key) return "Found"
    }
    return "Not Found"
}

console.log(findElement(nums, 70));

let even = [];
for (let i = 0; i< nums.length; i++){
    if(nums[i] % 2 === 0) even.push(nums[i]);
}
console.log(even);

console.log("===================================");

//strings

let str = "javascript";
let rev = "";

for(let i = str.length -1; i>=0; i--){
    rev += str[i];
}

console.log(rev);

console.log("===================================");

function isPalindrome(s){
    let r = "";
    for (let i = s.length-1; i>=0; i--){
        r+= s[i];
    }
    return s===r;
}

console.log(isPalindrome("1234321"));

console.log("===================================");

let vowels = 0;
for(let i = 0; i< str.length; i++){
    if("aeiou".includes(str[i])) vowels++;
}
console.log(vowels);

console.log("===================================");

// Objects

let student = {
    name: "Ravi",
    age: 22,
    marks: 86
};

console.log(student.name);

student.grade = 'A';

console.log(student);

for (let key in student){
    console.log(key, student[key])
}

//function within object

let product = {
    name: "mobile",
    price: 15000,
    discount: function(){
        return this.price - 2000;
    }
}
console.log(product.discount());

//array of objects

let users = [
    {name: "A", age: 20},
    {name: "B", age: 25},
    {name: "C", age: 30}
]

for (let i=0; i<users.length; i++){
    if(users[i].age > 22) {
        console.log(users[i].name);
    }
}

function findUser(name){
    for(let i=0; i<users.length; i++){
        if(users[i].name === name) return users[i];
    }
    return null;
}
console.log(findUser("B"));

//combination of functions, arrays and objects

function totalMarks(students){
    let total = 0;
    for (let i = 0; i < students.length; i++){
        total += students[i].marks;
    }
    return total;
}

let students = [
    {name: "A", marks: 70},
    {name: "B", marks: 85},
    {name: "C", marks: 90}
]

console.log(totalMarks(students));