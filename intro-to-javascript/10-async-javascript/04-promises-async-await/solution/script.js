function delay(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}
async function loadMessage() {
  const msg = await globalThis.delay(10, "Hello Async");
  return msg.toUpperCase();
}
async function safeDivide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}
globalThis.delay = delay;
globalThis.loadMessage = loadMessage;
globalThis.safeDivide = safeDivide;
async function reportBroadcast() {
  const msg = await globalThis.loadMessage();
  const div = await globalThis.safeDivide(10, 2);
  console.log(`${msg} | 10/2 = ${div}`);
}
globalThis.reportBroadcast = reportBroadcast;
globalThis.initialBroadcast = reportBroadcast().catch((error) =>
  console.log(`Broadcast incomplete: ${error.message}`),
);
