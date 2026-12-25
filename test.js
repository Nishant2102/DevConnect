// Run with node --test. A minimal DOM harness exercises the browser script offline.
const assert = require('node:assert/strict');
const test = require('node:test');
const vm = require('node:vm');
const code = require('node:fs').readFileSync(__dirname + '/app.js', 'utf8');

function element() {
  return {children: [], value: '', append(...items) {this.children.push(...items);},
    replaceChildren() {this.children = [];}, reset() {}, click() {}, setAttribute(k,v) {this[k] = v;}};
}
const nodes = {};
const select = key => nodes[key] ??= element();
const document = {getElementById:select, querySelector:select, createElement:element};

test('create, update, reload, search and remove a contact', () => {
  let saved;
  const ctx = {document,localStorage:{getItem() {return saved;},setItem(k,v) {saved=v;}},
    FormData:class {constructor(form){return Object.entries(form.fields);}}};
  vm.runInNewContext(code,{...ctx});
  const form=select('form'), search=select('#search'), results=select('#results');
  for (const skills of ['Python','Java']) {
    form.fields={login:'Nishant2102',skills};
    form.onsubmit({preventDefault(){}});
  }
  vm.runInNewContext(code,{...ctx});
  assert.equal(results.children.length,1);
  search.value='python';search.oninput();
  assert.equal(results.children.length,0);
  search.value='java';search.oninput();
  const [link,,button]=results.children[0].children;
  assert.equal(link.href,'https://github.com/Nishant2102');
  button.onclick();
  assert.equal(saved,'[]');
});
