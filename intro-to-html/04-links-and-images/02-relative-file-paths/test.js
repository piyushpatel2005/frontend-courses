test("schedule is in a subfolder", () => {
  assert.equal(document.querySelector('#schedule-link')?.getAttribute('href'), 'events/schedule.html', 'Use `events/schedule.html` for the nested page');
});
test("about stays in the current folder", () => {
  assert.equal(document.querySelector('#about-link')?.getAttribute('href'), 'about.html', 'Use `about.html` for the sibling page');
});
test("contact begins at the site root", () => {
  assert.equal(document.querySelector('#contact-link')?.getAttribute('href'), '/contact.html', 'Begin the contact path with `/`');
});
