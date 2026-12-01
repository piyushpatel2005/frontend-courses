// TODO 1: Complete activeRegister(records) using filter followed by map. Return active students as "Name: Course" strings in input order, without modifying any records.
function activeRegister(records) {
  return [];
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
