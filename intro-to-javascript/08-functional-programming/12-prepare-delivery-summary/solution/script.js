// Supplied completed helpers; leave them unchanged.
function pipeSteps(value, steps) {
  return steps.reduce((current, step) => step(current), value);
}
function deliveredOnly(deliveries) {
  return deliveries.filter((parcel) => parcel.status === "delivered");
}
function weightsInKg(deliveries) {
  return deliveries.map((parcel) => parcel.weightGrams / 1000);
}
function summarizeWeights(weights) {
  return {
    count: weights.length,
    totalKg: weights.reduce((sum, kg) => sum + kg, 0),
  };
}

function summaryFor(deliveries) {
  return pipeSteps(deliveries, [deliveredOnly, weightsInKg, summarizeWeights]);
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const deliveries = [
          { status: "delivered", weightGrams: 1500 },
          { status: "in transit", weightGrams: 5000 },
          { status: "delivered", weightGrams: 2000 },
        ];
        const before = JSON.stringify(deliveries);
        const result = summaryFor(deliveries);
        const unchanged = JSON.stringify(deliveries) === before;
        const empty = summaryFor([]);
        const none = summaryFor([{ status: "cancelled", weightGrams: 900 }]);
        const zero = summaryFor([{ status: "delivered", weightGrams: 0 }]);
        return (
          unchanged &&
          result.count === 2 &&
          result.totalKg === 3.5 &&
          empty.count === 0 &&
          empty.totalKg === 0 &&
          none.count === 0 &&
          none.totalKg === 0 &&
          zero.count === 1 &&
          zero.totalKg === 0
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
