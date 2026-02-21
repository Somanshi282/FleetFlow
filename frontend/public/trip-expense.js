// Load saved expenses
document.addEventListener("DOMContentLoaded", loadExpenses);

function openExpenseForm() {
  document.getElementById("expenseForm").classList.add("active");
}

function closeExpenseForm() {
  document.getElementById("expenseForm").classList.remove("active");
}

function saveExpense() {

  let tripId = document.getElementById("tripId").value;
  let driver = document.getElementById("driver").value;
  let distance = document.getElementById("distance").value;
  let fuelCost = document.getElementById("fuelCost").value;
  let miscCost = document.getElementById("miscCost").value;

  if(tripId === "" || driver === "" || distance === "" || fuelCost === "" || miscCost === "") {
    alert("Please fill all fields");
    return;
  }

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

  let newExpense = {
    tripId,
    driver,
    distance,
    fuelCost,
    miscCost,
    status: "Done"
  };

  expenses.push(newExpense);

  localStorage.setItem("expenses", JSON.stringify(expenses));

  closeExpenseForm();
  loadExpenses();
}

function loadExpenses() {

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let table = document.getElementById("expenseTable");
  table.innerHTML = "";

  expenses.forEach(exp => {
    table.innerHTML += `
      <tr>
        <td>${exp.tripId}</td>
        <td>${exp.driver}</td>
        <td>${exp.distance} km</td>
        <td>$${exp.fuelCost}</td>
        <td>$${exp.miscCost}</td>
        <td>${exp.status}</td>
      </tr>
    `;
  });
}