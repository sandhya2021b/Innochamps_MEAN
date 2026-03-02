let tasks =[];

//Closure for ID
const getTaskId = (function(){
    let id = 1;
    return () => id++;
})();

// Function to add task
const addTask = () => {
    let title = document.getElementById("title").value.trim();
    let priority = document.getElementById("priority").value;

    // Validation
    if(!title){
        alert("Enter task title");
        return;
    }
    const task = {
        id: getTaskId(),
        title: title,
        priority: priority,
        status: "Pending"
    };

    tasks.push(task);
    displayTasks();
    clearinput();
}

// Function to display tasks
const displayTasks = () => {
    let tableBody = document.getElementById("taskTable");  
    tableBody.innerHTML = "";
    for(let task of tasks){
        const {id, title, priority, status} = task;

        tableBody.innerHTML += `
        <tr>
            <td>${id}</td>
            <td>${title}</td>
            <td class=${priority}>${priority}</td>
            <td>${status}</td> 
        </tr>
        `;
    }
}

const clearinput = () => {
    document.getElementById("title").value = "";
}

// Simulate async saving with Promise
const saveTasksAsync = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Tasks saved successfully");
        }, 1500);
    });
}


const saveTask = async () => {
    //localStorage.setItem("tasks", JSON.stringify(tasks));
    alert("Saving tasks ..............");
    const message = await saveTasksAsync();
    alert(message);
}