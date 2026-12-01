function countAlerts(readings, threshold) {
  let count = 0;
  for (const mm of readings) {
    if (mm >= threshold) count += 1;
  }
  return count;
}
console.log(
  `alerts: ${countAlerts([3, 10, 17], 10)},${countAlerts([3, 10, 17], 15)},${countAlerts([], 10)}`,
);
