function findById(id) {
  return document.getElementById(id);
}

console.log(Boolean(findById("page-title")));
console.log(findById("missing") === null);
