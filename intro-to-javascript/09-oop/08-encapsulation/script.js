class Stack {
  // TODO 1: Initialize the private array.
  #items = null;
  get initialized() {
    return Array.isArray(this.#items);
  }
  // TODO 2: Return the number of stored items.
  get size() {}
  // TODO 3: Append item.
  push(item) {}
  // TODO 4: Remove and return the last item.
  pop() {
    return "not implemented";
  }
  // TODO 5: Read the last item without removing it.
  peek() {}
  // TODO 6: Return whether there are no items.
  get isEmpty() {}
}
// Supplied guard: an uninitialized array may throw in completed methods.
try {
  const stack = new Stack();
  stack.push(10);
  stack.push(20);
  // TODO 7: Log the supplied stack size and top.

  // Supplied checkpoints. Do not replace them with fixed answers.
  console.log(`CHECK initialized: ${new Stack().initialized}`);
  console.log(`CHECK size: ${new Stack().size}`);
  const pushed = new Stack();
  pushed.push(10);
  pushed.push(20);
  console.log(`CHECK push: ${pushed.size}`);
  console.log(
    `CHECK pop: ${pushed.pop()} | remaining: ${pushed.size} | empty: ${new Stack().pop()}`,
  );
  const peeked = new Stack();
  peeked.push(5);
  peeked.push(15);
  console.log(
    `CHECK peek: ${peeked.peek()} | size: ${peeked.size} | empty: ${new Stack().peek()}`,
  );
  const empty = new Stack();
  const before = empty.isEmpty;
  empty.push(1);
  console.log(`CHECK empty: ${before},${empty.isEmpty}`);
} catch (error) {
  console.log("Unfinished stack:", error.message);
}
