let age = 22, salary = 35000, creditScore = 800;
if(age <= 21) {
    console.log("loan is not approved: age criteria not matching");
    return;
}
if(salary <= 30000) {
    console.log("loan is not approved: salry criteria not matching");
    return;
}
if(creditScore <= 700) {
    console.log("loan is not approved: creditScore criteria not matching");
    return;
}
console.log("loan is approved: age, salary and creditScore criteria are matching");

console.log('_____________________________________________');

for(let row = 1; row<=3; row++){
    for(let seat =1; seat <=5; seat++){
        if(row === 3 && seat === 2) {
            console.log(`In row ${row} seat ${seat} is booked `);
        }
        else{
            console.log(`In row ${row} seat ${seat} is available `);
        }
    }
}


console.log('_____________________________________________');

let time = 0, signal = "green";

while(time<=5){
    if(signal === "green"){
        console.log("GO");
        signal = "yellow";
    }
    else if(signal ===" yellow"){
        console.log("SLOW");
        signal = "red";
    }
     else if(signal === "red"){
        console.log("STOP");
        signal = "green";
    }
    time++;
}

console.log('_____________________________________________');

