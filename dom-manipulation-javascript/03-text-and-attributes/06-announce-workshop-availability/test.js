test("Show the full message for every non-open state", () => {
  const card = document.querySelector("#session-card");
  const message = document.querySelector("#session-message");
  const state = card.getAttribute("data-session-state");
  const text = message.textContent;
  try {
    for (const value of ["full", "closed", "", null, "full"]) {
      if (value === null) card.removeAttribute("data-session-state");
      else card.dataset.sessionState = value;
      message.textContent = "Checking";
      updateSessionMessage();
      assert.equal(message.textContent, "This session is full.");
      assert.equal(message.children.length, 0);
    }
  } finally {
    if (state === null) card.removeAttribute("data-session-state");
    else card.setAttribute("data-session-state", state);
    message.textContent = text;
  }
});
test("Show the open message after each state change", () => {
  const card = document.querySelector("#session-card");
  const message = document.querySelector("#session-message");
  const state = card.getAttribute("data-session-state");
  const text = message.textContent;
  try {
    for (let repeat = 0; repeat < 3; repeat += 1) {
      card.dataset.sessionState = "full";
      message.textContent = "Previous message";
      card.dataset.sessionState = "open";
      updateSessionMessage();
      assert.equal(message.textContent, "Places are available.");
      assert.equal(message.children.length, 0);
    }
  } finally {
    if (state === null) card.removeAttribute("data-session-state");
    else card.setAttribute("data-session-state", state);
    message.textContent = text;
  }
});
