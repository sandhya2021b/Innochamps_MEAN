const API_URL = 'http://localhost:3001/todos';

document.addEventListener('DOMContentLoaded', loadTodos);

function loadTodos() {
   fetch(API_URL)
      .then(response => response.json())
      .then(todos => displaytodos(todos))
      .catch(error => console.error('Error fetching todos:', error));   
}

function displaytodos(todos) {
   const todoList = document.getElementById('todoList');
   todoList.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');          
        const span = document.createElement('span');       
        span.textContent = todo.task;

        if(todo.completed === true){
            span.style.textDecoration = 'line-through';
            span.style.color = 'gray';
        }

        span.onclick = function() {
            toggleTodo(todo.id, !todo.completed);
        };

        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.style.marginLeft = '10px';
        delBtn.onclick = function() {
            deleteTodo(todo.id);
        };

        li.appendChild(delBtn);
        li.appendChild(span);
        todoList.appendChild(li);
    });
}

function addTask() {
   const taskInput = document.getElementById('taskInput');
   const taskText = taskInput.value.trim();
    if (taskText === '') {
        alert('Please enter a task');
        return;
    }  
    fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },  
        body: JSON.stringify({ task: taskText, completed: false })
    })  
    .then(response => response.json())
    .then(() => {
        taskInput.value = '';
        loadTodos();
    })
    .catch(error => console.error('Error adding todo:', error));
}   

//PATCH / PUT

function toggleTodo(todo) {
   fetch(`${API_URL}/${todo.id}`, {
       method: 'PATCH',
         headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ completed: !todo.completed })
    })
    .then(response => response.json())
    .then(() => loadTodos())
    .catch(error => console.error('Error toggling todo:', error));
}   


//DELETE
function deleteTodo(id) {
   fetch(`${API_URL}/${id}`, {
       method: 'DELETE'
    })
    .then(() => loadTodos())
    .catch(error => console.error('Error deleting todo:', error));
}