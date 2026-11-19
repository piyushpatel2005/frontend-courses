const board = document.querySelector("#notices");
const urgent = document.createElement("li");
urgent.textContent = "Bridge inspection today";
board.prepend(urgent);

const reminder = document.createElement("li");
reminder.textContent = "Bring water";
function placeBefore(parent, node, anchor) {
  // TODO 1: Insert node in parent immediately before anchor.
}
placeBefore(board, reminder, document.querySelector("#sunday"));
