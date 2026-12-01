class BankAccount {
  // TODO 1: Store owner and initialBalance on this instance.
  constructor(owner, initialBalance = 0) {}
  // TODO 2: Return this account's balance.
  getBalance() {}
  // TODO 3: Add positive amounts only.
  deposit(amount) {}
  // TODO 4: Reject nonpositive or unaffordable withdrawals; otherwise subtract and return true.
  withdraw(amount) {}
  // TODO 5: Return the account description.
  toString() {}
}
const account = new BankAccount("Alice", 100);
// Supplied transactions for the final description.
account.deposit(50);
account.withdraw(30);
// TODO 6: Log the current description with the prefix "account result: ".

// Supplied checkpoints. Do not replace them with fixed answers.
console.log(
  `CHECK constructor: ${new BankAccount("Alice", 100).owner},${new BankAccount("Alice", 100).balance} | default: ${new BankAccount("Jo").balance}`,
);
console.log(`CHECK balance: ${new BankAccount("Alice", 100).getBalance()}`);
const deposits = new BankAccount("Test", 0);
deposits.deposit(50);
deposits.deposit(-20);
deposits.deposit(0);
console.log(`CHECK deposit: ${deposits.getBalance()}`);
const withdrawals = new BankAccount("Test", 100);
const results = [30, 100, -1, 0, 70].map((amount) =>
  withdrawals.withdraw(amount),
);
console.log(
  `CHECK withdraw: ${results.join(",")} | balance: ${withdrawals.getBalance()}`,
);
console.log(
  `CHECK description: ${account.toString()} | ${new BankAccount("Jo", 20).toString()}`,
);
