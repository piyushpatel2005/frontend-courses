function formatPickup(name, item, quantity) {
  return `Hi ${name.trim()}, pickup: ${quantity} ${item}.`;
}

function buildPickupList(requests) {
  return requests
    .map((request) =>
      formatPickup(request.name, request.item, request.quantity),
    )
    .join("\n");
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
