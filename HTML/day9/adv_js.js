let age = 15;
if(age > 18) {
    console.log("eligible to vote");
}
else {
    console.log("Not eligible to vote");
}

console.log("______________________________________");

let age1 = 25, salary = 20000;
if(age1 > 21 && salary > 30000) {
    console.log("Eligible");
}
else {
    console.log("Not Eligible");
}

console.log("______________________________________");

for(let i=0; i<=10;i++){
    if(i==5) continue;
    console.log(i);
}

console.log("______________________________________");

let sum = 0;
for(let i=1; i <= 100; i++){
    sum = sum+i;
}
console.log(sum);

console.log("______________________________________");

let n = 5, i = 1; 
while(n > 0) {
    console.log(i*2);
    n--;
    i++;
}


console.log("______________________________________");


let fact = 1, x = 5;
while(x>0){
    fact *=x;
    x--;
}

console.log(fact);

console.log("______________________________________");

let m = 1;
do{
    console.log(m);
    m++;
}while(m <=5);

console.log("______________________________________");

let role = "editor";
switch(role){
    case "admin":
        console.log("Full Access");
        break;
    case "editor":
        console.log("Limited Access");
        break;
    case "manager":
        console.log("No access");
        break;
    default:
        console.log("NONE");
}

console.log("______________________________________");

for(let p = 1; p <= 3; p++){
    let s = "";
    for(let q = 1; q <= p; q++){
        s += "*";
    }
    console.log(s);
}

console.log("______________________________________");