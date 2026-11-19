const status = document.querySelector("#walk-status");
const firstDetail = document.querySelector(".detail");

function updateStatus(message) {
  status.textContent = message;
}

function updateMeeting(message) {
  firstDetail.textContent = message;
}

updateStatus("Walk confirmed");
updateMeeting("Meet at the bridge");
