class TokenCounter {
  #remaining;
  constructor(tokens) {
    this.#remaining = tokens;
  }
  consume() {
    if (this.#remaining === 0) return false;
    this.#remaining -= 1;
    return true;
  }
  get remaining() {
    // TODO 1: Read the private remaining count.
    return undefined;
  }
}
// Supplied probes; leave these in place.
const counter = new TokenCounter(2);
const other = new TokenCounter(5);
console.log("initial:", counter.remaining, other.remaining);
counter.consume();
console.log("after one:", counter.remaining, other.remaining);
counter.consume();
counter.consume();
console.log("empty:", counter.remaining);
