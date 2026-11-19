const label = document.querySelector(".featured-tool");
const row = label.parentElement;
row.children[0].textContent += " (available)";

function findCard(element) {
  return element.closest("article");
}

const card = findCard(label);
if (card !== null) {
  card.dataset.featured = "yes";
}
