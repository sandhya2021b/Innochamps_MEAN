let students = [];

function addStudents(){
    let name = document.getElementById("name").value;
    let m1 = document.getElementById("m1").value;
    let m2 = document.getElementById("m2").value;
    let m3 = document.getElementById("m3").value;

    if(name === "" || m1 === "" || m2 === "" || m3 === ""){
        alert("Enter all details");
        return;
    }

    let total = m1+m2+m3;
    let percentage = total/3;

    let grade;
    if(percentage >= 90) grade = "A+";
    else if (percentage >= 75) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 35) grade = "C";
    else grade = "FAIL";
}