// TODO 1: Complete activateStudents(students) to return a new array of new records, preserving every property but setting active to true. Leave the original array and records unchanged, including when a record is already active.
function activateStudents(students) {
  return undefined;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const students = [
          { name: "Ari", course: "JavaScript", active: false },
          { name: "Bea", course: "CSS", active: true, level: 2 },
        ];
        const before = JSON.stringify(students);
        const result = activateStudents(students);
        const unchanged = JSON.stringify(students) === before;
        if (!Array.isArray(result) || result.length !== 2) return false;
        const fresh =
          result !== students &&
          result[0] !== students[0] &&
          result[1] !== students[1];
        const values =
          result[0].name === "Ari" &&
          result[0].course === "JavaScript" &&
          result[0].active === true &&
          result[1].active === true &&
          result[1].level === 2;
        result[0].name = "Changed";
        const empty = [];
        const emptyResult = activateStudents(empty);
        return (
          unchanged &&
          fresh &&
          values &&
          JSON.stringify(students) === before &&
          Array.isArray(emptyResult) &&
          emptyResult.length === 0 &&
          emptyResult !== empty
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
