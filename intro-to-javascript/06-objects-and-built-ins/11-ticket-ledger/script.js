// TODO 1: Complete calculateTotal(ticketCount, price) to convert the small BigInt count to Number and multiply it by the supplied Number price.
function calculateTotal(ticketCount, price) {
  return null;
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
