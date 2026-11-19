function sumTo(limit) {
  let total = 0;
  for (let i = 1; i <= limit; i += 1) {
    total += i;
  }
  return total;
}
console.log(`sums: ${sumTo(0)},${sumTo(1)},${sumTo(4)}`);
