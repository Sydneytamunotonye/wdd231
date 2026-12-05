import { getMembers, buildMemberCard } from "./members.mjs";
import { showWeather } from "./weather.mjs";

const spotlights = document.querySelector("#spotlights");

async function displaySpotlights() {
  try {
    const members = await getMembers();
    const goldSilver = members.filter((member) => member.membershipLevel >= 2);
    goldSilver.sort(() => Math.random() - 0.5);

    spotlights.innerHTML = "";
    goldSilver.slice(0, 3).forEach((member) => {
      spotlights.appendChild(buildMemberCard(member, true));
    });
  } catch (error) {
    spotlights.innerHTML = `<p class="status">The spotlights could not be loaded.</p>`;
    console.log(error);
  }
}

displaySpotlights();
showWeather(document.querySelector("#currentWeather"), document.querySelector("#forecast"));
