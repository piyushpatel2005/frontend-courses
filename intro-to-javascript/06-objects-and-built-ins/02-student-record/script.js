function updateScore(record, newScore) {
  // TODO: Step 1: Update the score on the supplied record.
}

function enroll(record) {
  // TODO: Step 2: Set the supplied record status to enrolled.
}

// Supplied probes: leave these in place.
const student = { name: "Riley", course: "JavaScript", score: 88 };
updateScore(student, 92);
console.log(`Score: ${student.name} | ${student.course} | ${student.score}`);
const other = { name: "Ari", score: 7 };
updateScore(other, 0);
console.log(`Zero: ${other.name} | ${other.score}`);
const newcomer = { name: "Lee", score: 80 };
enroll(newcomer);
console.log(`Added: ${newcomer.name} | ${newcomer.score} | ${newcomer.status}`);
const returning = { name: "Sam", status: "pending" };
enroll(returning);
console.log(`Replaced: ${returning.name} | ${returning.status}`);
