document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;

const menuBtn = document.querySelector("#menuBtn");
const siteNav = document.querySelector("#siteNav");

menuBtn.addEventListener("click", () => {
  siteNav.classList.toggle("open");
  menuBtn.classList.toggle("open");
});

const themeBtn = document.querySelector("#themeBtn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
