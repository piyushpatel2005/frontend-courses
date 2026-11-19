function hasCompleteGroups(count) {
  return count % 6 === 0;
}
console.log(`groups: ${hasCompleteGroups(18)},${hasCompleteGroups(20)}`);
