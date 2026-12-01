// TODO 1: Add amount to this receiver's litres.
const tank = {
  litres: 5,
  addWater(amount) {
    // Add water to this receiver.
  },
};

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        tank.addWater(3);
        const first = tank.litres;
        tank.addWater(0);
        const second = tank.litres;
        const other = { litres: 20, addWater: tank.addWater };
        other.addWater(2);
        return JSON.stringify([first, second, other.litres, tank.litres]);
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
