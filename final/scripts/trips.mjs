import "./layout.mjs";
import { getTrips, tripCard, money, fareUnit } from "./data.mjs";

const list = document.querySelector("#trip-list");
const count = document.querySelector("#trip-count");
const filterButtons = document.querySelectorAll(".filter button");
const dialog = document.querySelector("#trip-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector("#close-dialog");

let allTrips = [];

function showDetails(trip) {
  dialogContent.innerHTML = `
    <h2 id="dialog-title">${trip.name}</h2>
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
    button.setAttribute("aria-label", `More details about ${trip.name}`);
    button.addEventListener("click", () => showDetails(trip));
    card.appendChild(button);

    list.appendChild(card);
  });

  count.textContent = `Showing ${trips.length} of ${allTrips.length} trips`;

  filterButtons.forEach((button) => {
    if (button.dataset.type === type) {
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
    } else {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    }
  });

  localStorage.setItem("tonyewayFilter", type);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => showTrips(button.dataset.type));
});

closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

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
