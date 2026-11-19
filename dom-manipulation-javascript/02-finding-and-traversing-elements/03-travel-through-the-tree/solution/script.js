function getParent(element) {
  return element.parentElement;
}

function getFirstElementChild(element) {
  return element.children[0];
}

console.log(getParent(document.querySelector(".featured")));
console.log(getFirstElementChild(document.querySelector("article")));
