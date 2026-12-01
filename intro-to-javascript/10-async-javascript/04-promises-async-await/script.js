function delay(ms, value) {
  // TODO: Step 1 - return a Promise fulfilled by the requested timer.
}
async function loadMessage() {
  // TODO: Step 2 - await the delayed message and uppercase its result.
}
async function safeDivide(a, b) {
  // TODO: Step 4 - reject zero divisors before returning a quotient.
  // TODO: Step 3 - return the quotient for a nonzero divisor.
}
globalThis.delay = delay;
globalThis.loadMessage = loadMessage;
globalThis.safeDivide = safeDivide;
async function reportBroadcast() {
  // TODO: Step 5 - await both helpers and log their returned values.
}
globalThis.reportBroadcast = reportBroadcast;
globalThis.initialBroadcast = reportBroadcast().catch((error) =>
  console.log(`Broadcast incomplete: ${error.message}`),
);
