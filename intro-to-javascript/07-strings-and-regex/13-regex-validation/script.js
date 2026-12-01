// TODO 1: Complete validTimeSlot(value) to accept exactly 00:00 through 23:59 in two-digit-hour and two-digit-minute form.
function validTimeSlot(value) {
  return false;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      [
        "00:00",
        "19:59",
        "20:00",
        "23:59",
        "24:00",
        "12:60",
        "9:05",
        "09:5",
        "09:45 extra",
        "09:45\n",
        "00:00",
      ]
        .map(validTimeSlot)
        .join(","),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
