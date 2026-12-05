import { places } from "../data/discover.mjs";

const cardsBox = document.querySelector("#discoverCards");
const visitBox = document.querySelector("#visitMessage");

// ---------- Last visit message ----------
const VISIT_KEY = "chamber-discover-last-visit";
const DAY = 24 * 60 * 60 * 1000;

function showVisitMessage() {
  const lastVisit = Number(localStorage.getItem(VISIT_KEY));
  const now = Date.now();
  let message;

  if (!lastVisit) {
    message = "Welcome! Let us know if you have any questions.";
  } else {
    const days = Math.floor((now - lastVisit) / DAY);
    if (days < 1) {
      message = "Back so soon! Awesome!";
    } else {
      message = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
    }
  }

  visitBox.textContent = message;
  localStorage.setItem(VISIT_KEY, now);
}

// ---------- Cards ----------
function buildCard(place, index) {
  const card = document.createElement("article");
  card.className = "place";
  card.style.setProperty("--area", `place${index + 1}`);

  const title = document.createElement("h2");
  title.textContent = place.name;

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = `images/${place.image}`;
  img.alt = place.alt;
  img.width = 300;
  img.height = 200;
  img.loading = "lazy";
  img.decoding = "async";
  figure.append(img);

  const address = document.createElement("address");
  address.textContent = place.address;

  const description = document.createElement("p");
  description.textContent = place.description;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "learn-more";
  button.textContent = "learn more";
  button.setAttribute("aria-label", `Learn more about ${place.name}`);
  button.addEventListener("click", () => {
    button.textContent = place.address;
    button.setAttribute("aria-label", `${place.name}, ${place.address}`);
  });

  card.append(title, figure, address, description, button);
  return card;
}

showVisitMessage();
cardsBox.replaceChildren(...places.map(buildCard));
