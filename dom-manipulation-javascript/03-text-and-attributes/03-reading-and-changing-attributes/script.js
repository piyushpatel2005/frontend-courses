const trailLink = document.querySelector("#trail-link");
const linkStatus = document.querySelector("#link-status");
const previousDestination = trailLink.getAttribute("href");

function setDestination(link, address) {
  // TODO: Step 1: Set the href attribute to address.
}

function setAccessibleName(link, name) {
  // TODO: Step 2: Set the aria-label attribute to name.
}

setDestination(trailLink, "https://example.org/trails");
setAccessibleName(trailLink, "Explore the local trail map");
linkStatus.textContent = `Link moved from ${previousDestination} to ${trailLink.getAttribute("href")}`;
