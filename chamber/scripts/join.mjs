document.querySelector("#timestamp").value = new Date().toISOString();

const npModal = document.querySelector("#np-modal");
const bronzeModal = document.querySelector("#bronze-modal");
const silverModal = document.querySelector("#silver-modal");
const goldModal = document.querySelector("#gold-modal");

document.querySelector("#np-btn").addEventListener("click", () => {
  npModal.showModal();
});

document.querySelector("#bronze-btn").addEventListener("click", () => {
  bronzeModal.showModal();
});

document.querySelector("#silver-btn").addEventListener("click", () => {
  silverModal.showModal();
});

document.querySelector("#gold-btn").addEventListener("click", () => {
  goldModal.showModal();
});

document.querySelector("#np-close").addEventListener("click", () => {
  npModal.close();
});

document.querySelector("#bronze-close").addEventListener("click", () => {
  bronzeModal.close();
});

document.querySelector("#silver-close").addEventListener("click", () => {
  silverModal.close();
});

document.querySelector("#gold-close").addEventListener("click", () => {
  goldModal.close();
});
