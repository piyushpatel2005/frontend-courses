const items = { P1: "Notebook", P2: "Pencil" };

// TODO 1: Complete lookupItem(code, callback). For an own key in items, call callback(null, items[code]). Otherwise call callback(new Error("Unknown item"), null). Make exactly one synchronous callback call and do not throw.
function lookupItem(code, callback) {}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const results = [];
        for (const code of ["P1", "P2", "P9", "constructor"]) {
          const calls = [];
          lookupItem(code, (error, result) => calls.push([error, result]));
          if (calls.length !== 1) return false;
          const [error, result] = calls[0];
          results.push(
            Object.hasOwn(items, code)
              ? error === null && result === items[code]
              : error instanceof Error &&
                  error.message === "Unknown item" &&
                  result === null,
          );
        }
        return results.every((value) => value);
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
