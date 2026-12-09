import "./layout.mjs";
import { getTrips, money } from "./data.mjs";

const select = document.querySelector("#trip");
const params = new URLSearchParams(window.location.search);
const chosenTrip = params.get("trip");

async function fillTrips() {
  const trips = await getTrips();
  trips.forEach((trip) => {
    const option = document.createElement("option");
    option.value = trip.id;
    option.textContent = `${trip.name} (${money(trip.fare)})`;
    if (trip.id === chosenTrip) {
      option.selected = true;
    }
    select.appendChild(option);
  });
}

const today = new Date().toISOString().split("T")[0];
document.querySelector("#date").setAttribute("min", today);
document.querySelector("#timestamp").value = new Date().toLocaleString();

fillTrips();
