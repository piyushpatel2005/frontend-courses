function guestSign(name, seat) {
  return `Guest: ${name.trim()}
Seat: ${seat}`;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      JSON.stringify([guestSign(" Lee ", "C4"), guestSign(" Jo Lee ", "A1")]),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
