import { shifts } from "../data/shifts.js";
export function formatShift(shift) {
  return `${shift.label} at ${shift.location} — ${shift.volunteers} volunteers`;
}
export function firstShiftText() {
  return formatShift(shifts[0]);
}
