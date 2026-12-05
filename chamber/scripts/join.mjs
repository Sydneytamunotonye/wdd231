document.querySelector("#timestamp").value = new Date().toISOString();

const links = document.querySelectorAll(".level-link");

links.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const modal = document.getElementById(link.dataset.modal);
    modal.showModal();
  });
});

const closeButtons = document.querySelectorAll(".close-btn");

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});
