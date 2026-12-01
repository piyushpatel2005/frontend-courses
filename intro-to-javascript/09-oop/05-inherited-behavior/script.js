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
    // TODO 1: Extend the parent description with " in " and this.location.
    return "";
  }
}
// Supplied probes; keep both different instances.
console.log(new LocatedNotice("Repairs", "Room 2").describe());
console.log(new LocatedNotice("Collection", "Hall").describe());
