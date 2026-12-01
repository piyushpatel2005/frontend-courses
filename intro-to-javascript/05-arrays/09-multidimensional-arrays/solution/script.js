const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

function matrixSum(matrix) {
  let sum = 0;
  for (const row of matrix) {
    for (const value of row) sum += value;
  }
  return sum;
}

function diagonal(matrix) {
  const result = [];
  for (let i = 0; i < matrix.length; i++) {
    result.push(matrix[i][i]);
  }
  return result;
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
