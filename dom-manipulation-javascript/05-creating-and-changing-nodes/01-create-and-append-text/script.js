function makeSupply(label) {
  // TODO 1: Return a new detached li with label as its text.
  return null;
}
// Supplied insertion: a null starter result must not become visible text.
const item = makeSupply("Watering cans");
if (item !== null) document.querySelector("#supplies").append(item);
