test("Input edits repeatedly update the badge as literal text", () => {
  const input = document.querySelector("#plot"), output = document.querySelector("#badge");
  const value = input.value, text = output.textContent;
  try {
    for (const [typed, expected] of [["  North bed  ", "North bed"], ["<garden>", "<garden>"], ["", "Untitled plot"], ["   ", "Untitled plot"], ["Herbs", "Herbs"]]) {
      output.textContent = "Previous badge";
      input.value = typed;
      input.dispatchEvent(new Event("input", {bubbles: true}));
      assert.equal(output.textContent, expected);
      assert.equal(output.children.length, 0, "Keep the label literal");
    }
  } finally { input.value = value; output.textContent = text; }
});
