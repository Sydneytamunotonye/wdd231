export async function getTrips() {
  try {
    const response = await fetch("data/trips.json");
    if (!response.ok) {
      throw new Error(`Could not load trips (${response.status})`);
    }
    const data = await response.json();
    return data.trips;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export function money(amount) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export function fareUnit(trip) {
  if (trip.type === "Bus") {
    return "per seat";
  }
  return "per car";
}

export function tripCard(trip) {
  return `
    <h3>${trip.name}</h3>
    <p class="tag">${trip.type}</p>
    <p><strong>Vehicle:</strong> ${trip.vehicle}</p>
    <p><strong>Leaves:</strong> ${trip.departs}</p>
    <p><strong>Time:</strong> ${trip.duration}</p>
    <p class="fare">${money(trip.fare)} <span>${fareUnit(trip)}</span></p>
  `;
}
