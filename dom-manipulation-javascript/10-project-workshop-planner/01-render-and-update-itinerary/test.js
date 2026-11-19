test("Update booking state before painting", () => {
  const original = bookings.map(item => ({ ...item }));
  try {
    bookings[0].time = "07:15";
    paint();
    document.querySelector("#update-session").click();
    assert.equal(bookings[0].time, "09:30");
    assert.equal(list.children[0].textContent, "09:30 — Clay wheel");
    paint();
    document.querySelector("#update-session").click();
    assert.equal(list.children.length, 2);
    assert.equal(list.children[0].textContent, "09:30 — Clay wheel");
    assert.equal(list.children[1].textContent, "13:00 — Glaze lab");
  } finally {
    bookings.splice(0, bookings.length, ...original);
    paint();
  }
});
