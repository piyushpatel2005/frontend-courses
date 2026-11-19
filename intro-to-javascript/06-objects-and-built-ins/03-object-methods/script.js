function fullName(record) {
  // TODO: Step 1: Destructure both name properties and return the full name.
  return "";
}

function courseName(record) {
  // TODO: Step 2: Read course into the local name subject and return it.
  return "";
}

// Supplied probes: leave these in place.
const student = { firstName: "Jordan", lastName: "Lee", course: "JavaScript" };
console.log(`Names: ${fullName(student)} | ${fullName({ lastName: "Chen", firstName: "Ari" })}`);
console.log(`Courses: ${courseName(student)} | ${courseName({ course: "CSS" })}`);
console.log(`Source: ${student.firstName} | ${student.lastName} | ${student.course}`);
