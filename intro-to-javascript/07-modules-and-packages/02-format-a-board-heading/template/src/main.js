// TODO 2: Import and use the default formatter.
import { eventLabel } from "./labels.js";
// Supplied preview display; leave unchanged.
function display(text) {
  document.querySelector("#result").textContent = text;
}
display(`Next: ${eventLabel}`);
