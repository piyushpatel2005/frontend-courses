function validTimeSlot(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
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
