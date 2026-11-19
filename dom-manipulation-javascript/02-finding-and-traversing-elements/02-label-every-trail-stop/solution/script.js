function markStops(stops) {
  stops.forEach((stop) => {
    stop.textContent += " — marked";
  });
}

markStops(document.querySelectorAll(".stop"));
