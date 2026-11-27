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


async function waitForLayout() {
 const deadline=performance.now()+1500;
 while(!(innerWidth>0&&document.body.getBoundingClientRect().height>0)){
  assert.equal(performance.now()<deadline,true,'The preview must finish layout before checking width.');
  await new Promise(resolve=>setTimeout(resolve,20));
 }
}
test('Width uses a percentage with a rem cap',async()=>{await waitForLayout();assert.equal(declaration('.page-shell','width').width,'min(90%, 46rem)');const e=document.querySelector('.page-shell'),p=e.parentElement,old=p.getAttribute('style');try{for(const w of [400,1000]){p.style.width=w+'px';assert.equal(Math.abs(e.getBoundingClientRect().width-Math.min(w*.9,46*parseFloat(getComputedStyle(document.documentElement).fontSize)))<1,true);}}finally{p.getAttribute('style');if(old===null)p.removeAttribute('style');else p.setAttribute('style',old);}});
