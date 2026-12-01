import formatHeading, { eventLabel } from "./labels.js";
// Supplied preview display; leave unchanged.
function display(text) {
  document.querySelector("#result").textContent = text;
}
display(formatHeading(eventLabel));
