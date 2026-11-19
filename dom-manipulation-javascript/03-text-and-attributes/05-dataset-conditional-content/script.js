function readStatus(card) {
  // TODO: Step 1: Read the card's data-status value unchanged.
  return null;
}

const gardenCard = document.querySelector("#garden-card");
const gardenMessage = document.querySelector("#garden-message");
if (readStatus(gardenCard) === "open") {
  gardenMessage.textContent = "Garden visits are open today.";
} else {
  gardenMessage.textContent = "Garden visits are closed today.";
}
