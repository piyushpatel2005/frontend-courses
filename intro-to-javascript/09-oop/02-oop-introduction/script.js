const car = {
  // TODO 1: Set the brand to "Roadster".
  brand: "",
  // TODO 2: Set the starting speed to 80.
  speed: 0,
  // TODO 3: Add amount to this.speed.
  accelerate(amount) {},
};
// Supplied: observe the starting state before calling the method.
console.log(`car brand: ${car.brand}`);
console.log(`car initial speed: ${car.speed}`);
car.accelerate(20);
console.log(`car speed after accelerate: ${car.speed}`);
// TODO 4: Log the current brand and speed separated by " | ".

// Supplied checkpoints. Do not replace them with fixed answers.
const speedBeforeProbe = car.speed;
car.accelerate(5);
console.log(`CHECK another acceleration: ${car.speed}`);
car.speed = speedBeforeProbe;
