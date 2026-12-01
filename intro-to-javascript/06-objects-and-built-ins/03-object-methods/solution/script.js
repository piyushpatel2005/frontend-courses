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
