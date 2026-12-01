import { firstShiftText } from "./format/shift.js";
// Supplied preview display; no DOM edits are required.
document.querySelector("#result").textContent =
  firstShiftText() || "Garden meetup — 2 volunteers";
