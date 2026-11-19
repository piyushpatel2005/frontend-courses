let announcements = 0;
document.querySelector("#once").addEventListener("click", function () {
  announcements += 1;
  document.querySelector("#once-count").textContent = "Announcements: " + announcements;
}, { once: true });
let chimes = 0;
const chime = document.querySelector("#chime");
function ring() {
  chimes += 1;
  document.querySelector("#chime-count").textContent = "Chimes: " + chimes;
}
chime.addEventListener("click", ring);
document.querySelector("#disable").addEventListener("click", function () {
  // TODO 1: Remove the registered ring listener from chime.
});

