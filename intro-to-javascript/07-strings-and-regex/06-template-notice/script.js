// TODO 1: Complete holdReminder(reader, book, deadline) to return Hi READER, BOOK is ready. Pick it up by DEADLINE. Trim only the reader.
function holdReminder(reader, book, deadline) {
  return "";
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
