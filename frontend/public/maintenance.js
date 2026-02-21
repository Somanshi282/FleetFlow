// Load saved services on page load
document.addEventListener("DOMContentLoaded", loadServices);

function openForm() {
  document.getElementById("serviceForm").classList.add("active");
}

function closeForm() {
  document.getElementById("serviceForm").classList.remove("active");
}

function saveService() {

  let vehicle = document.getElementById("vehicle").value;
  let issue = document.getElementById("issue").value;
  let date = document.getElementById("date").value;
  let cost = document.getElementById("cost").value;

  if(vehicle === "" || issue === "" || date === "" || cost === "") {
    alert("Please fill all fields");
    return;
  }

  let services = JSON.parse(localStorage.getItem("services")) || [];

  let newService = {
    id: services.length + 1,
    vehicle,
    issue,
    date,
    cost,
    status: "New"
  };

  services.push(newService);

  localStorage.setItem("services", JSON.stringify(services));

  closeForm();
  loadServices();
}

function loadServices() {

  let services = JSON.parse(localStorage.getItem("services")) || [];
  let table = document.getElementById("serviceTable");
  table.innerHTML = "";

  services.forEach(service => {
    table.innerHTML += `
      <tr>
        <td>${service.id}</td>
        <td>${service.vehicle}</td>
        <td>${service.issue}</td>
        <td>${service.date}</td>
        <td>$${service.cost}</td>
        <td>${service.status}</td>
      </tr>
    `;
  });
}