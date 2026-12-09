import "./layout.mjs";
import { getTrips, money } from "./data.mjs";

const params = new URLSearchParams(window.location.search);
const results = document.querySelector("#results");

function addRow(label, value) {
  const term = document.createElement("dt");
  term.textContent = label;
  const detail = document.createElement("dd");
  detail.textContent = value;
  results.appendChild(term);
  results.appendChild(detail);
}

async function showBooking() {
  if (!params.get("trip")) {
    document.querySelector("#message").textContent = "No booking was sent. Please use the booking form first.";
    return;
  }

  const trips = await getTrips();
  const trip = trips.find((item) => item.id === params.get("trip"));
  const seats = Number(params.get("seats"));

  let tripName = params.get("trip");
  let total = "We will tell you the price when we call.";
  if (trip) {
    tripName = trip.name;
    if (trip.type === "Bus") {
      total = money(trip.fare * seats);
    } else {
      total = money(trip.fare);
    }
  }

  const date = new Date(params.get("date")).toDateString();

  addRow("Name", `${params.get("first")} ${params.get("last")}`);
  addRow("Phone", params.get("phone"));
  addRow("Email", params.get("email"));
  addRow("Trip", tripName);
  addRow("Travel date", date);
  addRow("Passengers", seats);
  if (params.get("pickup")) {
    addRow("Pickup address", params.get("pickup"));
  }
  addRow("Payment", params.get("payment"));
  addRow("Total fare", total);
  if (params.get("notes")) {
    addRow("Notes", params.get("notes"));
  }
  addRow("Sent on", params.get("timestamp"));

  localStorage.setItem("tonyewayBooking", JSON.stringify({ trip: tripName, date: date }));
}

showBooking();
