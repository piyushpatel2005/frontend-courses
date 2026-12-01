class Notice {
  constructor(label) {
    this.label = label;
  }
  describe() {
    return `Notice: ${this.label}`;
  }
}
class LocatedNotice extends Notice {
  constructor(label, location) {
    super(label);
    this.location = location;
  }
  describe() {
    return `${super.describe()} in ${this.location}`;
  }
}
// Supplied probes; keep both different instances.
console.log(new LocatedNotice("Repairs", "Room 2").describe());
console.log(new LocatedNotice("Collection", "Hall").describe());
