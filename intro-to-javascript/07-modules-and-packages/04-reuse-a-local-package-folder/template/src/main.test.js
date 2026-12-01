import { test, expect } from "@intercourses/test-kernel";
import { formatShift } from "./packages/shift-labels/index.js";
import { formatShift as originalFormatter } from "./format/shift.js";
test("local entry re-exports the existing formatter", () => {
  expect(formatShift).toBe(originalFormatter);
  expect(
    formatShift({ label: "Book swap", location: "Hall", volunteers: 3 }),
  ).toBe("Book swap at Hall — 3 volunteers");
});
test("main displays the prefixed shift card", () => {
  expect(document.querySelector("#result")).toHaveTextContent(
    "Shift: Garden meetup at Library — 2 volunteers",
  );
});
