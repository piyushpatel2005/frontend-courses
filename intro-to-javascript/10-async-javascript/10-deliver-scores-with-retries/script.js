function createScoreApi(failures) {
  let calls = 0;
  const api = async (score) => {
    calls += 1;
    if (calls <= failures) throw new Error("Temporary score outage");
    return { score, attempts: calls };
  };
  api.calls = () => calls;
  return api;
}
async function deliverScore(api, score, maxAttempts) {
  // TODO: Step 4 - reject invalid maxAttempts here, before any API call.
  // TODO: Step 1 - return the awaited api(score) result.
  // TODO: Step 2 - wrap that call in a bounded loop with try/catch.
  // TODO: Step 3 - rethrow the last error inside that catch.
}
globalThis.deliverScore = deliverScore;
async function reportDelivery() {
  // TODO: Step 5: Implement reportDelivery() using createScoreApi(2), score 87, and three total attempts.
  // Retry twice and log the successful score upload.
}
globalThis.reportDelivery = reportDelivery;
globalThis.initialDelivery = reportDelivery().catch((error) =>
  console.log(`Work incomplete: ${error.message}`),
);
