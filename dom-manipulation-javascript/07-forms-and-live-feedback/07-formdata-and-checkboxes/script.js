const form = document.querySelector("#seed-form");
const status = document.querySelector("#seed-status");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const visitor = String(data.get("visitor") ?? "").trim();
  // TODO 1: Read every current interest value from data.
  const interests = [];
  if (!visitor) {
    status.textContent = "Enter your name first.";
    return;
  }
  const choices = interests.length ? interests.join(", ") : "no seeds yet";
  status.textContent = `${visitor} requested ${choices}.`;
});
