// Supplied input report from the preceding topic.
const room = document.querySelector("#room-input");
room.value = "East room";
document.querySelector("#current-room").textContent = room.value;
document.querySelector("#default-room").textContent = room.getAttribute("value");

function readNodeType(node) {
  // TODO: Step 1: Return the node's type number.
  return 0;
}

const label = document.querySelector("#room-label");
document.querySelector("#room-node-types").textContent =
  `${readNodeType(label)} / ${readNodeType(label.firstChild)}`;
