function holdReminder(reader, book, deadline) {
  return `Hi ${reader.trim()}, ${book} is ready. Pick it up by ${deadline}.`;
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      JSON.stringify([
        holdReminder(" Maya ", "Field Guide", "Friday"),
        holdReminder(" Jo Lee ", "  Notes  ", "noon"),
      ]),
  );
} catch (error) {
  console.log("CHECK 1: pending - " + String(error));
}
