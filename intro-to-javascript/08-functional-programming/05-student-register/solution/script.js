function activeRegister(records) {
  return records
    .filter((student) => student.active)
    .map((student) => `${student.name}: ${student.course}`);
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const records = [
          { name: "Ari", course: "JavaScript", active: true },
          { name: "Bea", course: "CSS", active: false },
          { name: "Chen", course: "JavaScript", active: true },
        ];
        const before = JSON.stringify(records);
        const result = activeRegister(records);
        const unchanged = JSON.stringify(records) === before;
        return (
          unchanged &&
          Array.isArray(result) &&
          result.join(" | ") === "Ari: JavaScript | Chen: JavaScript" &&
          activeRegister([
            { name: "Jo", course: "Art", active: true },
          ]).join() === "Jo: Art" &&
          activeRegister([{ name: "Kai", course: "Music", active: false }])
            .length === 0 &&
          activeRegister([]).length === 0
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
