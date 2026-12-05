const url = "data/members.json";

export async function getMembers() {
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

function getLevel(level) {
  if (level === 3) {
    return "Gold Member";
  } else if (level === 2) {
    return "Silver Member";
  } else {
    return "Member";
  }
}

// home page cards use h3 and leave out the email
export function buildMemberCard(member, isHome = false) {
  const card = document.createElement("article");
  card.classList.add("member");

  const heading = isHome ? "h3" : "h2";
  const phoneLink = member.phone.replaceAll(" ", "");
  const site = member.website.replace("https://www.", "");

  let email = "";
  if (!isHome) {
    email = `<p class="email"><span class="label">Email: </span><a href="mailto:${member.email}">${member.email}</a></p>`;
  }

  card.innerHTML = `
    <div class="member-head">
      <${heading}>${member.name}</${heading}>
      <p class="tagline">${member.tagline}</p>
    </div>
    <div class="member-body">
      <img src="images/${member.image}" alt="${member.name} logo" width="200" height="200" loading="lazy">
      <div class="member-info">
        <p class="address"><span class="label">Address: </span>${member.address}</p>
        ${email}
        <p class="phone"><span class="label">Phone: </span><a href="tel:${phoneLink}">${member.phone}</a></p>
        <p class="website"><span class="label">URL: </span><a href="${member.website}">${site}</a></p>
        <p class="level level-${member.membershipLevel}">${getLevel(member.membershipLevel)}</p>
      </div>
    </div>`;

  return card;
}
