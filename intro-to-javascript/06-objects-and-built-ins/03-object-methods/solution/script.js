function fullName(record) {
  const { firstName, lastName } = record;
  return `${firstName} ${lastName}`;
}

function courseName(record) {
  const { course: subject } = record;
  return subject;
}

// Supplied probes: leave these in place.
const student = { firstName: "Jordan", lastName: "Lee", course: "JavaScript" };
console.log(`Names: ${fullName(student)} | ${fullName({ lastName: "Chen", firstName: "Ari" })}`);
console.log(`Courses: ${courseName(student)} | ${courseName({ course: "CSS" })}`);
console.log(`Source: ${student.firstName} | ${student.lastName} | ${student.course}`);
