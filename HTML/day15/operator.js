
console.log("=== Rest Parameters ===");

// Rest operator
function sum(...nums){
    return nums.reduce((a,b) => a + b, 0);
}

console.log(sum(10,20));
console.log(sum(10,20,30,40,50));


function saveData(...items){
    localStorage.setItem("data", JSON.stringify(items));    
}

console.log(saveData({id:1, name:"John"}, {id:2, name:"Jane"}));

console.log("=== Spread Operator ===");


function fetchData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(["A", "B", "C"]);
        }, 1000);
    });
}

fetchData().then(data => {
    console.log(data);
});

fetch("https://www.google.com")
.then(response =>  response.json())
.then(data => console.log(data))
.catch(error => console.log("Error fetching data:", error)); 


console.log("=== Classes and OOP ===");

class A{
    show(){
        console.log("Class A show method");
    }
}

class B extends A {};

let obj = new B();
obj.show();


//inheritance
class Employee{
    constructor(id, name, salary){
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
}

class Manager extends Employee{
    getRole(){
       console.log("Manager");
    }
}

let m = new Manager(1, "Alice", 90000);
console.log(m);
m.getRole();


//Encapsulation
class Account{
    #balance = 0;

    deposit(amount){
        this.#balance += amount;
    }  
    getBalance(){
        return this.#balance;
    }       
}

let acc = new Account();
acc.deposit(500);
console.log(acc.getBalance());  