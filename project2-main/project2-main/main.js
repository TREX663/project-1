// Dynamic Events
const events = [
  { id: 1, title: "Global Health Conference", date: "March 12, 2025", location: "Algiers" },
  { id: 2, title: "Clinical Biology Workshop", date: "April 25, 2025", location: "Constantine" },
  { id: 3, title: "Health Science Day", date: "May 3, 2025", location: "Annaba" }
];

const eventsGrid = document.getElementById("eventsGrid");

events.forEach(event => {
  const div = document.createElement("div");
  div.className = "event-card";
  div.innerHTML = `
    <h3>${event.title}</h3>
    <p>${event.date} – ${event.location}</p>
    <a href="event.html?id=${event.id}">Details</a>
  `;
  eventsGrid.appendChild(div);
});

// Navbar toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
