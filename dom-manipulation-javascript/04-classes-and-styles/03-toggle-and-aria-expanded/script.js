const routeToggle = document.querySelector("#route-toggle");
const routeDetails = document.querySelector("#route-details");
routeToggle.addEventListener("click", () => {
  // TODO 1: Replace false with the result of toggling is-open.
  const isOpen = false;
  routeDetails.hidden = !isOpen;
  routeToggle.setAttribute("aria-expanded", String(isOpen));
});
