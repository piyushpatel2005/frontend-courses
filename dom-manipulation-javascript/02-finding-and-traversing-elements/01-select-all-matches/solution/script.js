function findAll(selector) {
  return document.querySelectorAll(selector);
}

console.log(findAll(".stall").length);
console.log(findAll(".missing").length);
