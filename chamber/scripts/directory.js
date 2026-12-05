import { getMembers, buildMemberCard } from "./members.mjs";

const cards = document.querySelector("#members");
const gridBtn = document.querySelector("#gridBtn");
const listBtn = document.querySelector("#listBtn");

async function displayMembers() {
  try {
    const members = await getMembers();
    cards.innerHTML = "";
    members.forEach((member) => {
      cards.appendChild(buildMemberCard(member));
    });
  } catch (error) {
    cards.innerHTML = `<p class="status">The member list could not be loaded.</p>`;
    console.log(error);
  }
}

gridBtn.addEventListener("click", () => {
  cards.classList.add("gallery");
  cards.classList.remove("listing");
  gridBtn.classList.add("active");
  listBtn.classList.remove("active");
});

listBtn.addEventListener("click", () => {
  cards.classList.add("listing");
  cards.classList.remove("gallery");
  listBtn.classList.add("active");
  gridBtn.classList.remove("active");
});

displayMembers();
