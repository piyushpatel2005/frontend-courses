const coords = [40.7128, -74.006];
const stops = ["Harbor", "Museum", "Library"];

const [latitude, longitude] = coords;
console.log(`Coordinates: ${latitude} | ${longitude}`);

const [firstStop, , lastStop] = stops;
console.log(`Stops: ${firstStop} | ${lastStop}`);

function swapPair([a, b]) {
  return [b, a];
}

// Supplied probes: leave these in place.
const pair = [1, 2];
console.log(
  `Swaps: ${swapPair(pair).join(",")} | ${swapPair(["a", "b"]).join(",")}`,
);
console.log(`Source: ${pair.join(",")}`);
