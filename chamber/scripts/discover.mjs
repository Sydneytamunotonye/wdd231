import { places } from "../data/discover.mjs";

const cards = document.querySelector("#discoverCards");
const visitMessage = document.querySelector("#visitMessage");

const lastVisit = Number(localStorage.getItem("lastVisit"));
const now = Date.now();

if (!lastVisit) {
  visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else {
  const days = Math.floor((now - lastVisit) / 86400000);
  if (days < 1) {
    visitMessage.textContent = "Back so soon! Awesome!";
  } else if (days === 1) {
    visitMessage.textContent = "You last visited 1 day ago.";
  } else {
    visitMessage.textContent = `You last visited ${days} days ago.`;
  }
}

localStorage.setItem("lastVisit", now);

cards.innerHTML = "";

places.forEach((place, index) => {
  const card = document.createElement("article");
  card.classList.add("place");
  card.style.gridArea = `place${index + 1}`;

  card.innerHTML = `
    <h2>${place.name}</h2>
    <figure>
      <img src="images/${place.image}" alt="${place.alt}" width="300" height="200" loading="lazy">
      <figcaption>Photo: ${place.credit}, Wikimedia Commons</figcaption>
    </figure>
    <address>${place.address}</address>
    <p>${place.description}</p>
    <button type="button" class="learn-more">learn more</button>`;

  card.querySelector(".learn-more").addEventListener("click", (event) => {
    event.target.textContent = place.address;
  });

  cards.appendChild(card);
});
