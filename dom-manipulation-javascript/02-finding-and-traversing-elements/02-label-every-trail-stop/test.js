test("Append a suffix to every supplied stop", () => {
  const visible = document.querySelectorAll(".stop");
  assert.equal(visible[0].textContent, "Old mill — marked");
  assert.equal(visible[1].textContent, "Stone crossing — marked");
  assert.equal(visible[2].textContent, "Lookout — marked");
  for (const count of [0, 1, 4]) {
    const fixture = document.createElement("div");
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement("p");
      p.textContent = `Place ${i}`;
      fixture.append(p);
    }
    const stops = fixture.querySelectorAll("p");
    markStops(stops);
    stops.forEach((stop, i) => assert.equal(stop.textContent, `Place ${i} — marked`));
    markStops(stops);
    stops.forEach((stop, i) => assert.equal(stop.textContent, `Place ${i} — marked — marked`));
  }
});
