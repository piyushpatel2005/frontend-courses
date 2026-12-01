function calculateTotal(ticketCount, price) {
  return Number(ticketCount) * price;
}
// Supplied probe; leave this in place.
try {
  console.log(
    "Totals: " +
      `${calculateTotal(3n, 19.5)}|${calculateTotal(2n, 7.5)}|${calculateTotal(0n, 19.5)}|${calculateTotal(4n, 0)}|${typeof calculateTotal(1n, 2)}`,
  );
} catch (error) {
  console.log("Totals: pending" + " - " + String(error));
}
