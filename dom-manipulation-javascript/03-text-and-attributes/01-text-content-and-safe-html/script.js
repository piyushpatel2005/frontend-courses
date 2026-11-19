// Supplied safe display; this string is an offline example of visitor input.
const boardNote = document.querySelector("#board-note");
const visitorNote = "I brought <seedlings> today";
boardNote.textContent = visitorNote;

function readText(element) {
  // TODO: Step 1: Return all descendant text without markup.
  return "";
}

console.log(readText(boardNote));
