import { test, expect } from "@intercourses/test-kernel";
import { shifts } from "./data/shifts.js";
import { firstShiftText } from "./format/shift.js";
test("nested formatter reads the imported shift record", () => {
  expect(firstShiftText()).toBe("Garden meetup at Library — 2 volunteers");
  expect(document.querySelector("#result")).toHaveTextContent(
    "Garden meetup at Library — 2 volunteers",
  );
  const original = shifts[0];
  try {
    shifts[0] = { label: "Book swap", location: "Hall", volunteers: 3 };
    expect(firstShiftText()).toBe("Book swap at Hall — 3 volunteers");
  } finally {
    shifts[0] = original;
  }
});
