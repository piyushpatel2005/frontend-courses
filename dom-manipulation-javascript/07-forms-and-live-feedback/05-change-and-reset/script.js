const pickupForm = document.querySelector("#pickup-form");
const windowChoice = document.querySelector("#window");
const pickupSummary = document.querySelector("#pickup-summary");
function renderPickup() {
  pickupSummary.textContent = windowChoice.value;
}
windowChoice.addEventListener("change", renderPickup);
pickupForm.addEventListener("reset", () => {
  // TODO 1: Schedule renderPickup after the native reset.
});