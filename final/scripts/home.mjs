import "./layout.mjs";
import { getTrips, tripCard } from "./data.mjs";

const popular = document.querySelector("#popular");
const welcome = document.querySelector("#welcome");

async function showPopular() {
  const trips = await getTrips();
  const picks = trips.filter((trip) => trip.id === "lagos" || trip.id === "owerri" || trip.id === "airport");

  if (picks.length === 0) {
    popular.innerHTML = "<p>Sorry, the trips could not be loaded. Please try again later.</p>";
    return;
  }

  picks.forEach((trip) => {
    const card = document.createElement("article");
    card.classList.add("trip");
    card.innerHTML = tripCard(trip);
    popular.appendChild(card);
  });
}

const lastBooking = JSON.parse(localStorage.getItem("tonyewayBooking"));

if (lastBooking) {
  welcome.textContent = `Welcome back! Your last booking was ${lastBooking.trip} on ${lastBooking.date}.`;
} else {
  welcome.textContent = "Welcome to Tonyeway! Book your first ride with us today.";
}

showPopular();
