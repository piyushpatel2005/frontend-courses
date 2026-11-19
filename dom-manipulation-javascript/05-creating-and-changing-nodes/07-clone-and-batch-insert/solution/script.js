const list = document.querySelector("#plants");
const example = list.querySelector(".plant-card");
function copyCard(source) {
  return source.cloneNode(true);
}
for (const name of ["Basil", "Mint"]) {
  const copy = copyCard(example);
  if (copy !== null) {
    copy.querySelector(".plant-name").textContent = name;
    list.append(copy);
  }
}

