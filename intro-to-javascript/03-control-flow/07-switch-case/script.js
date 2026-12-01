function getDayType(day) {
  switch (day) {
    // TODO 1: Add the weekend cases.
    // TODO 2: Add the weekday cases.
    // TODO 3: Return Unknown for the default.
    default:
      return undefined;
  }
}

console.log(`Weekends: ${getDayType("Saturday")},${getDayType("Sunday")}`);
console.log(
  `Weekdays: ${getDayType("Monday")},${getDayType("Tuesday")},${getDayType("Wednesday")},${getDayType("Thursday")},${getDayType("Friday")}`,
);
console.log(
  `Unknown names: ${getDayType("Holiday")},${getDayType("saturday")}`,
);
