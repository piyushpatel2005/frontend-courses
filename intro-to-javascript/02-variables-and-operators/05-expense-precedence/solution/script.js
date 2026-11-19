const nightlyRate = Number("32");
const cleaningPerNight = Number("4");
const nights = 3;
const bookingFee = Number("5");
const total = (nightlyRate + cleaningPerNight) * nights + bookingFee;
console.log("total:", total);
