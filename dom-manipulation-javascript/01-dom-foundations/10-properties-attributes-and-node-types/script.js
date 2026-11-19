const seed = document.querySelector("#seed-name");
seed.value = "Basil";

function readCurrent(input) {
  // TODO: Step 1: Return the current input value.
  return "";
}

function readDefault(input) {
  // TODO: Step 2: Return the HTML value attribute.
  return "";
}

document.querySelector("#current-value").textContent = readCurrent(seed);
document.querySelector("#original-value").textContent = readDefault(seed);
