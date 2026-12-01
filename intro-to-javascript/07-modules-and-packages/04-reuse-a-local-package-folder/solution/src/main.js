import { shifts } from "./data/shifts.js";
import { formatShift } from "./packages/shift-labels/index.js";
// Supplied preview display; leave unchanged.
function display(text) {
  document.querySelector("#result").textContent = text;
}
display(`Shift: ${formatShift(shifts[0])}`);
