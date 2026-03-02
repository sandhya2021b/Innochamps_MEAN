let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Utility: Save to localStorage
function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Display expenses using map
function displayExpenses() {
    const list = document.getElementById("expenseList");
    list.innerHTML = "";
    expenses.map(exp => {
    const div = document.createElement("div");
    div.className = "expense";
    div.innerHTML = `
        <strong>${exp.title}</strong> - ₹${exp.amount} 
        [${exp.category}] on ${exp.date}
        <button onclick="deleteExpense(${exp.id})">Delete</button>
        <button onclick="editExpense(${exp.id})">Edit</button>
    `;
    list.appendChild(div);
    });

    calculateTotals();
}

// Add expense
function addExpense() {
    const newExpense = {
    id: Date.now(),
    title: document.getElementById("title").value,
    amount: parseFloat(document.getElementById("amount").value),
    category: document.getElementById("category").value,
    date: document.getElementById("date").value
    };
    expenses = [...expenses, newExpense]; // spread operator
    saveExpenses();
    displayExpenses();
    document.getElementById("expenseForm").reset();
}

// Delete expense
function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);
    saveExpenses();
    displayExpenses();
}

// Edit expense
function editExpense(id) {
    const exp = expenses.find(e => e.id === id);
    document.getElementById("title").value = exp.title;
    document.getElementById("amount").value = exp.amount;
    document.getElementById("category").value = exp.category;
    document.getElementById("date").value = exp.date;

    deleteExpense(id); // Remove old entry
}

// Reduce → totals
function calculateTotals() {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    document.getElementById("totalAmount").innerText = "Total: ₹" + total;

    const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
    }, {});
    document.getElementById("categoryTotals").innerText = 
    "Category Totals: " + JSON.stringify(categoryTotals);
}

// Promise simulation (dummy API)
function fetchDummyExpenses() {
    return new Promise(resolve => {
    setTimeout(() => {
        resolve([
        { id: 101, title: "Lunch", amount: 200, category: "Food", date: "2026-01-12" },
        { id: 102, title: "Bus Ticket", amount: 50, category: "Transport", date: "2026-01-12" }
        ]);
    }, 1000);
    });
}

// Load dummy data
fetchDummyExpenses().then(data => {
    expenses = [...expenses, ...data];
    saveExpenses();
    displayExpenses();
});

// Initial display
displayExpenses();