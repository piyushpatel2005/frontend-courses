const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

function matrixSum(matrix) {
  // TODO: Step 1: Total every value in every row.
  return undefined;
}

function diagonal(matrix) {
  // TODO: Step 2: Collect values whose row and column indices match.
  return [];
}

// Supplied probes: leave these in place.
console.log(
  `Sums: ${matrixSum(grid)},${matrixSum([[1, 2], [], [3]])},${matrixSum([])},${matrixSum([[-3, 1]])}`,
);
console.log(
  `Diagonals: ${diagonal(grid).join(",")} | ${diagonal([
    [4, 2],
    [3, 8],
  ]).join(",")} | ${diagonal([[6]]).join(",")} | ${diagonal([]).length}`,
);
