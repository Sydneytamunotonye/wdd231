const menuButton = document.querySelector("#menu");
const nav = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuButton.classList.toggle("open");
});

document.querySelector("#year").textContent = new Date().getFullYear();
