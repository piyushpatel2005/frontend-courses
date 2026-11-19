function pending() {}
const square = (n) => n * n;
console.log(`Squares: ${square(5)},${square(-3)},${square(0)}`);
const isEven = (n) => n % 2 === 0;
console.log(`Parity: ${isEven(0)},${isEven(4)},${isEven(7)},${isEven(-2)}`);
console.log(`Square: ${square(5)} | Even: ${isEven(4)}`);
