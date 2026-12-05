const params = new URLSearchParams(window.location.search);
const results = document.querySelector("#results");

const levels = {
  np: "NP Membership",
  bronze: "Bronze Membership",
  silver: "Silver Membership",
  gold: "Gold Membership",
};

function addRow(list, label, value) {
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  list.appendChild(dt);
  list.appendChild(dd);
}

if (params.get("first")) {
  const list = document.createElement("dl");
  list.classList.add("summary-list");

  addRow(list, "First Name", params.get("first"));
  addRow(list, "Last Name", params.get("last"));
  addRow(list, "Email", params.get("email"));
  addRow(list, "Mobile Phone", params.get("phone"));
  addRow(list, "Business Name", params.get("business"));
  addRow(list, "Membership Level", levels[params.get("membership")]);
  addRow(list, "Application Date", new Date(params.get("timestamp")).toLocaleString());

  results.innerHTML = "";
  results.appendChild(list);
}
