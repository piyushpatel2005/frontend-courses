const trailLink = document.querySelector("#trail-link");
const linkStatus = document.querySelector("#link-status");
const previousDestination = trailLink.getAttribute("href");

function setDestination(link, address) {
  link.setAttribute("href", address);
}

function setAccessibleName(link, name) {
  link.setAttribute("aria-label", name);
}

setDestination(trailLink, "https://example.org/trails");
setAccessibleName(trailLink, "Explore the local trail map");
linkStatus.textContent = `Link moved from ${previousDestination} to ${trailLink.getAttribute("href")}`;
