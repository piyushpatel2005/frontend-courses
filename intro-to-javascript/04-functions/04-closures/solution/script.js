function makeCounter() {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
}
const first = makeCounter();
const second = makeCounter();
console.log(`Counter calls: ${first()},${first()},${second()},${first()}`);
const counter = makeCounter();
console.log(`${counter()} | ${counter()} | ${counter()}`);
