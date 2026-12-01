function formatPickup(name, item, quantity) {
  return `Hi ${name.trim()}, pickup: ${quantity} ${item}.`;
}

// TODO 1: Complete buildPickupList(requests) by mapping records through the supplied formatPickup() and joining with newlines. Return "" for no requests and leave input records unchanged.
function buildPickupList(requests) {
  return "";
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const r = [
          { name: " Sal ", item: "rice bags", quantity: 4 },
          { name: "Jo", item: "tea", quantity: 1 },
        ];
        const before = JSON.stringify(r);
        return `${JSON.stringify(buildPickupList(r))}|${JSON.stringify(buildPickupList([]))}|${JSON.stringify(r) === before}`;
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
