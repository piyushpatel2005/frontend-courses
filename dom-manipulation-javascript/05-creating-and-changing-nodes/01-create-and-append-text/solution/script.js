function makeSupply(label) {
  const supply = document.createElement("li");
  supply.textContent = label;
  return supply;
}
// Supplied insertion: a null starter result must not become visible text.
const item = makeSupply("Watering cans");
if (item !== null) document.querySelector("#supplies").append(item);
