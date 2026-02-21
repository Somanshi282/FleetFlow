document.addEventListener("DOMContentLoaded", loadDrivers);

function openDriverForm(){
  document.getElementById("driverForm").classList.add("active");
}

function closeDriverForm(){
  document.getElementById("driverForm").classList.remove("active");
}

function saveDriver(){

  let name = document.getElementById("driverName").value;
  let license = document.getElementById("license").value;
  let score = document.getElementById("score").value;
  let complaints = document.getElementById("complaints").value;

  if(name==""||license==""||score==""||complaints==""){
    alert("Fill all fields");
    return;
  }

  let drivers = JSON.parse(localStorage.getItem("drivers")) || [];

  let newDriver = {
    name,
    license,
    score,
    complaints,
    status: score >= 80 ? "Safe" : "Risk"
  };

  drivers.push(newDriver);
  localStorage.setItem("drivers", JSON.stringify(drivers));

  closeDriverForm();
  loadDrivers();
}

function loadDrivers(){

  let drivers = JSON.parse(localStorage.getItem("drivers")) || [];
  let table = document.getElementById("driverTable");
  table.innerHTML="";

  drivers.forEach(d=>{
    table.innerHTML+=`
    <tr>
      <td>${d.name}</td>
      <td>${d.license}</td>
      <td>${d.score}%</td>
      <td>${d.complaints}</td>
      <td>${d.status}</td>
    </tr>`;
  });
}