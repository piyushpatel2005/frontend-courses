function findElement(selector) {
  return document.querySelector(selector);
}

console.log(Boolean(findElement("#garden-status")));
console.log(findElement(".missing") === null);
