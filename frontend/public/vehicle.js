function openModal() {
  document.getElementById("vehicleModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("vehicleModal").style.display = "none";
}

function saveVehicle() {
  const plate = document.getElementById("plate").value;
  const model = document.getElementById("model").value;
  const type = document.getElementById("type").value;
  const capacity = document.getElementById("capacity").value;
  const odometer = document.getElementById("odometer").value;

  if (!plate || !model) {
    alert("Please fill required fields");
    return;
  }

  const table = document.getElementById("vehicleTable").getElementsByTagName('tbody')[0];
  const rowCount = table.rows.length + 1;

  const row = table.insertRow();

  row.innerHTML = `
    <td>${rowCount}</td>
    <td>${plate}</td>
    <td>${model}</td>
    <td>${type}</td>
    <td>${capacity}</td>
    <td>${odometer}</td>
    <td>Idle</td>
    <td><button onclick="deleteRow(this)">X</button></td>
  `;

  closeModal();
}

function deleteRow(btn) {
  const row = btn.parentNode.parentNode;
  row.remove();
}