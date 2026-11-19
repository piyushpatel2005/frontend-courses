const list = document.querySelector("#messages");
function findRemoveButton(event) {
  // TODO 1: Find the closest matching button from event.target, or return null.
  return null;
}
list.addEventListener("click", function (event) {
  const button = findRemoveButton(event);
  if (!button || !event.currentTarget.contains(button)) return;
  button.closest("li").remove();
});

document.querySelector("#add").addEventListener("click", function () {
  const item = document.createElement("li");
  item.append(document.createTextNode("Fresh message "));
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.remove = "";
  button.textContent = "Remove";
  item.append(button);
  list.append(item);
});
