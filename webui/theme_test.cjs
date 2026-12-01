const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(__dirname + '/theme.js', 'utf8');

function setup(saved = {}, dark = false, legacy = 'settings', blocked = false) {
  const values = new Map(Object.entries(saved));
  const listeners = {};
  class Element {
    constructor() { this.children = []; this.events = {}; this.isConnected = true; }
    append(...items) { this.children.push(...items); for (const item of items) { if (typeof item === 'object') { item.parentElement = this; } } }
    replaceChildren(...items) { this.children = []; this.append(...items); }
    add(item) { this.append(item); }
    setAttribute() {}
    before(item) { this.beforeElement = item; }
    after(item) { this.afterElement = item; }
    addEventListener(name, callback) { this.events[name] = callback; }
  }
  const document = {querySelector: () => ({content: legacy}), documentElement: {dataset: {}, style: {}}, createElement: () => new Element(), addEventListener() {}};
  const system = {matches: dark, addEventListener(name, callback) { this.change = callback; }};
  const window = {addEventListener(name, callback) { listeners[name] = callback; }, dispatchEvent() {}};
  const localStorage = {
    getItem(key) { if (blocked) { throw Error('blocked'); } return values.get(key) || null; },
    setItem(key, value) { if (blocked) { throw Error('blocked'); } values.set(key, value); },
  };
  vm.runInNewContext(source, {document, window, localStorage, matchMedia: () => system, Event: class {}, Option: class {constructor(text, value) { this.text = text; this.value = value; }}});
  const appearance = new Element();
  const label = new Element();
  label.append(appearance);
  window.moxTheme.mount(appearance);
  const palette = label.beforeElement.children[1];
  const choose = (control, value) => { control.value = value; control.events.change(); };
  return {document, system, appearance, palette, label, choose, values, listeners};
}

test('defaults, system changes, every palette and Monokai appearance restoration', () => {
  const s = setup();
  assert.equal(s.document.documentElement.dataset.palette, 'paper');
  assert.equal(s.document.documentElement.dataset.theme, 'light');
  s.system.matches = true; s.system.change();
  assert.equal(s.document.documentElement.dataset.theme, 'dark');
  s.choose(s.appearance, 'light');
  for (const palette of ['paper', 'solarized', 'gruvbox', 'ayu']) {
    s.choose(s.palette, palette);
    assert.equal(s.document.documentElement.dataset.palette, palette);
    assert.equal(s.document.documentElement.dataset.theme, 'light');
  }
  s.choose(s.palette, 'monokai');
  assert.equal(s.document.documentElement.dataset.theme, 'dark');
  assert.equal(s.label.hidden, true);
  assert.equal(s.label.afterElement.hidden, false);
  s.choose(s.palette, 'ayu');
  assert.equal(s.document.documentElement.dataset.theme, 'light');
  assert.equal(s.label.hidden, false);
  const next = setup(Object.fromEntries(s.values));
  assert.equal(next.palette.value, 'ayu');
  assert.equal(next.appearance.value, 'light');
});

test('legacy preferences, invalid values, denied storage and cross-tab updates', () => {
  for (const [, key, value] of [['/webmail/', 'settings', '{"theme":"dark"}'], ['/admin/', 'webadmintheme', 'dark'], ['/account/', 'webaccounttheme', 'dark'], ['/workdir/', 'webutilitytheme', 'dark']]) {
    assert.equal(setup({[key]: value}, false, key).appearance.value, 'dark');
  }
  for (const value of ['{', 'null', '{"palette":"invalid","appearance":"invalid"}']) {
    const s = setup({moxUITheme: value});
    assert.equal(s.palette.value, 'paper');
    assert.equal(s.appearance.value, 'system');
  }
  const blocked = setup({}, false, '/webmail/', true);
  blocked.choose(blocked.palette, 'monokai');
  assert.equal(blocked.document.documentElement.dataset.theme, 'dark');
  const s = setup();
  s.values.set('moxUITheme', '{"palette":"gruvbox","appearance":"dark"}');
  s.listeners.storage({key: 'moxUITheme'});
  assert.equal(s.palette.value, 'gruvbox');
  assert.equal(s.document.documentElement.dataset.theme, 'dark');
});

test('palette text and controls maintain readable contrast', () => {
  const css = fs.readFileSync(__dirname + '/theme.css', 'utf8');
  const luminance = hex => {
    let digits = hex.slice(1);
    if (digits.length === 3) { digits = [...digits].map(x => x + x).join(''); }
    return [0, 2, 4].map(i => parseInt(digits.slice(i, i + 2), 16) / 255).map(x => {
      if (x <= .04045) { return x / 12.92; }
      return ((x + .055) / 1.055) ** 2.4;
    }).reduce((sum, x, i) => sum + x * [.2126, .7152, .0722][i], 0);
  };
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]+)\}/g)) {
    const colors = Object.fromEntries([...body.matchAll(/--(\w+): (#[0-9a-f]{3,6});/g)].map(m => [m[1], m[2]]));
    if (!colors.uiColor || !colors.panel) { continue; }
    for (const [fg, bg] of [['uiColor', 'bg'], ['uiColor', 'panel'], ['muted', 'panel'], ['accent', 'panel'], ['contrast', 'accent']]) {
      const values = [luminance(colors[fg]), luminance(colors[bg])].sort((a, b) => a - b);
      const ratio = (values[1] + .05) / (values[0] + .05);
      assert.ok(ratio >= 4.5, `${selector.trim()} ${fg}/${bg}: ${ratio.toFixed(2)}`);
    }
  }
});
