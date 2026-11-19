test("Read the current input value", () => {
  const input = document.querySelector("#seed-name");
  const original = input.value;
  try {
    for (const value of ["Basil", "Mint", "Tomato", ""]) {
      input.value = value;
      assert.equal(readCurrent(input), value);
    }
  } finally { input.value = original; }
});

test("Read the value attribute independently", () => {
  const input = document.createElement("input");
  for (const value of ["Rose", "Lily", "Rose"]) {
    input.setAttribute("value", value);
    input.value = "Current contents differ";
    assert.equal(readDefault(input), value);
  }
  input.removeAttribute("value");
  assert.equal(readDefault(input), null);
});
