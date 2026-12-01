class Equipment {
  #onLoan = false;
  constructor(label) {
    this.label = label;
  }
  checkout() {
    if (this.#onLoan) return false;
    this.#onLoan = true;
    return true;
  }
  returnItem() {
    if (!this.#onLoan) return false;
    this.#onLoan = false;
    return true;
  }
  get available() {
    return !this.#onLoan;
  }
}
class EquipmentDesk {
  constructor(items) {
    this.items = items;
  }
  get availableCount() {
    // TODO 1: Count the contained items whose available getter is true.
    return undefined;
  }
}
// Supplied probes exercise both state transitions and an empty desk.
const camera = new Equipment("Camera");
const tripod = new Equipment("Tripod");
const desk = new EquipmentDesk([camera, tripod]);
console.log("ready:", desk.availableCount);
camera.checkout();
camera.checkout();
console.log("one loan:", desk.availableCount);
tripod.checkout();
console.log("both loaned:", desk.availableCount);
camera.returnItem();
console.log("returned:", desk.availableCount);
console.log("empty:", new EquipmentDesk([]).availableCount);
