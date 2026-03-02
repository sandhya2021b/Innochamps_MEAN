let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save to localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks using map
function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.map(task => {
    const div = document.createElement("div");
    div.className = `task ${task.status}`;
    div.innerHTML = `
        <strong>${task.title}</strong> 
        [Priority: ${task.priority}] - Status: ${task.status}
        <button onclick="deleteTask(${task.id})">Delete</button>
        <button onclick="editTask(${task.id})">Edit</button>
        <button onclick="toggleStatus(${task.id})">Toggle Status</button>
    `;
    list.appendChild(div);
    });

    calculateCompletion();
}

// Add task
function addTask() {
    const newTask = {
    id: Date.now(),
    title: document.getElementById("title").value,
    priority: document.getElementById("priority").value,
    status: document.getElementById("status").value
    };

    // Simulate server save with Promise
    simulateServerSave(newTask).then(savedTask => {
    tasks = [...tasks, savedTask]; // spread operator
    saveTasks();
    displayTasks();
    document.getElementById("taskForm").reset();
    });
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

// Edit task
function editTask(id) {
    const task = tasks.find(t => t.id === id);
    document.getElementById("title").value = task.title;
    document.getElementById("priority").value = task.priority;
    document.getElementById("status").value = task.status;
    deleteTask(id); // remove old, will add updated on submit
}

// Toggle status
function toggleStatus(id) {
    tasks = tasks.map(task =>
    task.id === id ? { ...task, status: task.status === "pending" ? "completed" : "pending" } : task
    );
    saveTasks();
    displayTasks();
}

// Reduce → completion percentage
function calculateCompletion() {
    if (tasks.length === 0) {
    document.getElementById("completionPercentage").innerText = "No tasks yet.";
    return;
    }
    const completedCount = tasks.reduce((count, task) => count + (task.status === "completed" ? 1 : 0), 0);
    const percentage = (completedCount / tasks.length) * 100;
    document.getElementById("completionPercentage").innerText = `Completion: ${percentage.toFixed(2)}%`;
}

// Simulated server save
function simulateServerSave(task) {
    return new Promise(resolve => {
    setTimeout(() => {
        console.log("Task saved to server:", task);
        resolve(task);
    }, 1000);
    });
}

// Initial display
displayTasks();