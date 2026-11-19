const label = document.querySelector(".featured-tool");
const row = label.parentElement;
row.children[0].textContent += " (available)";

function findCard(element) {
  // TODO: Step 1: Return the nearest article, including element itself.
  return null;
}

const card = findCard(label);
if (card !== null) {
  card.dataset.featured = "yes";
}
