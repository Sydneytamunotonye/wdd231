document.querySelector("#timestamp").value = new Date().toISOString();

const links = document.querySelectorAll(".level-link");

links.forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById(link.dataset.modal).showModal();
  });
});

const closeButtons = document.querySelectorAll(".close-btn");

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    button.closest("dialog").close();
  });
});
