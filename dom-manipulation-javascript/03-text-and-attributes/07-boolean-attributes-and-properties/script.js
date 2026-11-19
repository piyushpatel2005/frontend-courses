const consent = document.querySelector("#tour-consent");
const reserve = document.querySelector("#reserve-tour");
const status = document.querySelector("#booking-status");

function updateBooking() {
  // TODO: Step 1: Set disabled to the opposite of the current checked state.
  if (reserve.hasAttribute("disabled")) {
    status.textContent = "Agree to the tour instructions first.";
  } else {
    status.textContent = "Tour booking is ready.";
  }
}

consent.addEventListener("change", updateBooking);
updateBooking();
