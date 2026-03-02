    // Array to store employee objects
    let employees = [];

    // Function to add employee
    function addEmployee() {
      let id = document.getElementById("empId").value.trim();
      let name = document.getElementById("empName").value.trim();
      let dailySalary = parseFloat(document.getElementById("dailySalary").value);
      let workingDays = parseInt(document.getElementById("workingDays").value);

      // Validation
      if (id === "" || name === "" || isNaN(dailySalary) || isNaN(workingDays)) {
        alert("Enter all details");
        return;
      }
      if (dailySalary <= 0) {
        alert("Daily salary must be a positive number!");
        return;
      }
      if (workingDays < 1 || workingDays > 30) {
        alert("Working days must be between 1 and 30!");
        return;
      }

      // Calculate salary and status
      let totalSalary = calculateSalary(dailySalary, workingDays);
      let status = (workingDays < 20) ? "Low Attendance" : "Present";

      // Create employee object
      let employee = {
        id: id,
        name: name,
        dailySalary: dailySalary,
        workingDays: workingDays,
        totalSalary: totalSalary,
        status: status
      };

      // Add to array
      employees.push(employee);

      // Display updated data
      displayEmployees();

      // Clear input fields
      document.getElementById("empId").value = "";
      document.getElementById("empName").value = "";
      document.getElementById("dailySalary").value = "";
      document.getElementById("workingDays").value = "";
    }

    // Function to calculate salary
    function calculateSalary(dailySalary, workingDays) {
      return dailySalary * workingDays;
    }

    // Function to display employees in table
    function displayEmployees() {
      let tableBody = document.getElementById("employeeTable").getElementsByTagName("tbody")[0];
      tableBody.innerHTML = "";

      for (let i = 0; i < employees.length; i++) {
        let emp = employees[i];
        let row = tableBody.insertRow();

        row.insertCell(0).innerText = emp.id;
        row.insertCell(1).innerText = emp.name;
        row.insertCell(2).innerText = emp.workingDays;
        row.insertCell(3).innerText = emp.totalSalary;
        let statusCell = row.insertCell(4);
        statusCell.innerText = emp.status;

        // Highlight low attendance
        if (emp.status === "Low Attendance") {
          row.classList.add("low-attendance");
        }
      }

      //Display total employees
      document.getElementById("totalEmployees").innerText = "Total Employees: " + employees.length;
    }
