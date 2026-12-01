// Sharing theme selection between browser applications and server-rendered pages.
(() => {
  if (window.moxTheme) { return; }
  const themes = {paper: 'Paper', solarized: 'Solarized', gruvbox: 'Gruvbox', monokai: 'Monokai', ayu: 'Ayu'};
  const key = 'moxUITheme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const controls = [];
  const normalize = value => {
    const result = {palette: 'paper', appearance: 'system'};
    if (value && Object.hasOwn(themes, value.palette)) { result.palette = value.palette; }
    if (value && ['system', 'light', 'dark'].includes(value.appearance)) { result.appearance = value.appearance; }
    return result;
  };
  const read = () => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) { return normalize(JSON.parse(saved)); }
      const legacy = document.querySelector('meta[name="mox-ui-legacy-theme"]')?.content || 'webutilitytheme';
      let appearance;
      if (legacy === 'settings') {
        appearance = JSON.parse(localStorage.getItem(legacy) || '{}').theme;
      } else {
        appearance = localStorage.getItem(legacy);
      }
      return normalize({appearance});
    } catch (_) { return normalize(null); }
  };
  let selected = read();
  const apply = () => {
    let dark = selected.appearance === 'dark';
    if (selected.appearance === 'system') { dark = system.matches; }
    if (selected.palette === 'monokai') { dark = true; }
    let mode = 'light';
    if (dark) { mode = 'dark'; }
    document.documentElement.dataset.palette = selected.palette;
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
    for (const {palette, appearance, note} of controls) {
      palette.value = selected.palette;
      appearance.value = selected.appearance;
      appearance.parentElement.hidden = selected.palette === 'monokai';
      note.hidden = selected.palette !== 'monokai';
    }
    window.dispatchEvent(new Event('mox-theme-change'));
  };
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(selected)); } catch (_) { /* Retaining selection in memory when storage is unavailable. */ }
    apply();
  };
  const mount = appearance => {
    for (let i = controls.length - 1; i >= 0; i--) {
      if (!controls[i].appearance.isConnected) { controls.splice(i, 1); }
    }
    const label = appearance.parentElement;
    const paletteLabel = document.createElement('label');
    paletteLabel.className = label.className;
    paletteLabel.append('Theme ');
    const palette = document.createElement('select');
    palette.setAttribute('aria-label', 'Theme');
    for (const [value, name] of Object.entries(themes)) { palette.add(new Option(name, value)); }
    paletteLabel.append(palette);
    label.before(paletteLabel);
    label.replaceChildren('Appearance ', appearance);
    appearance.setAttribute('aria-label', 'Appearance');
    appearance.replaceChildren(new Option('System', 'system'), new Option('Light', 'light'), new Option('Dark', 'dark'));
    const note = document.createElement('span');
    note.className = 'themeAppearanceNote';
    note.textContent = 'Dark appearance';
    label.after(note);
    controls.push({palette, appearance, note});
    palette.addEventListener('change', () => { selected.palette = palette.value; save(); });
    appearance.addEventListener('change', () => { selected.appearance = appearance.value; save(); });
    apply();
  };
  window.moxTheme = {mount};
  system.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { selected = read(); apply(); }
  });
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const select = document.getElementById('uiTheme');
    if (select) { mount(select); }
  });
})();
