function findStatus(card) {
  return card.querySelector(".status");
}

const card = document.querySelector("#soup-card");
const status = findStatus(card);
if (status !== null) {
  status.textContent = "Ready to serve";
}
