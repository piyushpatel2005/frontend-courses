test("Cancels Enter without canceling ordinary keys", () => {
  const input = document.querySelector("#trail"), result = document.querySelector("#result");
  const before = [input.value, result.textContent];
  try {
    for (const value of ["  Pine trail  ", "<b>River</b>", ""]) {
      input.value = value;
      const event = new KeyboardEvent("keydown", {key:"Enter", bubbles:true, cancelable:true});
      assert.equal(input.dispatchEvent(event), false, "Cancel Enter's default");
      assert.equal(result.textContent, "Searching for: " + value.trim());
    }
    result.textContent = "Unchanged";
    for (const key of ["Tab", "p", "Escape", "ArrowLeft"]) {
      assert.equal(input.dispatchEvent(new KeyboardEvent("keydown", {key, bubbles:true, cancelable:true})), true, "Leave other keys alone");
      assert.equal(result.textContent, "Unchanged", "Do not search on other keys");
    }
  } finally { input.value = before[0]; result.textContent = before[1]; }
});
