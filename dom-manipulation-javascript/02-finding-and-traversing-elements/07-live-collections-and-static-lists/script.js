function findLive(className) {
  // TODO: Step 1: Return the live collection for className.
  return [];
}

const live = findLive("sighting");
const staticList = document.querySelectorAll(".sighting");
staticList.forEach((entry) => {
  entry.textContent += " — checked";
});
// Supplied insertion; node creation is practiced in its own module.
const next = document.createElement("li");
next.className = "sighting";
next.textContent = "Heron — new";
document.querySelector("#sightings").appendChild(next);
document.querySelector("#live-count").textContent = live.length;
document.querySelector("#static-count").textContent = staticList.length;
