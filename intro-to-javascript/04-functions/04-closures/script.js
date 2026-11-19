function makeCounter() {
  // TODO 1: Return a function with a remembered count.
  return () => undefined;
}
const first = makeCounter();
const second = makeCounter();
console.log(`Counter calls: ${first()},${first()},${second()},${first()}`);
// TODO 2: Create a fresh counter and log three calls.
