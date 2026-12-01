// TODO 1: Complete repeatAction(limit, callback) to call callback(index) from index 0 up to limit - 1, stopping immediately after a call returns exactly false.
function repeatAction(limit, callback) {}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const stopped = [],
          continued = [],
          empty = [];
        repeatAction(5, (index) => {
          stopped.push(index);
          return index < 2;
        });
        repeatAction(3, (index) => {
          continued.push(index);
          return 0;
        });
        repeatAction(0, (index) => empty.push(index));
        const immediate = [];
        repeatAction(4, (index) => {
          immediate.push(index);
          return false;
        });
        return (
          stopped.join(",") === "0,1,2" &&
          continued.join(",") === "0,1,2" &&
          empty.length === 0 &&
          immediate.join(",") === "0"
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
