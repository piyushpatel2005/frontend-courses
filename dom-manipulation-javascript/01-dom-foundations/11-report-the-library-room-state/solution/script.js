// Supplied input report from the preceding topic.
const room = document.querySelector("#room-input");
room.value = "East room";
document.querySelector("#current-room").textContent = room.value;
document.querySelector("#default-room").textContent = room.getAttribute("value");

function readNodeType(node) {
  return node.nodeType;
}

const label = document.querySelector("#room-label");
document.querySelector("#room-node-types").textContent =
  `${readNodeType(label)} / ${readNodeType(label.firstChild)}`;
