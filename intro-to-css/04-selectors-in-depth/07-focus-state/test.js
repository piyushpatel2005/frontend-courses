// Use the real iframe's computed styles; only selector/source lessons inspect CSSOM.
function each(selector, check) {
  const elements = Array.from(document.querySelectorAll(selector));
  assert.equal(elements.length > 0, true, 'Keep the supplied `' + selector + '` elements.');
  elements.forEach(element => check(getComputedStyle(element), element));
}
function valueFor(property, value, target) {
  if (property === 'display') return value;
  const probe = document.createElement('span');
  probe.style.cssText = 'all: initial; position: absolute; visibility: hidden;';
  if (/^border-.*-width$/.test(property)) probe.style.borderStyle = 'solid';
  if (target) probe.style.fontSize = getComputedStyle(target).fontSize;
  probe.style.setProperty(property, value);
  document.body.append(probe);
  try { return getComputedStyle(probe).getPropertyValue(property); }
  finally { probe.remove(); }
}
function expectStyle(selector, property, value) {
  each(selector, (style, element) => assert.equal(style.getPropertyValue(property), valueFor(property, value, element), 'Set `' + selector + '` `' + property + '` to `' + value + '`.'));
}
function sourceRules(source = 'external') {
  const nodes = source === 'external'
    ? document.querySelectorAll('style[data-intercourses="user-css"]')
    : document.querySelectorAll('head style:not([data-intercourses])');
  return Array.from(nodes).flatMap(node => Array.from(node.sheet?.cssRules || []));
}
function declaration(selector, property, source = 'external') {
  const rules = sourceRules(source).filter(rule => rule.selectorText?.split(',').map(s => s.trim()).includes(selector) && rule.style.getPropertyValue(property));
  assert.equal(rules.length > 0, true, 'Add a `' + selector + '` rule with `' + property + '` in ' + source + ' CSS.');
  return rules[rules.length - 1].style;
}
function expectDeclared(selector, property, value, source = 'external') {
  const style = declaration(selector, property, source);
  assert.equal(valueFor(property, style.getPropertyValue(property)), valueFor(property, value), 'Use `' + value + '` for `' + selector + '` `' + property + '`.');
}


// CSSOM checks confirm the selector technique; computed styles check its result.
function rulesFor(selector) {
  const normalize = value => value.replace(/\s*>\s*/g, '>').replace(/['"]/g, '').trim();
  return Array.from(document.querySelectorAll('style[data-intercourses="user-css"]'), node => node.sheet).filter(Boolean).flatMap(sheet => {
    try { return Array.from(sheet.cssRules); } catch { return []; }
  }).filter(rule => rule.selectorText?.split(',').some(part => normalize(part) === normalize(selector)));
}
function uses(selector, property) {
  return rulesFor(selector).some(rule => rule.style.getPropertyValue(property));
}
// DOMContentLoaded can precede layout in the hidden grading iframe.
// Wait for native layout, not an assessed style or a successful assertion.
async function waitForLayout() {
  const deadline = performance.now() + 1500;
  while (!(innerWidth > 0 && document.body.getBoundingClientRect().height > 0)) {
    assert.equal(performance.now() < deadline, true, 'The preview must finish layout before checking native focus.');
    await new Promise(resolve => setTimeout(resolve, 20));
  }
}
test('Focused email field has a cyan outline', async () => {
  await waitForLayout();
  const email = document.querySelector('.email');
  const previous = document.activeElement;
  try {
    email.focus();
    assert.equal(document.activeElement, email, 'The email field must receive focus.');
    assert.equal(document.hasFocus() && email.matches(':focus'), true, 'The preview must acquire native focus before checking the outline.');
    assert.equal(uses('.email:focus', 'outline') || uses('.email:focus', 'outline-color'), true, 'Style the email focus state.');
    const style = getComputedStyle(email);
    assert.equal(style.outlineWidth, '3px', 'Use a `3px` focus outline.');
    assert.equal(style.outlineStyle, 'solid', 'Use a `solid` focus outline.');
    assert.equal(style.outlineColor, 'rgb(103, 232, 249)', 'Use `#67e8f9` for the focus outline.');
  } finally { email.blur(); if (previous !== document.body) previous?.focus(); }
});
