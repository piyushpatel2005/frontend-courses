function makeBudget(startingBalance) {
  let balance = startingBalance;
  return function spend(amount) {
    // TODO 2: Reject an amount larger than balance.
    // TODO 1: Subtract amount and return the new balance.
    return undefined;
  };
}
const budget = makeBudget(20);
console.log(`Successive: ${budget(3)},${budget(7)},${budget(10)}`);
const capped = makeBudget(10);
console.log(`Overdraw: ${capped(11)},${capped(4)},${capped(6)},${capped(1)}`);
// TODO 3: Log spending from two independent budgets.
