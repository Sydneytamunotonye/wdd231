import { courses } from "./courses.mjs";

document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;

const menuButton = document.querySelector("#menu");
const nav = document.querySelector("#nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuButton.classList.toggle("open");
});

const courseList = document.querySelector("#course-list");
const creditsText = document.querySelector("#credits");
const allButton = document.querySelector("#all");
const wddButton = document.querySelector("#wdd");
const cseButton = document.querySelector("#cse");

function showCourses(list) {
  courseList.innerHTML = "";

  list.forEach((course) => {
    const card = document.createElement("div");
    card.classList.add("course");

    let status = "In progress";
    if (course.completed) {
      card.classList.add("completed");
      status = "Completed";
    }

    card.innerHTML = `
      <h3>${course.subject} ${course.number}</h3>
      <p>${course.title}</p>
      <p>${course.credits} credits</p>
      <p class="status">${status}</p>
    `;
    courseList.appendChild(card);
  });

  const total = list.reduce((sum, course) => sum + course.credits, 0);
  creditsText.textContent = `The total credits for the courses listed above is ${total}`;
}

function setActive(button) {
  allButton.classList.remove("active");
  wddButton.classList.remove("active");
  cseButton.classList.remove("active");
  button.classList.add("active");
}

allButton.addEventListener("click", () => {
  showCourses(courses);
  setActive(allButton);
});

wddButton.addEventListener("click", () => {
  showCourses(courses.filter((course) => course.subject === "WDD"));
  setActive(wddButton);
});

cseButton.addEventListener("click", () => {
  showCourses(courses.filter((course) => course.subject === "CSE"));
  setActive(cseButton);
});

showCourses(courses);
