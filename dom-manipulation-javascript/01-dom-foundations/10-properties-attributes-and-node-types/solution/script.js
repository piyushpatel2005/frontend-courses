const seed = document.querySelector("#seed-name");
seed.value = "Basil";

function readCurrent(input) {
  return input.value;
}

function readDefault(input) {
  return input.getAttribute("value");
}

document.querySelector("#current-value").textContent = readCurrent(seed);
document.querySelector("#original-value").textContent = readDefault(seed);
