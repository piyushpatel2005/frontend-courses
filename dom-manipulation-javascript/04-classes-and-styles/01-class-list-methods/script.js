const programme = document.querySelector("#programme");
const programmeStatus = document.querySelector("#programme-status");
function markProgramme() {
  // TODO 1: Add the active class without replacing other classes.
}

document.querySelector("#mark-programme").addEventListener("click", () => {
  markProgramme();
  programmeStatus.textContent = `Marked: ${programme.classList.contains("active")}`;
});
document.querySelector("#clear-programme").addEventListener("click", () => {
  programme.classList.remove("active");
  programmeStatus.textContent = `Marked: ${programme.classList.contains("active")}`;
});
