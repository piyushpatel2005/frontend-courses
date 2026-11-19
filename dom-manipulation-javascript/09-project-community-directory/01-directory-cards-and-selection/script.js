const tools = document.querySelector("#tools");
const toolName = document.querySelector("#tool-name");
const loanNote = document.querySelector("#loan-note");
tools.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || !tools.contains(button)) return;
  const item = button.closest("li");
  // TODO 1: Move the selected class from the previous tool to item.
  toolName.textContent = item.dataset.tool;
  loanNote.textContent = item.dataset.note;
});
