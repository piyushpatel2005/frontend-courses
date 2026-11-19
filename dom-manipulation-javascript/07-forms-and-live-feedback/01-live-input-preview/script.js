const plot = document.querySelector("#plot");
const badge = document.querySelector("#badge");
function updateBadge() {
  badge.textContent = plot.value.trim() || "Untitled plot";
}
// TODO 1: Connect updateBadge to plot's input event.