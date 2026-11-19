function makeBudget(startingBalance) {
  let balance = startingBalance;
  return function spend(amount) {
    if (amount > balance) return null;
    balance -= amount;
    return balance;
  };
}
const budget = makeBudget(20);
console.log(`Successive: ${budget(3)},${budget(7)},${budget(10)}`);
const capped = makeBudget(10);
console.log(`Overdraw: ${capped(11)},${capped(4)},${capped(6)},${capped(1)}`);
const north = makeBudget(10);
const south = makeBudget(20);
console.log(`Independent: ${north(2)},${south(1)}`);
