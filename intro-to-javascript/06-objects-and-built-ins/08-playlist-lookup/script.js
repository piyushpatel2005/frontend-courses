// TODO 1: Complete playlistSummary(durations, artists, title) to return the requested duration (or "unknown"), " | ", and the number of distinct artists.
function playlistSummary(durations, artists, title) {
  return "";
}
// Supplied probe; leave this in place.
try {
  console.log(
    "Playlist: " +
      [
        playlistSummary(
          new Map([["Orbit", 203]]),
          new Set(["Nova", "Kai", "Nova"]),
          "Orbit",
        ),
        playlistSummary(new Map([["Glow", 0]]), new Set(["Kai"]), "Glow"),
        playlistSummary(new Map(), new Set(), "Missing"),
      ].join(" / "),
  );
} catch (error) {
  console.log("Playlist: pending" + " - " + String(error));
}
