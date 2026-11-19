const bookings = [{ name: "Clay wheel", time: "08:30" }, { name: "Glaze lab", time: "13:00" }];
const list = document.querySelector("#sessions");
function paint() {
  list.replaceChildren();
  for (const booking of bookings) {
    const row = document.createElement("li");
    row.textContent = `${booking.time} — ${booking.name}`;
    list.append(row);
  }
}
document.querySelector("#update-session").addEventListener("click", () => {
  // TODO 1: Update the first booking's time to "09:30" before painting.
  paint();
});
paint();
