function createStudent(name, course, score) {
  // TODO: Step 1: Return an object with the supplied name, course, and score.
  return {};
}

// Supplied probes: leave these in place.
const first = createStudent("Riley", "JavaScript", 88);
const second = createStudent("Ari", "CSS", 0);
console.log(`First: ${first.name} | ${first.course} | ${first.score}`);
console.log(`Second: ${second.name} | ${second.course} | ${second.score}`);
console.log(`Separate: ${first !== second}`);
