class WorkshopPass {
  constructor(holder, entries) {
    // TODO 1: Store holder and entries on this instance.
  }

  useEntry() {
    // TODO 2: Decrease this pass's entries, but never below zero.
  }

  describe() {
    return `${this.holder}: ${this.entries} entries`;
  }
}

const mina = new WorkshopPass("Mina", 2);
const teo = new WorkshopPass("Teo", 1);
console.log("initial:", mina.describe(), "|", teo.describe());
mina.useEntry();
mina.useEntry();
mina.useEntry();
console.log("after use:", mina.describe(), "|", teo.describe());
// TODO 3: Compare both instance methods with the prototype function.
const sharedMethod = false;
console.log("shared method:", sharedMethod);
