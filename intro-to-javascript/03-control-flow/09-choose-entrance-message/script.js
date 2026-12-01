function entranceMessage(entrance) {
  switch (entrance) {
    // TODO 1: Handle north.
    // TODO 2: Handle east.
    // TODO 3: Handle west.
    // TODO 4: Return the fallback.
    default:
      return undefined;
  }
}
console.log(`North: ${entranceMessage("north")}`);
console.log(`East: ${entranceMessage("east")}`);
console.log(`West: ${entranceMessage("west")}`);
console.log(`Other: ${entranceMessage("south")},${entranceMessage("North")}`);
