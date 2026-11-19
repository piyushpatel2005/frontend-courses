function snapshot(collection) {
  // TODO: Step 1: Return an array of the collection's current entries.
  return [];
}

// Supplied setup: process originals, then add their backups.
const liveStations = document.getElementsByClassName("station");
const initialStations = document.querySelectorAll(".station");
const originalStations = snapshot(liveStations);
const stations = document.querySelector("#stations");
originalStations.forEach((station) => {
  station.textContent += " — staffed";
});
originalStations.forEach((station) => {
  const name = station.textContent.replace(" — staffed", "").trim();
  const backup = document.createElement("li");
  backup.className = "station";
  backup.textContent = `${name} — backup`;
  stations.appendChild(backup);
});
document.querySelector("#live-count").textContent = liveStations.length;
document.querySelector("#static-count").textContent = initialStations.length;
