const form = document.querySelector("#rsvp");
const attendee = document.querySelector("#attendee");
const status = document.querySelector("#rsvp-status");
function markInvalid() {
  attendee.setAttribute("aria-invalid", "true");
  attendee.focus();
}
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = attendee.value.trim();
  if (!name) {
    markInvalid();
    status.textContent = "Enter your name to reserve a seat.";

    return;
  }
  attendee.removeAttribute("aria-invalid");
  status.textContent = `Seat reserved for ${name}.`;
});