const API_URL = 'http://localhost:3001/students';

document.addEventListener('DOMContentLoaded', loadStudents);

function loadStudents() {
   fetch(API_URL)
      .then(response => response.json())
      .then(students => displayStudents(students))
      .catch(error => console.error('Error fetching students:', error));   
}   

function displayStudents(students) {
   const studentList = document.getElementById('studentList');
   studentList.innerHTML = ''; 
    students.forEach(student => {
        studentList.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.firstName}</td>
            <td>${student.lastName}</td>
            <td>${student.age}</td>
            <td>${student.marks}</td>
            <td><button onclick="deleteStudent(${student.id})">Delete</button>
            <button onclick="editStudent(${student.id})">Edit</button></td>
        </tr>
        `;  
    });
}   

function addStudent() {
   const firstNameInput = document.getElementById('firstName');
   const lastNameInput = document.getElementById('lastName');
   const ageInput = document.getElementById('age');
   const marksInput = document.getElementById('marks');
    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();
    const age = parseInt(ageInput.value.trim());
    const marks = parseInt(marksInput.value.trim());
    const studentId = Date.now();
    if (firstName === '' || lastName === '' || isNaN(age) || isNaN(marks)) {
        alert('Please enter all student details');
        return;
    }
    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: studentId, firstName, lastName, age, marks })
    })
    .then(response => response.json())  
    .then(() => {
        firstNameInput.value = '';
        lastNameInput.value = '';                               
        ageInput.value = '';
        marksInput.value = '';
        loadStudents();
    })
    .catch(error => console.error('Error adding student:', error));
}

function deleteStudent(id) {
    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
    .then(loadStudents)
    .catch(error => console.error('Error deleting student:', error));   
}