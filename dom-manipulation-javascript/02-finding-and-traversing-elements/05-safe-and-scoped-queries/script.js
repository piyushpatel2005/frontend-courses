function findStatus(card) {
  // TODO: Step 1: Search inside card for its status.
  return null;
}

const card = document.querySelector("#soup-card");
const status = findStatus(card);
if (status !== null) {
  status.textContent = "Ready to serve";
}
