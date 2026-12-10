import "./layout.mjs";
import { getTrips, tripCard, money, fareUnit } from "./data.mjs";

const list = document.querySelector("#trip-list");
const count = document.querySelector("#trip-count");
const allButton = document.querySelector("#all");
const busButton = document.querySelector("#bus");
const taxiButton = document.querySelector("#taxi");
const dialog = document.querySelector("#trip-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector("#close-dialog");

let allTrips = [];

function showDetails(trip) {
  dialogContent.innerHTML = `
    <h2>${trip.name}</h2>
    <p>${trip.about}</p>
    <p><strong>Vehicle:</strong> ${trip.vehicle}</p>
    <p><strong>Pickup:</strong> ${trip.pickup}</p>
    <p><strong>Leaves:</strong> ${trip.departs}</p>
    <p><strong>Time on the road:</strong> ${trip.duration}</p>
    <p><strong>Distance:</strong> about ${trip.distance} km</p>
    <p><strong>Fare:</strong> ${money(trip.fare)} ${fareUnit(trip)}</p>
    <a class="button" href="book.html?trip=${trip.id}">Book this trip</a>
  `;
  dialog.showModal();
}

function showTrips(type) {
  let trips = allTrips;
  if (type !== "All") {
    trips = allTrips.filter((trip) => trip.type === type);
  }

  list.innerHTML = "";
  trips.forEach((trip) => {
    const card = document.createElement("article");
    card.classList.add("trip");
    card.innerHTML = tripCard(trip);

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "More details";
    button.addEventListener("click", () => showDetails(trip));
    card.appendChild(button);

    list.appendChild(card);
  });

  count.textContent = `Showing ${trips.length} of ${allTrips.length} trips`;

  allButton.classList.remove("active");
  busButton.classList.remove("active");
  taxiButton.classList.remove("active");
  if (type === "Bus") {
    busButton.classList.add("active");
  } else if (type === "Taxi") {
    taxiButton.classList.add("active");
  } else {
    allButton.classList.add("active");
  }

  localStorage.setItem("tonyewayFilter", type);
}

allButton.addEventListener("click", () => showTrips("All"));
busButton.addEventListener("click", () => showTrips("Bus"));
taxiButton.addEventListener("click", () => showTrips("Taxi"));

closeButton.addEventListener("click", () => dialog.close());

async function start() {
  allTrips = await getTrips();
  if (allTrips.length === 0) {
    list.innerHTML = "<p>Sorry, the trips could not be loaded. Please try again later.</p>";
    return;
  }

  let savedFilter = localStorage.getItem("tonyewayFilter");
  if (!savedFilter) {
    savedFilter = "All";
  }
  showTrips(savedFilter);
}

start();
