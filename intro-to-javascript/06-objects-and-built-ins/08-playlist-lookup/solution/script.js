function playlistSummary(durations, artists, title) {
  return `${durations.get(title) ?? "unknown"} | ${artists.size}`;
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
