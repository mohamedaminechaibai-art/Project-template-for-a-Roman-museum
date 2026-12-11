// Select DOM elements
const form = document.getElementById("employee-form");
const nameInput = document.getElementById("name");
const departmentInput = document.getElementById("department");
const jobInput = document.getElementById("job");
const typeInput = document.getElementById("type");
const hireDateInput = document.getElementById("hireDate");

const filterDepartment = document.getElementById("filter-department");
const filterType = document.getElementById("filter-type");

const employeeList = document.getElementById("employee-list");

let employees = JSON.parse(localStorage.getItem("employees")) || [];

// Save to localStorage
function saveEmployees() {
  localStorage.setItem("employees", JSON.stringify(employees));
}

// Render employees
function renderEmployees() {
  employeeList.innerHTML = "";

  const deptFilter = filterDepartment.value.toLowerCase();
  const typeFilter = filterType.value;

  employees
    .filter(emp => {
      const matchesDept = emp.department.toLowerCase().includes(deptFilter);
      const matchesType = typeFilter === "" || emp.type === typeFilter;
      return matchesDept && matchesType;
    })
    .forEach(emp => {
      const card = document.createElement("div");
      card.className = "bg-white border border-gray-200 p-4 rounded shadow";

      card.innerHTML = `
        <p><strong>Name:</strong> ${emp.name}</p>
        <p><strong>Department:</strong> ${emp.department}</p>
        <p><strong>Job Title:</strong> ${emp.job}</p>
        <p><strong>Type:</strong> ${emp.type}</p>
        <p><strong>Date of Hire:</strong> ${emp.hireDate}</p>
        <div class="mt-2 space-x-2">
          <button onclick="editEmployee(${emp.id})" class="text-blue-600 hover:underline">Edit</button>
          <button onclick="deleteEmployee(${emp.id})" class="text-red-600 hover:underline">Delete</button>
        </div>
      `;

      employeeList.appendChild(card);
    });
}

// Add or update employee
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const department = departmentInput.value.trim();
  const job = jobInput.value.trim();
  const type = typeInput.value;
  const hireDate = hireDateInput.value;

  if (!name || !department || !job || !type || !hireDate) {
    alert("Please fill all fields.");
    return;
  }

  const existingIndex = employees.findIndex(emp => emp.editing === true);

  const employee = {
    id: existingIndex !== -1 ? employees[existingIndex].id : Date.now(),
    name,
    department,
    job,
    type,
    hireDate
  };

  if (existingIndex !== -1) {
    employees[existingIndex] = employee;
    delete employees[existingIndex].editing;
  } else {
    employees.push(employee);
  }

  saveEmployees();
  renderEmployees();
  form.reset();
});

// Edit
function editEmployee(id) {
  const emp = employees.find(e => e.id === id);
  emp.editing = true;

  nameInput.value = emp.name;
  departmentInput.value = emp.department;
  jobInput.value = emp.job;
  typeInput.value = emp.type;
  hireDateInput.value = emp.hireDate;
}

// Delete
function deleteEmployee(id) {
  employees = employees.filter(e => e.id !== id);
  saveEmployees();
  renderEmployees();
}

// Filter
filterDepartment.addEventListener("input", renderEmployees);
filterType.addEventListener("change", renderEmployees);

// Initial render
renderEmployees();