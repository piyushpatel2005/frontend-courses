const target = 35;
const tickets = [12, 35, 48];
let found = null;
let visited = 0;
for (const ticket of tickets) {
  visited += 1;
  if (ticket === target) {
    found = ticket;
    break;
  }
}
console.log("found:", found);
console.log("visited:", visited);
