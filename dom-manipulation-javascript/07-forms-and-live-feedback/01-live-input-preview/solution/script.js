const plot = document.querySelector("#plot");
const badge = document.querySelector("#badge");
function updateBadge() {
  badge.textContent = plot.value.trim() || "Untitled plot";
}
plot.addEventListener("input", updateBadge);