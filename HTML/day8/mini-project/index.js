function register(){
    const name = document.getElementById('name').value;
    const course = document.getElementById('course').value;
    const type = document.getElementById('type').value;

    let fee = 0;

    if(course === 'frontend') fee = 20000;
    else if (course === 'backend') fee = 25000;
    else if (course === 'fullstack') fee = 40000;

    if(name === '' || course === '' || type === ''){
        document.getElementById('output').innerText = "Please fill the course";
        return;
    }

    document.getElementById('output').innerHTML = 
    `Welcome ${name}! your course fee is ${fee}`
}