import { shifts } from "./data/shifts.js";
// TODO 2: Import through the local entry and add the Shift prefix.
import { formatShift } from "./format/shift.js";
// Supplied preview display; leave unchanged.
function display(text) {
  document.querySelector("#result").textContent = text;
}
display(formatShift(shifts[0]));
