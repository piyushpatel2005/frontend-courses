const nightlyRate = Number("32");
const cleaningPerNight = Number("4");
const nights = 3;
const bookingFee = Number("5");
// TODO 1: Group the per-night charges before multiplying.
const total = nightlyRate + cleaningPerNight * nights + bookingFee;
console.log("total:", total);
