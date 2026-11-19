function makeSeatDesk(capacity) {
  let remaining = capacity;
  return function reserve() {
    // TODO 1: Refuse a reservation when no seats remain.
    remaining -= 1;
    return `Seats left: ${remaining}`;
  };
}
const desk = makeSeatDesk(1);
console.log(`${desk()} | ${desk()} | ${desk()}`);
const emptyDesk = makeSeatDesk(0);
console.log(emptyDesk());
