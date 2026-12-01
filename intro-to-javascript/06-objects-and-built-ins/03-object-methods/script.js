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
console.log(
  `Names: ${fullName(student)} | ${fullName({ lastName: "Chen", firstName: "Ari" })}`,
);
console.log(
  `Name source: ${student.firstName} | ${student.lastName} | ${student.course}`,
);
// Separate record: a name-helper mistake must not spoil the course checkpoint.
const courseStudent = {
  firstName: "Jordan",
  lastName: "Lee",
  course: "JavaScript",
};
console.log(
  `Courses: ${courseName(courseStudent)} | ${courseName({ course: "CSS" })}`,
);
console.log(
  `Course source: ${courseStudent.firstName} | ${courseStudent.lastName} | ${courseStudent.course}`,
);
