const button = document.getElementById("pulse-btn");
const message = document.getElementById("message");

const notes = [
  "A little love goes a long way.",
  "You built this. Keep going.",
  "Today is a good day to create.",
  "Small steps make big websites.",
  "Care in details is visible."
];

button.addEventListener("click", () => {
  const pick = notes[Math.floor(Math.random() * notes.length)];
  message.textContent = pick;
});
