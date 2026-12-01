function sumArray(numbers) {
  let total = 0;
  for (const number of numbers) {
    total += number;
  }
  return total;
}
console.log(
  `sums: ${sumArray([2])},${sumArray([1, 2, 3, 4, 5])},${sumArray([10, -5, 5])},${sumArray([])}`,
);
