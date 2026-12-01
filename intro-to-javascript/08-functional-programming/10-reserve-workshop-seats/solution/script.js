// Supplied validation; leave this helper unchanged.
function isValidRequest(requested, available) {
  return Number.isInteger(requested) && requested > 0 && requested <= available;
}

function reserveSeats(requested, available, callback) {
  if (!isValidRequest(requested, available)) {
    callback(new Error("Invalid seat request"), null);
    return;
  }
  callback(null, { reserved: requested, remaining: available - requested });
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const inputs = [
          [2, 5],
          [5, 5],
          [1, 1],
          [0, 5],
          [-1, 5],
          [1.5, 5],
          [6, 5],
          ["2", 5],
          [NaN, 5],
          [Infinity, 5],
          [1, 0],
        ];
        return inputs.every(([requested, available]) => {
          const calls = [];
          reserveSeats(requested, available, (error, result) =>
            calls.push([error, result]),
          );
          if (calls.length !== 1) return false;
          const [error, result] = calls[0];
          if (isValidRequest(requested, available)) {
            return (
              error === null &&
              result.reserved === requested &&
              result.remaining === available - requested
            );
          }
          return (
            error instanceof Error &&
            error.message === "Invalid seat request" &&
            result === null
          );
        });
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
