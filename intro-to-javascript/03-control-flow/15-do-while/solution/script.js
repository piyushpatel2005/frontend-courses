function countAttempts(limit) {
  let attempts = 0;
  do {
    attempts += 1;
  } while (attempts < limit);
  return attempts;
}
console.log(
  `attempts: ${countAttempts(0)},${countAttempts(1)},${countAttempts(3)}`,
);
