function makeSeatDesk(capacity) {
  let remaining = capacity;
  return function reserve() {
    if (remaining === 0) return "Sold out";
    remaining -= 1;
    return `Seats left: ${remaining}`;
  };
}
const desk = makeSeatDesk(1);
console.log(`${desk()} | ${desk()} | ${desk()}`);
const emptyDesk = makeSeatDesk(0);
console.log(emptyDesk());
