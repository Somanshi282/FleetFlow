// Animated Counter
document.addEventListener("DOMContentLoaded", function () {
  const numbers = document.querySelectorAll(".number");

  numbers.forEach(num => {
    let finalValue = parseInt(num.innerText);
    let count = 0;

    const interval = setInterval(() => {
      count += Math.ceil(finalValue / 40);

      if (count >= finalValue) {
        num.innerText = finalValue;
        clearInterval(interval);
      } else {
        num.innerText = count;
      }
    }, 30);
  });
});
// Load trips when page loads
document.addEventListener("DOMContentLoaded", loadTrips);

function createTrip() {
  const vehicle = document.getElementById("vehicle").value;
  const driver = document.getElementById("driver").value;
  const origin = document.getElementById("origin").value;
  const destination = document.getElementById("destination").value;
  const distance = document.getElementById("distance").value;

  if (!vehicle || !driver || !origin || !destination || !distance) {
    alert("Please fill all fields!");
    return;
  }

  const trip = {
    vehicle,
    driver,
    origin,
    destination,
    distance,
    status: "On Trip"
  };

  let trips = JSON.parse(localStorage.getItem("trips")) || [];
  trips.push(trip);
  localStorage.setItem("trips", JSON.stringify(trips));

  clearForm();
  loadTrips();
}

function loadTrips() {
  const tripList = document.getElementById("tripList");
  if (!tripList) return;

  tripList.innerHTML = "";

  let trips = JSON.parse(localStorage.getItem("trips")) || [];

  trips.forEach(trip => {
    const row = `
      <tr>
        <td>${trip.vehicle}</td>
        <td>${trip.driver}</td>
        <td>${trip.origin} → ${trip.destination}</td>
        <td>${trip.distance} km</td>
        <td><span class="badge ontrip">${trip.status}</span></td>
      </tr>
    `;
    tripList.innerHTML += row;
  });
}

function clearForm() {
  document.getElementById("vehicle").value = "";
  document.getElementById("driver").value = "";
  document.getElementById("origin").value = "";
  document.getElementById("destination").value = "";
  document.getElementById("distance").value = "";
}