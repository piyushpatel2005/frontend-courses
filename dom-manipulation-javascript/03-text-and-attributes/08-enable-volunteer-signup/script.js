const agreement = document.querySelector("#shift-agreement");
const joinShift = document.querySelector("#join-shift");
const shiftStatus = document.querySelector("#shift-status");
function updateShift() {
  // TODO: Step 1: Write the unchecked message when agreement is unchecked.
  // TODO: Step 2: Synchronize disabled with the opposite of checked.
  // TODO: Step 3: Write the ready message when disabled is absent.
}
agreement.addEventListener("change", updateShift);
updateShift();
