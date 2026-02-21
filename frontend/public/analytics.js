document.addEventListener("DOMContentLoaded", loadAnalytics);

function loadAnalytics(){

  let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
  let services = JSON.parse(localStorage.getItem("services")) || [];

  let fuelTotal = 0;
  let maintenanceTotal = 0;

  expenses.forEach(e=>{
    fuelTotal += Number(e.fuelCost) + Number(e.miscCost);
  });

  services.forEach(s=>{
    maintenanceTotal += Number(s.cost);
  });

  document.getElementById("fuelTotal").innerText = "$" + fuelTotal;
  document.getElementById("maintenanceTotal").innerText = "$" + maintenanceTotal;
  document.getElementById("tripTotal").innerText = expenses.length;

  createFuelChart(expenses);
  createMaintenanceChart(services);
}

function createFuelChart(expenses){

  let labels = expenses.map(e => e.tripId);
  let data = expenses.map(e => Number(e.fuelCost) + Number(e.miscCost));

  new Chart(document.getElementById("fuelChart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Trip Expense",
        data: data,
        borderColor: "#14b8a6",
        backgroundColor: "rgba(20,184,166,0.2)",
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "white" } }
      },
      scales: {
        x: { ticks: { color: "white" } },
        y: { ticks: { color: "white" } }
      }
    }
  });
}

function createMaintenanceChart(services){

  let labels = services.map(s => s.vehicle);
  let data = services.map(s => Number(s.cost));

  new Chart(document.getElementById("maintenanceChart"), {
    type: "bar",
    data: {
      labels: labels,
      datasets: [{
        label: "Maintenance Cost",
        data: data,
        backgroundColor: "#8b5cf6"
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "white" } }
      },
      scales: {
        x: { ticks: { color: "white" } },
        y: { ticks: { color: "white" } }
      }
    }
  });
}