(() => {
	var __defProp = Object.defineProperty;
	var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

	// .js/lib.js
	var _domKids = /* @__PURE__ */ __name((e, l) => {
		l.forEach((c) => {
			const xc = c;
			if (typeof c === "string" || c instanceof String) {
				e.appendChild(document.createTextNode("" + c));
			} else if (c instanceof Element) {
				e.appendChild(c);
			} else if (c instanceof Function) {
				if (!c.name) {
					throw new Error("function without name");
				}
				e.addEventListener(c.name, c);
			} else if (Array.isArray(xc)) {
				_domKids(e, c);
			} else if (xc._class) {
				for (const s of xc._class) {
					e.classList.toggle(s, true);
				}
			} else if (xc._attrs) {
				for (const k in xc._attrs) {
					e.setAttribute(k, xc._attrs[k]);
				}
			} else if (xc._styles) {
				for (const k in xc._styles) {
					const estyle = e.style;
					estyle[k] = xc._styles[k];
				}
			} else if (xc._props) {
				for (const k in xc._props) {
					const eprops = e;
					eprops[k] = xc._props[k];
				}
			} else if (xc.root) {
				e.appendChild(xc.root);
			} else {
				console.log("bad kid", c);
				throw new Error("bad kid");
			}
		});
		return e;
	}, "_domKids");
	var dom = {
		_kids: /* @__PURE__ */ __name(function(e, ...kl) {
			while (e.firstChild) {
				e.removeChild(e.firstChild);
			}
			_domKids(e, kl);
		}, "_kids"),
		_attrs: /* @__PURE__ */ __name((x) => {
			return { _attrs: x };
		}, "_attrs"),
		_class: /* @__PURE__ */ __name((...x) => {
			return { _class: x };
		}, "_class"),
		// The createElement calls are spelled out so typescript can derive function
		// signatures with a specific HTML*Element return type.
		div: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("div"), l), "div"),
		span: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("span"), l), "span"),
		a: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("a"), l), "a"),
		input: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("input"), l), "input"),
		textarea: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("textarea"), l), "textarea"),
		select: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("select"), l), "select"),
		option: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("option"), l), "option"),
		clickbutton: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("button"), [attr.type("button"), ...l]), "clickbutton"),
		submitbutton: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("button"), [attr.type("submit"), ...l]), "submitbutton"),
		form: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("form"), l), "form"),
		fieldset: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("fieldset"), l), "fieldset"),
		table: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("table"), l), "table"),
		thead: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("thead"), l), "thead"),
		tbody: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("tbody"), l), "tbody"),
		tfoot: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("tfoot"), l), "tfoot"),
		tr: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("tr"), l), "tr"),
		td: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("td"), l), "td"),
		th: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("th"), l), "th"),
		datalist: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("datalist"), l), "datalist"),
		h1: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("h1"), l), "h1"),
		h2: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("h2"), l), "h2"),
		details: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("details"), l), "details"),
		summary: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("summary"), l), "summary"),
		h3: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("h3"), l), "h3"),
		br: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("br"), l), "br"),
		hr: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("hr"), l), "hr"),
		pre: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("pre"), l), "pre"),
		label: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("label"), l), "label"),
		ul: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("ul"), l), "ul"),
		li: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("li"), l), "li"),
		iframe: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("iframe"), l), "iframe"),
		b: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("b"), l), "b"),
		img: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("img"), l), "img"),
		style: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("style"), l), "style"),
		search: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("search"), l), "search"),
		p: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("p"), l), "p"),
		canvas: /* @__PURE__ */ __name((...l) => _domKids(document.createElement("canvas"), l), "canvas")
	};
	var _attr = /* @__PURE__ */ __name((k, v) => {
		const o = {};
		o[k] = v;
		return { _attrs: o };
	}, "_attr");
	var attr = {
		title: /* @__PURE__ */ __name((s) => _attr("title", s), "title"),
		value: /* @__PURE__ */ __name((s) => _attr("value", s), "value"),
		type: /* @__PURE__ */ __name((s) => _attr("type", s), "type"),
		tabindex: /* @__PURE__ */ __name((s) => _attr("tabindex", s), "tabindex"),
		src: /* @__PURE__ */ __name((s) => _attr("src", s), "src"),
		placeholder: /* @__PURE__ */ __name((s) => _attr("placeholder", s), "placeholder"),
		href: /* @__PURE__ */ __name((s) => _attr("href", s), "href"),
		checked: /* @__PURE__ */ __name((s) => _attr("checked", s), "checked"),
		selected: /* @__PURE__ */ __name((s) => _attr("selected", s), "selected"),
		id: /* @__PURE__ */ __name((s) => _attr("id", s), "id"),
		datalist: /* @__PURE__ */ __name((s) => _attr("datalist", s), "datalist"),
		rows: /* @__PURE__ */ __name((s) => _attr("rows", s), "rows"),
		target: /* @__PURE__ */ __name((s) => _attr("target", s), "target"),
		rel: /* @__PURE__ */ __name((s) => _attr("rel", s), "rel"),
		required: /* @__PURE__ */ __name((s) => _attr("required", s), "required"),
		multiple: /* @__PURE__ */ __name((s) => _attr("multiple", s), "multiple"),
		download: /* @__PURE__ */ __name((s) => _attr("download", s), "download"),
		disabled: /* @__PURE__ */ __name((s) => _attr("disabled", s), "disabled"),
		draggable: /* @__PURE__ */ __name((s) => _attr("draggable", s), "draggable"),
		rowspan: /* @__PURE__ */ __name((s) => _attr("rowspan", s), "rowspan"),
		colspan: /* @__PURE__ */ __name((s) => _attr("colspan", s), "colspan"),
		for: /* @__PURE__ */ __name((s) => _attr("for", s), "for"),
		role: /* @__PURE__ */ __name((s) => _attr("role", s), "role"),
		arialabel: /* @__PURE__ */ __name((s) => _attr("aria-label", s), "arialabel"),
		arialive: /* @__PURE__ */ __name((s) => _attr("aria-live", s), "arialive"),
		name: /* @__PURE__ */ __name((s) => _attr("name", s), "name"),
		min: /* @__PURE__ */ __name((s) => _attr("min", s), "min"),
		max: /* @__PURE__ */ __name((s) => _attr("max", s), "max"),
		action: /* @__PURE__ */ __name((s) => _attr("action", s), "action"),
		method: /* @__PURE__ */ __name((s) => _attr("method", s), "method"),
		autocomplete: /* @__PURE__ */ __name((s) => _attr("autocomplete", s), "autocomplete"),
		list: /* @__PURE__ */ __name((s) => _attr("list", s), "list"),
		form: /* @__PURE__ */ __name((s) => _attr("form", s), "form"),
		size: /* @__PURE__ */ __name((s) => _attr("size", s), "size")
	};
	var style = /* @__PURE__ */ __name((x) => {
		return { _styles: x };
	}, "style");

	// .js/webui/theme.js
	(() => {
		if (window.moxTheme) {
			return;
		}
		const themes = { paper: "Paper", solarized: "Solarized", gruvbox: "Gruvbox", monokai: "Monokai", ayu: "Ayu" };
		const key = "moxUITheme";
		const system = matchMedia("(prefers-color-scheme: dark)");
		const controls = [];
		const normalize = /* @__PURE__ */ __name((value) => {
			const result = { palette: "paper", appearance: "system" };
			if (value && Object.hasOwn(themes, value.palette)) {
				result.palette = value.palette;
			}
			if (value && ["system", "light", "dark"].includes(value.appearance)) {
				result.appearance = value.appearance;
			}
			return result;
		}, "normalize");
		const read = /* @__PURE__ */ __name(() => {
			try {
				const saved = localStorage.getItem(key);
				if (saved) {
					return normalize(JSON.parse(saved));
				}
				const legacy = document.querySelector('meta[name="mox-ui-legacy-theme"]')?.content || "webutilitytheme";
				let appearance;
				if (legacy === "settings") {
					appearance = JSON.parse(localStorage.getItem(legacy) || "{}").theme;
				} else {
					appearance = localStorage.getItem(legacy);
				}
				return normalize({ appearance });
			} catch (_) {
				return normalize(null);
			}
		}, "read");
		let selected = read();
		const apply = /* @__PURE__ */ __name(() => {
			let dark = selected.appearance === "dark";
			if (selected.appearance === "system") {
				dark = system.matches;
			}
			if (selected.palette === "monokai") {
				dark = true;
			}
			let mode = "light";
			if (dark) {
				mode = "dark";
			}
			document.documentElement.dataset.palette = selected.palette;
			document.documentElement.dataset.theme = mode;
			document.documentElement.style.colorScheme = mode;
			for (const { palette, appearance, note } of controls) {
				palette.value = selected.palette;
				appearance.value = selected.appearance;
				appearance.parentElement.hidden = selected.palette === "monokai";
				note.hidden = selected.palette !== "monokai";
			}
			window.dispatchEvent(new Event("mox-theme-change"));
		}, "apply");
		const save = /* @__PURE__ */ __name(() => {
			try {
				localStorage.setItem(key, JSON.stringify(selected));
			} catch (_) {
			}
			apply();
		}, "save");
		const mount = /* @__PURE__ */ __name((appearance) => {
			for (let i = controls.length - 1; i >= 0; i--) {
				if (!controls[i].appearance.isConnected) {
					controls.splice(i, 1);
				}
			}
			const label = appearance.parentElement;
			const paletteLabel = document.createElement("label");
			paletteLabel.className = label.className;
			paletteLabel.append("Theme ");
			const palette = document.createElement("select");
			palette.setAttribute("aria-label", "Theme");
			for (const [value, name] of Object.entries(themes)) {
				palette.add(new Option(name, value));
			}
			paletteLabel.append(palette);
			label.before(paletteLabel);
			label.replaceChildren("Appearance ", appearance);
			appearance.setAttribute("aria-label", "Appearance");
			appearance.replaceChildren(new Option("System", "system"), new Option("Light", "light"), new Option("Dark", "dark"));
			const note = document.createElement("span");
			note.className = "themeAppearanceNote";
			note.textContent = "Dark appearance";
			label.after(note);
			controls.push({ palette, appearance, note });
			palette.addEventListener("change", () => {
				selected.palette = palette.value;
				save();
			});
			appearance.addEventListener("change", () => {
				selected.appearance = appearance.value;
				save();
			});
			apply();
		}, "mount");
		window.moxTheme = { mount };
		system.addEventListener("change", apply);
		window.addEventListener("storage", (event) => {
			if (event.key === key || event.key === null) {
				selected = read();
				apply();
			}
		});
		apply();
		document.addEventListener("DOMContentLoaded", () => {
			const select = document.getElementById("uiTheme");
			if (select) {
				mount(select);
			}
		});
	})();

	// .js/webui/theme.css
	var theme_default = `:root {
	color-scheme: light;
	--uiColor: #282520; --muted: #625e58; --bg: #fcfaf7; --panel: #f6f3ee;
	--border: #e3ddd4; --control: #d7cfc4; --hover: #eee8df; --accent: #b94706;
	--contrast: #fff; --selected: #f6e8d9; --warning: #f8e7c5; --success: #dcebd8; --error: #f8dcd0;
}
:root[data-theme="dark"] {
	color-scheme: dark;
	--uiColor: #eee8df; --muted: #c4baad; --bg: #211e1a; --panel: #28241f;
	--border: #41392f; --control: #5f5243; --hover: #383026; --accent: #e99a5d;
	--contrast: #211e1a; --selected: #47301d; --warning: #503b20; --success: #293e29; --error: #552e24;
}

:root { --color: var(--uiColor); --fontUI: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; --fontBrand: Georgia, serif; }

/* Adapting editor palettes to interface roles, with stronger text contrast.
	 Solarized: https://ethanschoonover.com/solarized/
	 Gruvbox: https://github.com/morhetz/gruvbox
	 Monokai: https://github.com/microsoft/vscode/tree/main/extensions/theme-monokai
	 Ayu: https://github.com/ayu-theme/ayu-colors */
:root[data-palette="solarized"] {
	--uiColor: #4b6169; --muted: #52666d; --bg: #fdf6e3; --panel: #eee8d5;
	--border: #d3cbb7; --control: #93a1a1; --hover: #e5dfcd; --accent: #006e8d;
	--contrast: #fdf6e3; --selected: #d8e6df; --warning: #eee0b8; --success: #e2e6c5; --error: #f3d4c5;
}
:root[data-palette="solarized"][data-theme="dark"] {
	--uiColor: #93a1a1; --muted: #8fa0a2; --bg: #002b36; --panel: #073642;
	--border: #24505a; --control: #586e75; --hover: #12434e; --accent: #35b1a6;
	--contrast: #002b36; --selected: #164d53; --warning: #4b4524; --success: #294b36; --error: #542f35;
}
:root[data-palette="gruvbox"] {
	--uiColor: #3c3836; --muted: #665c54; --bg: #fbf1c7; --panel: #ebdbb2;
	--border: #d5c4a1; --control: #a89984; --hover: #e5d5ad; --accent: #9d0006;
	--contrast: #fbf1c7; --selected: #ecd2aa; --warning: #f2d894; --success: #dce1aa; --error: #f0c4a4;
}
:root[data-palette="gruvbox"][data-theme="dark"] {
	--uiColor: #ebdbb2; --muted: #bdae93; --bg: #282828; --panel: #32302f;
	--border: #504945; --control: #7c6f64; --hover: #3c3836; --accent: #fabd2f;
	--contrast: #282828; --selected: #50432d; --warning: #50431f; --success: #3e4527; --error: #55332e;
}
:root[data-palette="monokai"][data-theme="dark"] {
	--uiColor: #f8f8f2; --muted: #b6b3a4; --bg: #272822; --panel: #303129;
	--border: #49483e; --control: #75715e; --hover: #3e3d32; --accent: #a6e22e;
	--contrast: #272822; --selected: #404b2a; --warning: #51492b; --success: #3b4c29; --error: #542b3c;
}
:root[data-palette="ayu"] {
	--uiColor: #5c6166; --muted: #626971; --bg: #fafafa; --panel: #f3f4f5;
	--border: #d9dde2; --control: #9ca4ad; --hover: #e9edf1; --accent: #925b00;
	--contrast: #fff; --selected: #f4e6ce; --warning: #f7e6be; --success: #e2edce; --error: #f7d9d9;
}
:root[data-palette="ayu"][data-theme="dark"] {
	--uiColor: #bfbdb6; --muted: #9b9e9e; --bg: #0d1017; --panel: #141821;
	--border: #2b3442; --control: #566171; --hover: #202936; --accent: #e6b450;
	--contrast: #0d1017; --selected: #383324; --warning: #493d23; --success: #293a26; --error: #482a30;
}

:root[data-palette]:not([data-palette="paper"]) {
	--color: var(--uiColor); --colorMild: var(--muted); --colorMilder: var(--muted);
	--backgroundColor: var(--bg); --backgroundColorMild: var(--panel); --backgroundColorMilder: var(--hover);
	--highlightBackground: var(--selected); --highlightBorderColor: var(--accent); --highlightBackgroundHover: var(--hover);
	--msgItemFocusBorderColor: var(--accent); --linkColor: var(--accent); --linkVisitedColor: var(--accent);
}
.themeControls { display: flex; flex-direction: column; gap: 10px; }
.themeAppearanceNote { color: var(--muted); font-size: 13px; }
[hidden] { display: none !important; }

.uiHeader label + label { margin-left: 0; }
.uiHeader > .themeAppearanceNote { border: 0; padding-left: 0; }
`;

	// .js/webui/settings.css
	var settings_default = '.loginAttemptsTable { table-layout: fixed; overflow-wrap: anywhere; }\n.loginAttemptsTable td { vertical-align: top; }\n.loginAttemptsTable .loginAttemptsCount { width: 64px; }\n.loginAttemptsTable .queueInfo:first-child { margin-top: 0; }\n@media (max-width: 760px) { .loginAttemptsTable th, .loginAttemptsTable td { padding: 6px 4px; } }\n.queueInfo { margin-top: 4px; }\n.queueInfoLabel { color: var(--muted); margin-right: 6px; font-size: 12px; }\n.uiBadge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 12px; }\n.uiBadgeError { background: var(--error); }\n\n* { box-sizing: border-box; }\nhtml, body { margin: 0; padding: 0; }\nbody { background: var(--bg); color: var(--color); font: 14px/1.5 var(--fontUI); }\na { color: var(--accent); text-underline-offset: 3px; }\nbutton, input, select, textarea { font: inherit; color: inherit; }\nbutton, select, input, textarea { border: 1px solid var(--control); border-radius: 6px; background: var(--bg); padding: 6px 10px; max-width: 100%; }\nbutton, select { min-height: 36px; cursor: pointer; }\ninput:not([type=checkbox]):not([type=radio]):not([type=hidden]), select:not([multiple]):not([size]) { height: 36px; }\nbutton:hover { background: var(--hover); }\nbutton[type=submit]:not(.dangerButton) { background: var(--accent); color: var(--contrast); border-color: var(--accent); font-weight: 600; }\nbutton:disabled, fieldset:disabled { opacity: .55; cursor: default; }\ninput[type=checkbox], input[type=radio] { accent-color: var(--accent); vertical-align: middle; margin: 0 4px 0 0; }\n:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }\nfieldset { border: 0; padding: 0; margin: 0; min-width: 0; }\nlabel { line-height: 1.8; }\nh1, h2, h3, h4 { color: var(--color); line-height: 1.3; }\nh1 { font-size: 24px; letter-spacing: -.5px; margin: 0 0 20px; }\nh1 a { color: var(--muted); text-decoration: none; font-weight: 400; }\nh2 { font-size: 19px; margin: 24px 0 12px; }\nh3, h4 { font-size: 14px; margin: 16px 0 8px; }\np { margin: 0 0 16px; max-width: 65em; }\nul { padding-left: 22px; }\nli { margin: 3px 0; }\n[title] { text-decoration: none; }\n[title]:hover { text-decoration: underline dotted; text-underline-offset: 3px; }\nbutton[title]:hover, a[title]:hover { text-decoration: none; }\n.uiHeader { min-height: 74px; flex-wrap: wrap; display: flex; align-items: center; gap: 20px; padding: 0 24px; border-bottom: 1px solid var(--border); background: var(--panel); }\n.brandName { font: bold 38px var(--fontBrand); letter-spacing: -1.5px; text-decoration: none; color: var(--color); }\n.uiHeader > span { color: var(--muted); border-left: 1px solid var(--control); padding-left: 20px; }\n.uiHeader label { margin-left: auto; color: var(--muted); display: flex; align-items: center; gap: 8px; }\n.uiHeader > a:not(.brandName) { text-decoration: none; }\n.uiLayout { display: grid; grid-template-columns: 190px minmax(0, 1fr); min-height: calc(100vh - 74px); }\n.uiNav { background: var(--panel); border-right: 1px solid var(--border); padding: 16px 10px; }\n.uiNav a { display: block; color: var(--color); text-decoration: none; padding: 5px 10px; border-radius: 5px; margin: 1px 0; }\n.uiNav a:hover { background: var(--hover); }\n.uiNav a[aria-current=page] { background: var(--selected); color: var(--accent); font-weight: 600; }\n.uiNav strong { display: block; font-size: 11px; text-transform: uppercase; letter-spacing: .08em; color: var(--muted); padding: 20px 10px 5px; }\n#page { min-width: 0; padding: 28px 32px; overflow-x: auto; }\n#page > div { max-width: 1500px; }\n#page > div > br { display: none; }\nform { margin: 12px 0; }\nform > fieldset > label { margin: 0 10px 8px 0; }\ntable { width: 100%; border-spacing: 0; border-collapse: collapse; font-size: 13px; }\ntd, th { padding: 7px 10px; text-align: left; border-bottom: 1px solid var(--border); }\ntd.alignRight, th.alignRight { text-align: right; font-variant-numeric: tabular-nums; }\nth { color: var(--muted); font-weight: 600; background: var(--panel); }\ntable table { width: auto; }\ntable table td, table table th { padding: 3px 6px; }\ntable.long > tbody > tr > td { padding: 10px; vertical-align: top; }\ntable.hover > tbody > tr:hover { background: var(--panel); }\nthead { position: sticky; top: 0; z-index: 1; background: var(--panel); }\n.literal, pre { background: var(--panel); padding: 12px 16px; border: 1px solid var(--border); border-radius: 6px; white-space: pre-wrap; overflow-wrap: anywhere; font: 13px/1.6 ui-monospace, monospace; tab-size: 4; }\n.uiFooter { margin-top: 32px; padding-top: 12px; border-top: 1px solid var(--border); font-size: 12px; color: var(--muted); }\n.uiLogin { background: var(--panel); }\n.uiLogin input { width: 100%; }\n.uiLogin button { width: 100%; }\n#page, .loadend { opacity: 1; }\n#page.loading, .loadstart { opacity: .35; transition: opacity .15s; }\n/* Keeping the caret inset while preserving native dropdown behavior. */\nselect:not([multiple]):not([size]), select:not([multiple])[size="1"] {\n  appearance: none;\n  padding-right: 32px;\n  background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(135deg, currentColor 50%, transparent 50%);\n  background-position: calc(100% - 14px) 50%, calc(100% - 10px) 50%;\n  background-size: 4px 4px;\n  background-repeat: no-repeat;\n}\n@media (forced-colors: active) {\n  select:not([multiple]):not([size]), select:not([multiple])[size="1"] { appearance: auto; background-image: none; }\n}\n\n\n@media (max-width: 760px) {\n .uiHeader { padding: 12px 16px; gap: 12px; }\n .uiHeader > span { display: none; }\n .uiHeader label { font-size: 12px; }\n .uiLayout { display: block; }\n .uiNav { display: flex; gap: 4px; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--border); padding: 8px; }\n .uiNav strong { display: none; }\n .uiNav a { white-space: nowrap; }\n #page { padding: 20px 16px; }\n .uiSection { padding: 16px; }\n}\n';

	// .js/webui/component.css
	var component_default = ':root { --danger: #a52b27; --dangerBackground: #fce9e6; --dangerBorder: #d8a5a0; }\n:root[data-theme="dark"] { --danger: #f2a099; --dangerBackground: #472a26; --dangerBorder: #90544d; }\nbutton.dangerButton { color: var(--danger); border-color: var(--dangerBorder); background: transparent; }\nbutton.dangerButton:hover:not(:disabled) { background: var(--dangerBackground); border-color: var(--danger); }\nbutton.dangerButton:focus-visible { outline-color: var(--danger); }\n\n.uiOverlay { position: fixed; inset: 0; background: #28252055; display: flex; align-items: center; justify-content: center; z-index: 50; padding: 16px; }\n.uiDialog { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 24px; box-shadow: 0 12px 36px #0002; max-width: 95vw; max-height: 95vh; overflow: auto; }\n.uiSection { min-width: 0; margin: 0 0 24px; padding: 20px; border: 1px solid var(--border); border-radius: 8px; background: var(--panel); scroll-margin-top: 20px; }\n.uiSection > h2:first-child { margin-top: 0; }\n.uiSection > :last-child { margin-bottom: 0; }\n.uiCallout { padding: 12px 14px; border: 1px solid var(--border); border-radius: 6px; margin: 12px 0; line-height: 1.5; overflow-wrap: anywhere; }\n.uiCallout p:last-child { margin-bottom: 0; }\n.uiActions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 16px; }\n.uiHelp { padding: 12px 14px; border: 1px solid var(--border); border-radius: 6px; margin: 16px 0; }\n.uiHelp summary { cursor: pointer; color: var(--muted); }\n.uiHelp[open] summary { margin-bottom: 12px; }\n.uiScroll { max-width: 100%; overflow: auto; }\n.uiDialog { min-width: min(340px, 100%); }\n.uiDialog:focus { outline: none; }\n.uiDialog > h1:first-child { margin-top: 0; }\n\n.uiLoginPanel { box-sizing: border-box; min-width: 0; width: 420px; max-width: calc(100vw - 32px); }\n.uiLoginPanel input { box-sizing: border-box; width: 100%; min-width: 0; }\n.uiLoginPanel .autosize { display: block; max-width: 100%; }\n.uiLoginPanel .autosize::after { display: none; }\n.loginNotice { margin: 0 0 20px; padding: 12px 14px; border: 1px solid var(--border); border-radius: 6px; background: var(--bg); font-size: 13px; line-height: 1.5; overflow-wrap: anywhere; }\n.loginNoticeTitle { display: block; margin-bottom: 4px; font-weight: 600; }\n.loginNotice > div:not(.loginNoticeTitle) { color: var(--muted); }\n\n.uiLoginPanel .uiLoginHeader { margin-bottom: 24px; }\n.uiLoginPanel .uiLoginHeader h1 { font: bold 38px/1.2 var(--fontBrand); letter-spacing: -1.5px; margin: 0 0 6px; color: var(--uiColor); }\n.uiLoginPanel .uiLoginHeader p { margin: 0; color: var(--muted); }\nbutton.primaryButton { background: var(--accent); color: var(--contrast); border-color: var(--accent); font-weight: 600; }\nbutton.primaryButton:hover:not(:disabled) { background: var(--accent); filter: brightness(.94); }\n.uiLoginPanel button.primaryButton { width: 100%; background: var(--accent); color: var(--contrast); border-color: var(--accent); font-weight: 600; }\n';

	// .js/ui.js
	var brandName = document.querySelector('meta[name="mox-ui-brand"]')?.content || "mox";
	var installUI = /* @__PURE__ */ __name((settings) => {
		const sheet = document.createElement("style");
		sheet.textContent = theme_default + component_default;
		if (settings) {
			sheet.textContent += settings_default;
		}
		document.head.prepend(sheet);
	}, "installUI");

	// .js/webmail/api.js
	var Validation;
	(function(Validation2) {
		Validation2[Validation2["ValidationUnknown"] = 0] = "ValidationUnknown";
		Validation2[Validation2["ValidationStrict"] = 1] = "ValidationStrict";
		Validation2[Validation2["ValidationDMARC"] = 2] = "ValidationDMARC";
		Validation2[Validation2["ValidationRelaxed"] = 3] = "ValidationRelaxed";
		Validation2[Validation2["ValidationPass"] = 4] = "ValidationPass";
		Validation2[Validation2["ValidationNeutral"] = 5] = "ValidationNeutral";
		Validation2[Validation2["ValidationTemperror"] = 6] = "ValidationTemperror";
		Validation2[Validation2["ValidationPermerror"] = 7] = "ValidationPermerror";
		Validation2[Validation2["ValidationFail"] = 8] = "ValidationFail";
		Validation2[Validation2["ValidationSoftfail"] = 9] = "ValidationSoftfail";
		Validation2[Validation2["ValidationNone"] = 10] = "ValidationNone";
	})(Validation || (Validation = {}));
	var ThreadMode;
	(function(ThreadMode2) {
		ThreadMode2["ThreadOff"] = "off";
		ThreadMode2["ThreadOn"] = "on";
		ThreadMode2["ThreadUnread"] = "unread";
	})(ThreadMode || (ThreadMode = {}));
	var AttachmentType;
	(function(AttachmentType2) {
		AttachmentType2["AttachmentIndifferent"] = "";
		AttachmentType2["AttachmentNone"] = "none";
		AttachmentType2["AttachmentAny"] = "any";
		AttachmentType2["AttachmentImage"] = "image";
		AttachmentType2["AttachmentPDF"] = "pdf";
		AttachmentType2["AttachmentArchive"] = "archive";
		AttachmentType2["AttachmentSpreadsheet"] = "spreadsheet";
		AttachmentType2["AttachmentDocument"] = "document";
		AttachmentType2["AttachmentPresentation"] = "presentation";
	})(AttachmentType || (AttachmentType = {}));
	var ViewMode;
	(function(ViewMode2) {
		ViewMode2["ModeText"] = "text";
		ViewMode2["ModeHTML"] = "html";
		ViewMode2["ModeHTMLExt"] = "htmlext";
	})(ViewMode || (ViewMode = {}));
	var SecurityResult;
	(function(SecurityResult2) {
		SecurityResult2["SecurityResultError"] = "error";
		SecurityResult2["SecurityResultNo"] = "no";
		SecurityResult2["SecurityResultYes"] = "yes";
		SecurityResult2["SecurityResultUnknown"] = "unknown";
	})(SecurityResult || (SecurityResult = {}));
	var Quoting;
	(function(Quoting2) {
		Quoting2["Default"] = "";
		Quoting2["Bottom"] = "bottom";
		Quoting2["Top"] = "top";
	})(Quoting || (Quoting = {}));
	var structTypes = { "Address": true, "Attachment": true, "ChangeMailboxAdd": true, "ChangeMailboxCounts": true, "ChangeMailboxKeywords": true, "ChangeMailboxRemove": true, "ChangeMailboxRename": true, "ChangeMailboxSpecialUse": true, "ChangeMsgAdd": true, "ChangeMsgFlags": true, "ChangeMsgRemove": true, "ChangeMsgThread": true, "ComposeMessage": true, "Domain": true, "DomainAddressConfig": true, "Envelope": true, "EventStart": true, "EventViewChanges": true, "EventViewErr": true, "EventViewMsgs": true, "EventViewReset": true, "File": true, "Filter": true, "Flags": true, "ForwardAttachments": true, "FromAddressSettings": true, "Mailbox": true, "Message": true, "MessageAddress": true, "MessageEnvelope": true, "MessageItem": true, "NotFilter": true, "Page": true, "ParsedMessage": true, "Part": true, "Query": true, "RecipientSecurity": true, "Request": true, "Ruleset": true, "Settings": true, "SpecialUse": true, "SubmitMessage": true };
	var stringsTypes = { "AttachmentType": true, "CSRFToken": true, "Localpart": true, "Quoting": true, "SecurityResult": true, "ThreadMode": true, "ViewMode": true };
	var intsTypes = { "ModSeq": true, "UID": true, "Validation": true };
	var types = {
		"Request": { "Name": "Request", "Docs": "", "Fields": [{ "Name": "ID", "Docs": "", "Typewords": ["int64"] }, { "Name": "SSEID", "Docs": "", "Typewords": ["int64"] }, { "Name": "ViewID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Cancel", "Docs": "", "Typewords": ["bool"] }, { "Name": "Query", "Docs": "", "Typewords": ["Query"] }, { "Name": "Page", "Docs": "", "Typewords": ["Page"] }] },
		"Query": { "Name": "Query", "Docs": "", "Fields": [{ "Name": "OrderAsc", "Docs": "", "Typewords": ["bool"] }, { "Name": "Threading", "Docs": "", "Typewords": ["ThreadMode"] }, { "Name": "Filter", "Docs": "", "Typewords": ["Filter"] }, { "Name": "NotFilter", "Docs": "", "Typewords": ["NotFilter"] }] },
		"Filter": { "Name": "Filter", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "MailboxChildrenIncluded", "Docs": "", "Typewords": ["bool"] }, { "Name": "MailboxName", "Docs": "", "Typewords": ["string"] }, { "Name": "Words", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "From", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "To", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Oldest", "Docs": "", "Typewords": ["nullable", "timestamp"] }, { "Name": "Newest", "Docs": "", "Typewords": ["nullable", "timestamp"] }, { "Name": "Subject", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Attachments", "Docs": "", "Typewords": ["AttachmentType"] }, { "Name": "Labels", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Headers", "Docs": "", "Typewords": ["[]", "[]", "string"] }, { "Name": "SizeMin", "Docs": "", "Typewords": ["int64"] }, { "Name": "SizeMax", "Docs": "", "Typewords": ["int64"] }] },
		"NotFilter": { "Name": "NotFilter", "Docs": "", "Fields": [{ "Name": "Words", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "From", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "To", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Subject", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Attachments", "Docs": "", "Typewords": ["AttachmentType"] }, { "Name": "Labels", "Docs": "", "Typewords": ["[]", "string"] }] },
		"Page": { "Name": "Page", "Docs": "", "Fields": [{ "Name": "AnchorMessageID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Count", "Docs": "", "Typewords": ["int32"] }, { "Name": "DestMessageID", "Docs": "", "Typewords": ["int64"] }] },
		"MessageItem": { "Name": "MessageItem", "Docs": "", "Fields": [{ "Name": "Message", "Docs": "", "Typewords": ["Message"] }, { "Name": "Envelope", "Docs": "", "Typewords": ["MessageEnvelope"] }, { "Name": "Attachments", "Docs": "", "Typewords": ["[]", "Attachment"] }, { "Name": "IsSigned", "Docs": "", "Typewords": ["bool"] }, { "Name": "IsEncrypted", "Docs": "", "Typewords": ["bool"] }, { "Name": "MatchQuery", "Docs": "", "Typewords": ["bool"] }, { "Name": "MoreHeaders", "Docs": "", "Typewords": ["[]", "[]", "string"] }] },
		"Message": { "Name": "Message", "Docs": "", "Fields": [{ "Name": "ID", "Docs": "", "Typewords": ["int64"] }, { "Name": "UID", "Docs": "", "Typewords": ["UID"] }, { "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }, { "Name": "CreateSeq", "Docs": "", "Typewords": ["ModSeq"] }, { "Name": "Expunged", "Docs": "", "Typewords": ["bool"] }, { "Name": "IsReject", "Docs": "", "Typewords": ["bool"] }, { "Name": "IsForward", "Docs": "", "Typewords": ["bool"] }, { "Name": "MailboxOrigID", "Docs": "", "Typewords": ["int64"] }, { "Name": "MailboxDestinedID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Received", "Docs": "", "Typewords": ["timestamp"] }, { "Name": "SaveDate", "Docs": "", "Typewords": ["nullable", "timestamp"] }, { "Name": "RemoteIP", "Docs": "", "Typewords": ["string"] }, { "Name": "RemoteIPMasked1", "Docs": "", "Typewords": ["string"] }, { "Name": "RemoteIPMasked2", "Docs": "", "Typewords": ["string"] }, { "Name": "RemoteIPMasked3", "Docs": "", "Typewords": ["string"] }, { "Name": "EHLODomain", "Docs": "", "Typewords": ["string"] }, { "Name": "MailFrom", "Docs": "", "Typewords": ["string"] }, { "Name": "MailFromLocalpart", "Docs": "", "Typewords": ["Localpart"] }, { "Name": "MailFromDomain", "Docs": "", "Typewords": ["string"] }, { "Name": "RcptToLocalpart", "Docs": "", "Typewords": ["Localpart"] }, { "Name": "RcptToDomain", "Docs": "", "Typewords": ["string"] }, { "Name": "MsgFromLocalpart", "Docs": "", "Typewords": ["Localpart"] }, { "Name": "MsgFromDomain", "Docs": "", "Typewords": ["string"] }, { "Name": "MsgFromOrgDomain", "Docs": "", "Typewords": ["string"] }, { "Name": "EHLOValidated", "Docs": "", "Typewords": ["bool"] }, { "Name": "MailFromValidated", "Docs": "", "Typewords": ["bool"] }, { "Name": "MsgFromValidated", "Docs": "", "Typewords": ["bool"] }, { "Name": "EHLOValidation", "Docs": "", "Typewords": ["Validation"] }, { "Name": "MailFromValidation", "Docs": "", "Typewords": ["Validation"] }, { "Name": "MsgFromValidation", "Docs": "", "Typewords": ["Validation"] }, { "Name": "DKIMDomains", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "OrigEHLODomain", "Docs": "", "Typewords": ["string"] }, { "Name": "OrigDKIMDomains", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "MessageID", "Docs": "", "Typewords": ["string"] }, { "Name": "SubjectBase", "Docs": "", "Typewords": ["string"] }, { "Name": "MessageHash", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ThreadID", "Docs": "", "Typewords": ["int64"] }, { "Name": "ThreadParentIDs", "Docs": "", "Typewords": ["[]", "int64"] }, { "Name": "ThreadMissingLink", "Docs": "", "Typewords": ["bool"] }, { "Name": "ThreadMuted", "Docs": "", "Typewords": ["bool"] }, { "Name": "ThreadCollapsed", "Docs": "", "Typewords": ["bool"] }, { "Name": "IsMailingList", "Docs": "", "Typewords": ["bool"] }, { "Name": "DSN", "Docs": "", "Typewords": ["bool"] }, { "Name": "ReceivedTLSVersion", "Docs": "", "Typewords": ["uint16"] }, { "Name": "ReceivedTLSCipherSuite", "Docs": "", "Typewords": ["uint16"] }, { "Name": "ReceivedRequireTLS", "Docs": "", "Typewords": ["bool"] }, { "Name": "Seen", "Docs": "", "Typewords": ["bool"] }, { "Name": "Answered", "Docs": "", "Typewords": ["bool"] }, { "Name": "Flagged", "Docs": "", "Typewords": ["bool"] }, { "Name": "Forwarded", "Docs": "", "Typewords": ["bool"] }, { "Name": "Junk", "Docs": "", "Typewords": ["bool"] }, { "Name": "Notjunk", "Docs": "", "Typewords": ["bool"] }, { "Name": "Deleted", "Docs": "", "Typewords": ["bool"] }, { "Name": "Draft", "Docs": "", "Typewords": ["bool"] }, { "Name": "Phishing", "Docs": "", "Typewords": ["bool"] }, { "Name": "MDNSent", "Docs": "", "Typewords": ["bool"] }, { "Name": "Keywords", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Size", "Docs": "", "Typewords": ["int64"] }, { "Name": "TrainedJunk", "Docs": "", "Typewords": ["nullable", "bool"] }, { "Name": "MsgPrefix", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "Preview", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ParsedBuf", "Docs": "", "Typewords": ["nullable", "string"] }] },
		"MessageEnvelope": { "Name": "MessageEnvelope", "Docs": "", "Fields": [{ "Name": "Date", "Docs": "", "Typewords": ["timestamp"] }, { "Name": "Subject", "Docs": "", "Typewords": ["string"] }, { "Name": "From", "Docs": "", "Typewords": ["[]", "MessageAddress"] }, { "Name": "Sender", "Docs": "", "Typewords": ["[]", "MessageAddress"] }, { "Name": "ReplyTo", "Docs": "", "Typewords": ["[]", "MessageAddress"] }, { "Name": "To", "Docs": "", "Typewords": ["[]", "MessageAddress"] }, { "Name": "CC", "Docs": "", "Typewords": ["[]", "MessageAddress"] }, { "Name": "BCC", "Docs": "", "Typewords": ["[]", "MessageAddress"] }, { "Name": "InReplyTo", "Docs": "", "Typewords": ["string"] }, { "Name": "MessageID", "Docs": "", "Typewords": ["string"] }] },
		"MessageAddress": { "Name": "MessageAddress", "Docs": "", "Fields": [{ "Name": "Name", "Docs": "", "Typewords": ["string"] }, { "Name": "User", "Docs": "", "Typewords": ["string"] }, { "Name": "Domain", "Docs": "", "Typewords": ["Domain"] }] },
		"Domain": { "Name": "Domain", "Docs": "", "Fields": [{ "Name": "ASCII", "Docs": "", "Typewords": ["string"] }, { "Name": "Unicode", "Docs": "", "Typewords": ["string"] }] },
		"Attachment": { "Name": "Attachment", "Docs": "", "Fields": [{ "Name": "Path", "Docs": "", "Typewords": ["[]", "int32"] }, { "Name": "Filename", "Docs": "", "Typewords": ["string"] }, { "Name": "Part", "Docs": "", "Typewords": ["Part"] }] },
		"Part": { "Name": "Part", "Docs": "", "Fields": [{ "Name": "BoundaryOffset", "Docs": "", "Typewords": ["int64"] }, { "Name": "HeaderOffset", "Docs": "", "Typewords": ["int64"] }, { "Name": "BodyOffset", "Docs": "", "Typewords": ["int64"] }, { "Name": "EndOffset", "Docs": "", "Typewords": ["int64"] }, { "Name": "RawLineCount", "Docs": "", "Typewords": ["int64"] }, { "Name": "DecodedSize", "Docs": "", "Typewords": ["int64"] }, { "Name": "MediaType", "Docs": "", "Typewords": ["string"] }, { "Name": "MediaSubType", "Docs": "", "Typewords": ["string"] }, { "Name": "ContentTypeParams", "Docs": "", "Typewords": ["{}", "string"] }, { "Name": "ContentID", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ContentDescription", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ContentTransferEncoding", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ContentDisposition", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ContentMD5", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ContentLanguage", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "ContentLocation", "Docs": "", "Typewords": ["nullable", "string"] }, { "Name": "Envelope", "Docs": "", "Typewords": ["nullable", "Envelope"] }, { "Name": "Parts", "Docs": "", "Typewords": ["[]", "Part"] }, { "Name": "Message", "Docs": "", "Typewords": ["nullable", "Part"] }] },
		"Envelope": { "Name": "Envelope", "Docs": "", "Fields": [{ "Name": "Date", "Docs": "", "Typewords": ["timestamp"] }, { "Name": "Subject", "Docs": "", "Typewords": ["string"] }, { "Name": "From", "Docs": "", "Typewords": ["[]", "Address"] }, { "Name": "Sender", "Docs": "", "Typewords": ["[]", "Address"] }, { "Name": "ReplyTo", "Docs": "", "Typewords": ["[]", "Address"] }, { "Name": "To", "Docs": "", "Typewords": ["[]", "Address"] }, { "Name": "CC", "Docs": "", "Typewords": ["[]", "Address"] }, { "Name": "BCC", "Docs": "", "Typewords": ["[]", "Address"] }, { "Name": "InReplyTo", "Docs": "", "Typewords": ["string"] }, { "Name": "MessageID", "Docs": "", "Typewords": ["string"] }] },
		"Address": { "Name": "Address", "Docs": "", "Fields": [{ "Name": "Name", "Docs": "", "Typewords": ["string"] }, { "Name": "User", "Docs": "", "Typewords": ["string"] }, { "Name": "Host", "Docs": "", "Typewords": ["string"] }] },
		"ParsedMessage": { "Name": "ParsedMessage", "Docs": "", "Fields": [{ "Name": "ID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Part", "Docs": "", "Typewords": ["Part"] }, { "Name": "Headers", "Docs": "", "Typewords": ["{}", "[]", "string"] }, { "Name": "ViewMode", "Docs": "", "Typewords": ["ViewMode"] }, { "Name": "Texts", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "HasHTML", "Docs": "", "Typewords": ["bool"] }, { "Name": "ListReplyAddress", "Docs": "", "Typewords": ["nullable", "MessageAddress"] }, { "Name": "TextPaths", "Docs": "", "Typewords": ["[]", "[]", "int32"] }, { "Name": "HTMLPath", "Docs": "", "Typewords": ["[]", "int32"] }] },
		"FromAddressSettings": { "Name": "FromAddressSettings", "Docs": "", "Fields": [{ "Name": "FromAddress", "Docs": "", "Typewords": ["string"] }, { "Name": "ViewMode", "Docs": "", "Typewords": ["ViewMode"] }] },
		"ComposeMessage": { "Name": "ComposeMessage", "Docs": "", "Fields": [{ "Name": "From", "Docs": "", "Typewords": ["string"] }, { "Name": "To", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Cc", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Bcc", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "ReplyTo", "Docs": "", "Typewords": ["string"] }, { "Name": "Subject", "Docs": "", "Typewords": ["string"] }, { "Name": "TextBody", "Docs": "", "Typewords": ["string"] }, { "Name": "ResponseMessageID", "Docs": "", "Typewords": ["int64"] }, { "Name": "DraftMessageID", "Docs": "", "Typewords": ["int64"] }] },
		"SubmitMessage": { "Name": "SubmitMessage", "Docs": "", "Fields": [{ "Name": "From", "Docs": "", "Typewords": ["string"] }, { "Name": "To", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Cc", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "Bcc", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "ReplyTo", "Docs": "", "Typewords": ["string"] }, { "Name": "Subject", "Docs": "", "Typewords": ["string"] }, { "Name": "TextBody", "Docs": "", "Typewords": ["string"] }, { "Name": "Attachments", "Docs": "", "Typewords": ["[]", "File"] }, { "Name": "ForwardAttachments", "Docs": "", "Typewords": ["ForwardAttachments"] }, { "Name": "IsForward", "Docs": "", "Typewords": ["bool"] }, { "Name": "ResponseMessageID", "Docs": "", "Typewords": ["int64"] }, { "Name": "UserAgent", "Docs": "", "Typewords": ["string"] }, { "Name": "RequireTLS", "Docs": "", "Typewords": ["nullable", "bool"] }, { "Name": "FutureRelease", "Docs": "", "Typewords": ["nullable", "timestamp"] }, { "Name": "ArchiveThread", "Docs": "", "Typewords": ["bool"] }, { "Name": "ArchiveReferenceMailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "DraftMessageID", "Docs": "", "Typewords": ["int64"] }] },
		"File": { "Name": "File", "Docs": "", "Fields": [{ "Name": "Filename", "Docs": "", "Typewords": ["string"] }, { "Name": "DataURI", "Docs": "", "Typewords": ["string"] }] },
		"ForwardAttachments": { "Name": "ForwardAttachments", "Docs": "", "Fields": [{ "Name": "MessageID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Paths", "Docs": "", "Typewords": ["[]", "[]", "int32"] }] },
		"Mailbox": { "Name": "Mailbox", "Docs": "", "Fields": [{ "Name": "ID", "Docs": "", "Typewords": ["int64"] }, { "Name": "CreateSeq", "Docs": "", "Typewords": ["ModSeq"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }, { "Name": "Expunged", "Docs": "", "Typewords": ["bool"] }, { "Name": "ParentID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Name", "Docs": "", "Typewords": ["string"] }, { "Name": "UIDValidity", "Docs": "", "Typewords": ["uint32"] }, { "Name": "UIDNext", "Docs": "", "Typewords": ["UID"] }, { "Name": "Archive", "Docs": "", "Typewords": ["bool"] }, { "Name": "Draft", "Docs": "", "Typewords": ["bool"] }, { "Name": "Junk", "Docs": "", "Typewords": ["bool"] }, { "Name": "Sent", "Docs": "", "Typewords": ["bool"] }, { "Name": "Trash", "Docs": "", "Typewords": ["bool"] }, { "Name": "Keywords", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "HaveCounts", "Docs": "", "Typewords": ["bool"] }, { "Name": "Total", "Docs": "", "Typewords": ["int64"] }, { "Name": "Deleted", "Docs": "", "Typewords": ["int64"] }, { "Name": "Unread", "Docs": "", "Typewords": ["int64"] }, { "Name": "Unseen", "Docs": "", "Typewords": ["int64"] }, { "Name": "Size", "Docs": "", "Typewords": ["int64"] }] },
		"RecipientSecurity": { "Name": "RecipientSecurity", "Docs": "", "Fields": [{ "Name": "STARTTLS", "Docs": "", "Typewords": ["SecurityResult"] }, { "Name": "MTASTS", "Docs": "", "Typewords": ["SecurityResult"] }, { "Name": "DNSSEC", "Docs": "", "Typewords": ["SecurityResult"] }, { "Name": "DANE", "Docs": "", "Typewords": ["SecurityResult"] }, { "Name": "RequireTLS", "Docs": "", "Typewords": ["SecurityResult"] }] },
		"Settings": { "Name": "Settings", "Docs": "", "Fields": [{ "Name": "ID", "Docs": "", "Typewords": ["uint8"] }, { "Name": "Signature", "Docs": "", "Typewords": ["string"] }, { "Name": "Quoting", "Docs": "", "Typewords": ["Quoting"] }, { "Name": "ShowAddressSecurity", "Docs": "", "Typewords": ["bool"] }, { "Name": "ShowHTML", "Docs": "", "Typewords": ["bool"] }, { "Name": "NoShowShortcuts", "Docs": "", "Typewords": ["bool"] }, { "Name": "ShowHeaders", "Docs": "", "Typewords": ["[]", "string"] }] },
		"Ruleset": { "Name": "Ruleset", "Docs": "", "Fields": [{ "Name": "SMTPMailFromRegexp", "Docs": "", "Typewords": ["string"] }, { "Name": "MsgFromRegexp", "Docs": "", "Typewords": ["string"] }, { "Name": "VerifiedDomain", "Docs": "", "Typewords": ["string"] }, { "Name": "HeadersRegexp", "Docs": "", "Typewords": ["{}", "string"] }, { "Name": "IsForward", "Docs": "", "Typewords": ["bool"] }, { "Name": "ListAllowDomain", "Docs": "", "Typewords": ["string"] }, { "Name": "AcceptRejectsToMailbox", "Docs": "", "Typewords": ["string"] }, { "Name": "Mailbox", "Docs": "", "Typewords": ["string"] }, { "Name": "Comment", "Docs": "", "Typewords": ["string"] }, { "Name": "VerifiedDNSDomain", "Docs": "", "Typewords": ["Domain"] }, { "Name": "ListAllowDNSDomain", "Docs": "", "Typewords": ["Domain"] }] },
		"EventStart": { "Name": "EventStart", "Docs": "", "Fields": [{ "Name": "SSEID", "Docs": "", "Typewords": ["int64"] }, { "Name": "LoginAddress", "Docs": "", "Typewords": ["MessageAddress"] }, { "Name": "Addresses", "Docs": "", "Typewords": ["[]", "MessageAddress"] }, { "Name": "DomainAddressConfigs", "Docs": "", "Typewords": ["{}", "DomainAddressConfig"] }, { "Name": "MailboxName", "Docs": "", "Typewords": ["string"] }, { "Name": "Mailboxes", "Docs": "", "Typewords": ["[]", "Mailbox"] }, { "Name": "Introbox", "Docs": "", "Typewords": ["string"] }, { "Name": "RejectsMailbox", "Docs": "", "Typewords": ["string"] }, { "Name": "Settings", "Docs": "", "Typewords": ["Settings"] }, { "Name": "AccountPath", "Docs": "", "Typewords": ["string"] }, { "Name": "Version", "Docs": "", "Typewords": ["string"] }] },
		"DomainAddressConfig": { "Name": "DomainAddressConfig", "Docs": "", "Fields": [{ "Name": "LocalpartCatchallSeparators", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "LocalpartCaseSensitive", "Docs": "", "Typewords": ["bool"] }] },
		"EventViewErr": { "Name": "EventViewErr", "Docs": "", "Fields": [{ "Name": "ViewID", "Docs": "", "Typewords": ["int64"] }, { "Name": "RequestID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Err", "Docs": "", "Typewords": ["string"] }] },
		"EventViewReset": { "Name": "EventViewReset", "Docs": "", "Fields": [{ "Name": "ViewID", "Docs": "", "Typewords": ["int64"] }, { "Name": "RequestID", "Docs": "", "Typewords": ["int64"] }] },
		"EventViewMsgs": { "Name": "EventViewMsgs", "Docs": "", "Fields": [{ "Name": "ViewID", "Docs": "", "Typewords": ["int64"] }, { "Name": "RequestID", "Docs": "", "Typewords": ["int64"] }, { "Name": "MessageItems", "Docs": "", "Typewords": ["[]", "[]", "MessageItem"] }, { "Name": "ParsedMessage", "Docs": "", "Typewords": ["nullable", "ParsedMessage"] }, { "Name": "ViewEnd", "Docs": "", "Typewords": ["bool"] }] },
		"EventViewChanges": { "Name": "EventViewChanges", "Docs": "", "Fields": [{ "Name": "ViewID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Changes", "Docs": "", "Typewords": ["[]", "[]", "any"] }] },
		"ChangeMsgAdd": { "Name": "ChangeMsgAdd", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "UID", "Docs": "", "Typewords": ["UID"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }, { "Name": "Flags", "Docs": "", "Typewords": ["Flags"] }, { "Name": "Keywords", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "MessageCountIMAP", "Docs": "", "Typewords": ["uint32"] }, { "Name": "Unseen", "Docs": "", "Typewords": ["uint32"] }, { "Name": "MessageItems", "Docs": "", "Typewords": ["[]", "MessageItem"] }] },
		"Flags": { "Name": "Flags", "Docs": "", "Fields": [{ "Name": "Seen", "Docs": "", "Typewords": ["bool"] }, { "Name": "Answered", "Docs": "", "Typewords": ["bool"] }, { "Name": "Flagged", "Docs": "", "Typewords": ["bool"] }, { "Name": "Forwarded", "Docs": "", "Typewords": ["bool"] }, { "Name": "Junk", "Docs": "", "Typewords": ["bool"] }, { "Name": "Notjunk", "Docs": "", "Typewords": ["bool"] }, { "Name": "Deleted", "Docs": "", "Typewords": ["bool"] }, { "Name": "Draft", "Docs": "", "Typewords": ["bool"] }, { "Name": "Phishing", "Docs": "", "Typewords": ["bool"] }, { "Name": "MDNSent", "Docs": "", "Typewords": ["bool"] }] },
		"ChangeMsgRemove": { "Name": "ChangeMsgRemove", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "UIDs", "Docs": "", "Typewords": ["[]", "UID"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }, { "Name": "MsgIDs", "Docs": "", "Typewords": ["[]", "int64"] }, { "Name": "UIDNext", "Docs": "", "Typewords": ["UID"] }, { "Name": "MessageCountIMAP", "Docs": "", "Typewords": ["uint32"] }, { "Name": "Unseen", "Docs": "", "Typewords": ["uint32"] }] },
		"ChangeMsgFlags": { "Name": "ChangeMsgFlags", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "UID", "Docs": "", "Typewords": ["UID"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }, { "Name": "Mask", "Docs": "", "Typewords": ["Flags"] }, { "Name": "Flags", "Docs": "", "Typewords": ["Flags"] }, { "Name": "Keywords", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "UIDValidity", "Docs": "", "Typewords": ["uint32"] }, { "Name": "Unseen", "Docs": "", "Typewords": ["uint32"] }] },
		"ChangeMsgThread": { "Name": "ChangeMsgThread", "Docs": "", "Fields": [{ "Name": "MessageIDs", "Docs": "", "Typewords": ["[]", "int64"] }, { "Name": "Muted", "Docs": "", "Typewords": ["bool"] }, { "Name": "Collapsed", "Docs": "", "Typewords": ["bool"] }] },
		"ChangeMailboxRemove": { "Name": "ChangeMailboxRemove", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "Name", "Docs": "", "Typewords": ["string"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }] },
		"ChangeMailboxAdd": { "Name": "ChangeMailboxAdd", "Docs": "", "Fields": [{ "Name": "Mailbox", "Docs": "", "Typewords": ["Mailbox"] }] },
		"ChangeMailboxRename": { "Name": "ChangeMailboxRename", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "OldName", "Docs": "", "Typewords": ["string"] }, { "Name": "NewName", "Docs": "", "Typewords": ["string"] }, { "Name": "Flags", "Docs": "", "Typewords": ["[]", "string"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }] },
		"ChangeMailboxCounts": { "Name": "ChangeMailboxCounts", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "MailboxName", "Docs": "", "Typewords": ["string"] }, { "Name": "Total", "Docs": "", "Typewords": ["int64"] }, { "Name": "Deleted", "Docs": "", "Typewords": ["int64"] }, { "Name": "Unread", "Docs": "", "Typewords": ["int64"] }, { "Name": "Unseen", "Docs": "", "Typewords": ["int64"] }, { "Name": "Size", "Docs": "", "Typewords": ["int64"] }] },
		"ChangeMailboxSpecialUse": { "Name": "ChangeMailboxSpecialUse", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "MailboxName", "Docs": "", "Typewords": ["string"] }, { "Name": "SpecialUse", "Docs": "", "Typewords": ["SpecialUse"] }, { "Name": "ModSeq", "Docs": "", "Typewords": ["ModSeq"] }] },
		"SpecialUse": { "Name": "SpecialUse", "Docs": "", "Fields": [{ "Name": "Archive", "Docs": "", "Typewords": ["bool"] }, { "Name": "Draft", "Docs": "", "Typewords": ["bool"] }, { "Name": "Junk", "Docs": "", "Typewords": ["bool"] }, { "Name": "Sent", "Docs": "", "Typewords": ["bool"] }, { "Name": "Trash", "Docs": "", "Typewords": ["bool"] }] },
		"ChangeMailboxKeywords": { "Name": "ChangeMailboxKeywords", "Docs": "", "Fields": [{ "Name": "MailboxID", "Docs": "", "Typewords": ["int64"] }, { "Name": "MailboxName", "Docs": "", "Typewords": ["string"] }, { "Name": "Keywords", "Docs": "", "Typewords": ["[]", "string"] }] },
		"UID": { "Name": "UID", "Docs": "", "Values": null },
		"ModSeq": { "Name": "ModSeq", "Docs": "", "Values": null },
		"Validation": { "Name": "Validation", "Docs": "", "Values": [{ "Name": "ValidationUnknown", "Value": 0, "Docs": "" }, { "Name": "ValidationStrict", "Value": 1, "Docs": "" }, { "Name": "ValidationDMARC", "Value": 2, "Docs": "" }, { "Name": "ValidationRelaxed", "Value": 3, "Docs": "" }, { "Name": "ValidationPass", "Value": 4, "Docs": "" }, { "Name": "ValidationNeutral", "Value": 5, "Docs": "" }, { "Name": "ValidationTemperror", "Value": 6, "Docs": "" }, { "Name": "ValidationPermerror", "Value": 7, "Docs": "" }, { "Name": "ValidationFail", "Value": 8, "Docs": "" }, { "Name": "ValidationSoftfail", "Value": 9, "Docs": "" }, { "Name": "ValidationNone", "Value": 10, "Docs": "" }] },
		"CSRFToken": { "Name": "CSRFToken", "Docs": "", "Values": null },
		"ThreadMode": { "Name": "ThreadMode", "Docs": "", "Values": [{ "Name": "ThreadOff", "Value": "off", "Docs": "" }, { "Name": "ThreadOn", "Value": "on", "Docs": "" }, { "Name": "ThreadUnread", "Value": "unread", "Docs": "" }] },
		"AttachmentType": { "Name": "AttachmentType", "Docs": "", "Values": [{ "Name": "AttachmentIndifferent", "Value": "", "Docs": "" }, { "Name": "AttachmentNone", "Value": "none", "Docs": "" }, { "Name": "AttachmentAny", "Value": "any", "Docs": "" }, { "Name": "AttachmentImage", "Value": "image", "Docs": "" }, { "Name": "AttachmentPDF", "Value": "pdf", "Docs": "" }, { "Name": "AttachmentArchive", "Value": "archive", "Docs": "" }, { "Name": "AttachmentSpreadsheet", "Value": "spreadsheet", "Docs": "" }, { "Name": "AttachmentDocument", "Value": "document", "Docs": "" }, { "Name": "AttachmentPresentation", "Value": "presentation", "Docs": "" }] },
		"Localpart": { "Name": "Localpart", "Docs": "", "Values": null },
		"ViewMode": { "Name": "ViewMode", "Docs": "", "Values": [{ "Name": "ModeText", "Value": "text", "Docs": "" }, { "Name": "ModeHTML", "Value": "html", "Docs": "" }, { "Name": "ModeHTMLExt", "Value": "htmlext", "Docs": "" }] },
		"SecurityResult": { "Name": "SecurityResult", "Docs": "", "Values": [{ "Name": "SecurityResultError", "Value": "error", "Docs": "" }, { "Name": "SecurityResultNo", "Value": "no", "Docs": "" }, { "Name": "SecurityResultYes", "Value": "yes", "Docs": "" }, { "Name": "SecurityResultUnknown", "Value": "unknown", "Docs": "" }] },
		"Quoting": { "Name": "Quoting", "Docs": "", "Values": [{ "Name": "Default", "Value": "", "Docs": "" }, { "Name": "Bottom", "Value": "bottom", "Docs": "" }, { "Name": "Top", "Value": "top", "Docs": "" }] }
	};
	var parser = {
		Request: /* @__PURE__ */ __name((v) => parse("Request", v), "Request"),
		Query: /* @__PURE__ */ __name((v) => parse("Query", v), "Query"),
		Filter: /* @__PURE__ */ __name((v) => parse("Filter", v), "Filter"),
		NotFilter: /* @__PURE__ */ __name((v) => parse("NotFilter", v), "NotFilter"),
		Page: /* @__PURE__ */ __name((v) => parse("Page", v), "Page"),
		MessageItem: /* @__PURE__ */ __name((v) => parse("MessageItem", v), "MessageItem"),
		Message: /* @__PURE__ */ __name((v) => parse("Message", v), "Message"),
		MessageEnvelope: /* @__PURE__ */ __name((v) => parse("MessageEnvelope", v), "MessageEnvelope"),
		MessageAddress: /* @__PURE__ */ __name((v) => parse("MessageAddress", v), "MessageAddress"),
		Domain: /* @__PURE__ */ __name((v) => parse("Domain", v), "Domain"),
		Attachment: /* @__PURE__ */ __name((v) => parse("Attachment", v), "Attachment"),
		Part: /* @__PURE__ */ __name((v) => parse("Part", v), "Part"),
		Envelope: /* @__PURE__ */ __name((v) => parse("Envelope", v), "Envelope"),
		Address: /* @__PURE__ */ __name((v) => parse("Address", v), "Address"),
		ParsedMessage: /* @__PURE__ */ __name((v) => parse("ParsedMessage", v), "ParsedMessage"),
		FromAddressSettings: /* @__PURE__ */ __name((v) => parse("FromAddressSettings", v), "FromAddressSettings"),
		ComposeMessage: /* @__PURE__ */ __name((v) => parse("ComposeMessage", v), "ComposeMessage"),
		SubmitMessage: /* @__PURE__ */ __name((v) => parse("SubmitMessage", v), "SubmitMessage"),
		File: /* @__PURE__ */ __name((v) => parse("File", v), "File"),
		ForwardAttachments: /* @__PURE__ */ __name((v) => parse("ForwardAttachments", v), "ForwardAttachments"),
		Mailbox: /* @__PURE__ */ __name((v) => parse("Mailbox", v), "Mailbox"),
		RecipientSecurity: /* @__PURE__ */ __name((v) => parse("RecipientSecurity", v), "RecipientSecurity"),
		Settings: /* @__PURE__ */ __name((v) => parse("Settings", v), "Settings"),
		Ruleset: /* @__PURE__ */ __name((v) => parse("Ruleset", v), "Ruleset"),
		EventStart: /* @__PURE__ */ __name((v) => parse("EventStart", v), "EventStart"),
		DomainAddressConfig: /* @__PURE__ */ __name((v) => parse("DomainAddressConfig", v), "DomainAddressConfig"),
		EventViewErr: /* @__PURE__ */ __name((v) => parse("EventViewErr", v), "EventViewErr"),
		EventViewReset: /* @__PURE__ */ __name((v) => parse("EventViewReset", v), "EventViewReset"),
		EventViewMsgs: /* @__PURE__ */ __name((v) => parse("EventViewMsgs", v), "EventViewMsgs"),
		EventViewChanges: /* @__PURE__ */ __name((v) => parse("EventViewChanges", v), "EventViewChanges"),
		ChangeMsgAdd: /* @__PURE__ */ __name((v) => parse("ChangeMsgAdd", v), "ChangeMsgAdd"),
		Flags: /* @__PURE__ */ __name((v) => parse("Flags", v), "Flags"),
		ChangeMsgRemove: /* @__PURE__ */ __name((v) => parse("ChangeMsgRemove", v), "ChangeMsgRemove"),
		ChangeMsgFlags: /* @__PURE__ */ __name((v) => parse("ChangeMsgFlags", v), "ChangeMsgFlags"),
		ChangeMsgThread: /* @__PURE__ */ __name((v) => parse("ChangeMsgThread", v), "ChangeMsgThread"),
		ChangeMailboxRemove: /* @__PURE__ */ __name((v) => parse("ChangeMailboxRemove", v), "ChangeMailboxRemove"),
		ChangeMailboxAdd: /* @__PURE__ */ __name((v) => parse("ChangeMailboxAdd", v), "ChangeMailboxAdd"),
		ChangeMailboxRename: /* @__PURE__ */ __name((v) => parse("ChangeMailboxRename", v), "ChangeMailboxRename"),
		ChangeMailboxCounts: /* @__PURE__ */ __name((v) => parse("ChangeMailboxCounts", v), "ChangeMailboxCounts"),
		ChangeMailboxSpecialUse: /* @__PURE__ */ __name((v) => parse("ChangeMailboxSpecialUse", v), "ChangeMailboxSpecialUse"),
		SpecialUse: /* @__PURE__ */ __name((v) => parse("SpecialUse", v), "SpecialUse"),
		ChangeMailboxKeywords: /* @__PURE__ */ __name((v) => parse("ChangeMailboxKeywords", v), "ChangeMailboxKeywords"),
		UID: /* @__PURE__ */ __name((v) => parse("UID", v), "UID"),
		ModSeq: /* @__PURE__ */ __name((v) => parse("ModSeq", v), "ModSeq"),
		Validation: /* @__PURE__ */ __name((v) => parse("Validation", v), "Validation"),
		CSRFToken: /* @__PURE__ */ __name((v) => parse("CSRFToken", v), "CSRFToken"),
		ThreadMode: /* @__PURE__ */ __name((v) => parse("ThreadMode", v), "ThreadMode"),
		AttachmentType: /* @__PURE__ */ __name((v) => parse("AttachmentType", v), "AttachmentType"),
		Localpart: /* @__PURE__ */ __name((v) => parse("Localpart", v), "Localpart"),
		ViewMode: /* @__PURE__ */ __name((v) => parse("ViewMode", v), "ViewMode"),
		SecurityResult: /* @__PURE__ */ __name((v) => parse("SecurityResult", v), "SecurityResult"),
		Quoting: /* @__PURE__ */ __name((v) => parse("Quoting", v), "Quoting")
	};
	var defaultOptions = { slicesNullable: true, mapsNullable: true, nullableOptional: true };
	var defaultBaseURL = (function() {
		let p = location.pathname;
		if (p && p[p.length - 1] !== "/") {
			let l = location.pathname.split("/");
			l = l.slice(0, l.length - 1);
			p = "/" + l.join("/") + "/";
		}
		return location.protocol + "//" + location.host + p + "api/";
	})();
	var verifyArg = /* @__PURE__ */ __name((path, v, typewords, toJS, allowUnknownKeys, types2, opts) => {
		return new verifier(types2, toJS, allowUnknownKeys, opts).verify(path, v, typewords);
	}, "verifyArg");
	var parse = /* @__PURE__ */ __name((name, v) => verifyArg(name, v, [name], true, false, types, defaultOptions), "parse");
	var verifier = class {
		static {
			__name(this, "verifier");
		}
		types;
		toJS;
		allowUnknownKeys;
		opts;
		constructor(types2, toJS, allowUnknownKeys, opts) {
			this.types = types2;
			this.toJS = toJS;
			this.allowUnknownKeys = allowUnknownKeys;
			this.opts = opts;
		}
		verify(path, v, typewords) {
			typewords = typewords.slice(0);
			const ww = typewords.shift();
			const error = /* @__PURE__ */ __name((msg) => {
				if (path != "") {
					msg = path + ": " + msg;
				}
				throw new Error(msg);
			}, "error");
			if (typeof ww !== "string") {
				error("bad typewords");
				return;
			}
			const w = ww;
			const ensure = /* @__PURE__ */ __name((ok, expect) => {
				if (!ok) {
					error("got " + JSON.stringify(v) + ", expected " + expect);
				}
				return v;
			}, "ensure");
			switch (w) {
				case "nullable":
					if (v === null || v === void 0 && this.opts.nullableOptional) {
						return v;
					}
					return this.verify(path, v, typewords);
				case "[]":
					if (v === null && this.opts.slicesNullable || v === void 0 && this.opts.slicesNullable && this.opts.nullableOptional) {
						return v;
					}
					ensure(Array.isArray(v), "array");
					return v.map((e, i) => this.verify(path + "[" + i + "]", e, typewords));
				case "{}":
					if (v === null && this.opts.mapsNullable || v === void 0 && this.opts.mapsNullable && this.opts.nullableOptional) {
						return v;
					}
					ensure(v !== null || typeof v === "object", "object");
					const r = {};
					for (const k in v) {
						r[k] = this.verify(path + "." + k, v[k], typewords);
					}
					return r;
			}
			ensure(typewords.length == 0, "empty typewords");
			const t = typeof v;
			switch (w) {
				case "any":
					return v;
				case "bool":
					ensure(t === "boolean", "bool");
					return v;
				case "int8":
				case "uint8":
				case "int16":
				case "uint16":
				case "int32":
				case "uint32":
				case "int64":
				case "uint64":
					ensure(t === "number" && Number.isInteger(v), "integer");
					return v;
				case "float32":
				case "float64":
					ensure(t === "number", "float");
					return v;
				case "int64s":
				case "uint64s":
					ensure(t === "number" && Number.isInteger(v) || t === "string", "integer fitting in float without precision loss, or string");
					return "" + v;
				case "string":
					ensure(t === "string", "string");
					return v;
				case "timestamp":
					if (this.toJS) {
						ensure(t === "string", "string, with timestamp");
						const d = new Date(v);
						if (d instanceof Date && !isNaN(d.getTime())) {
							return d;
						}
						error("invalid date " + v);
					} else {
						ensure(t === "object" && v !== null, "non-null object");
						ensure(v.__proto__ === Date.prototype, "Date");
						return v.toISOString();
					}
			}
			const nt = this.types[w];
			if (!nt) {
				error("unknown type " + w);
			}
			if (v === null) {
				error("bad value " + v + " for named type " + w);
			}
			if (structTypes[nt.Name]) {
				const t2 = nt;
				if (typeof v !== "object") {
					error("bad value " + v + " for struct " + w);
				}
				const r = {};
				for (const f of t2.Fields) {
					r[f.Name] = this.verify(path + "." + f.Name, v[f.Name], f.Typewords);
				}
				if (!this.allowUnknownKeys) {
					const known = {};
					for (const f of t2.Fields) {
						known[f.Name] = true;
					}
					Object.keys(v).forEach((k) => {
						if (!known[k]) {
							error("unknown key " + k + " for struct " + w);
						}
					});
				}
				return r;
			} else if (stringsTypes[nt.Name]) {
				const t2 = nt;
				if (typeof v !== "string") {
					error("mistyped value " + v + " for named strings " + t2.Name);
				}
				if (!t2.Values || t2.Values.length === 0) {
					return v;
				}
				for (const sv of t2.Values) {
					if (sv.Value === v) {
						return v;
					}
				}
				error("unknown value " + v + " for named strings " + t2.Name);
			} else if (intsTypes[nt.Name]) {
				const t2 = nt;
				if (typeof v !== "number" || !Number.isInteger(v)) {
					error("mistyped value " + v + " for named ints " + t2.Name);
				}
				if (!t2.Values || t2.Values.length === 0) {
					return v;
				}
				for (const sv of t2.Values) {
					if (sv.Value === v) {
						return v;
					}
				}
				error("unknown value " + v + " for named ints " + t2.Name);
			} else {
				throw new Error("unexpected named type " + nt);
			}
		}
	};

	// .js/webmail/lib.js
	installUI(false);
	var cssStyleDark = dom.style(attr.type("text/css"));
	document.head.prepend(cssStyleDark);
	var styleSheetDark = cssStyleDark.sheet;
	styleSheetDark.insertRule("@media (prefers-color-scheme: dark) {}");
	var darkModeRule = styleSheetDark.cssRules[0];
	var setDarkMode = /* @__PURE__ */ __name((dark) => {
		let theme = "light";
		let media = "not all";
		if (dark) {
			theme = "dark";
			media = "all";
		}
		darkModeRule.media.mediaText = media;
		document.documentElement.dataset.theme = theme;
		document.documentElement.style.colorScheme = theme;
	}, "setDarkMode");
	window.addEventListener("mox-theme-change", () => setDarkMode(document.documentElement.dataset.theme === "dark"));
	setDarkMode(document.documentElement.dataset.theme === "dark");
	var cssStyle = dom.style(attr.type("text/css"));
	document.head.prepend(cssStyle);
	var styleSheet = cssStyle.sheet;
	var cssRules = {};
	var ensureCSS = /* @__PURE__ */ __name((selector, styles2, important) => {
		const checkConsistency = location.hostname === "localhost";
		if (cssRules[selector]) {
			if (checkConsistency) {
				const exp = JSON.stringify(styles2);
				if (cssRules[selector] !== exp) {
					throw new Error("duplicate css rule for selector " + selector + ", had " + cssRules[selector] + ", next " + exp);
				}
			}
			return;
		}
		cssRules[selector] = checkConsistency ? JSON.stringify(styles2) : "x";
		const index = styleSheet.cssRules.length;
		styleSheet.insertRule(selector + " {}", index);
		const st = styleSheet.cssRules[index].style;
		let darkst;
		for (let [k, v] of Object.entries(styles2)) {
			if (!k.startsWith("--")) {
				k = k.replace(/[A-Z]/g, (s) => "-" + s.toLowerCase());
			}
			if (Array.isArray(v)) {
				if (v.length !== 2) {
					throw new Error("2 elements required for light/dark mode style, got " + v.length);
				}
				if (!darkst) {
					const darkIndex = darkModeRule.cssRules.length;
					darkModeRule.insertRule(selector + " {}", darkIndex);
					darkst = darkModeRule.cssRules[darkIndex].style;
				}
				st.setProperty(k, "" + v[0], important ? "important" : "");
				darkst.setProperty(k, "" + v[1], important ? "important" : "");
			} else {
				st.setProperty(k, "" + v, important ? "important" : "");
			}
		}
	}, "ensureCSS");
	var css = /* @__PURE__ */ __name((className, styles2, important) => {
		ensureCSS("." + className, styles2, important);
		return dom._class(className);
	}, "css");
	ensureCSS(":root", {
		"--color": ["black", "#ddd"],
		"--colorMild": ["#555", "#bbb"],
		"--colorMilder": ["#666", "#aaa"],
		"--backgroundColor": ["white", "#222"],
		"--backgroundColorMild": ["#f8f8f8", "#080808"],
		"--backgroundColorMilder": ["#999", "#777"],
		"--borderColor": ["#ccc", "#333"],
		"--mailboxesTopBackgroundColor": ["#fdfdf1", "#1a1200"],
		"--msglistBackgroundColor": ["#f5ffff", "#04130d"],
		"--boxShadow": ["0 0 20px rgba(0, 0, 0, 0.1)", "0px 0px 20px #000"],
		"--buttonBackground": ["#eee", "#222"],
		"--buttonBorderColor": ["#888", "#666"],
		"--buttonHoverBackground": ["#ddd", "#333"],
		"--overlayOpaqueBackgroundColor": ["#eee", "#011"],
		"--overlayBackgroundColor": ["rgba(0, 0, 0, 0.2)", "rgba(0, 0, 0, 0.5)"],
		"--popupColor": ["black", "white"],
		"--popupBackgroundColor": ["white", "#313233"],
		"--popupBorderColor": ["#ccc", "#555"],
		"--highlightBackground": ["gold", "#a70167"],
		"--highlightBorderColor": ["#8c7600", "#fd1fa7"],
		"--highlightBackgroundHover": ["#ffbd21", "#710447"],
		"--mailboxActiveBackground": ["linear-gradient(135deg, #ffc7ab 0%, #ffdeab 100%)", "linear-gradient(135deg, #b63d00 0%, #8c5a0d 100%)"],
		"--mailboxHoverBackgroundColor": ["#eee", "#421f15"],
		"--msgItemActiveBackground": ["linear-gradient(135deg, #8bc8ff 0%, #8ee5ff 100%)", "linear-gradient(135deg, #045cac 0%, #027ba0 100%)"],
		"--msgItemHoverBackgroundColor": ["#eee", "#073348"],
		"--msgItemFocusBorderColor": ["#2685ff", "#2685ff"],
		"--buttonTristateOnBackground": ["#c4ffa9", "#277e00"],
		"--buttonTristateOffBackground": ["#ffb192", "#bf410f"],
		"--warningBackgroundColor": ["var(--warning)", "var(--warning)"],
		"--successBackground": ["var(--success)", "var(--success)"],
		"--emphasisBackground": ["#666", "#aaa"],
		// For authentication/security results.
		"--underlineGreen": "#50c40f",
		"--underlineRed": "#e15d1c",
		"--underlineBlue": "#09f",
		"--underlineGrey": "#888",
		"--quoted1Color": ["#03828f", "#71f2ff"],
		// red
		"--quoted2Color": ["#c7445c", "#ec4c4c"],
		// green
		"--quoted3Color": ["#417c10", "#73e614"],
		// blue
		"--linkColor": ["#096bc2", "#63b6ff"],
		"--linkVisitedColor": ["#0704c1", "#c763ff"]
	});
	var styles = {
		color: "var(--color)",
		colorMild: "var(--colorMild)",
		colorMilder: "var(--colorMilder)",
		backgroundColor: "var(--backgroundColor)",
		backgroundColorMild: "var(--backgroundColorMild)",
		backgroundColorMilder: "var(--backgroundColorMilder)",
		borderColor: "var(--borderColor)",
		mailboxesTopBackgroundColor: "var(--mailboxesTopBackgroundColor)",
		msglistBackgroundColor: "var(--msglistBackgroundColor)",
		boxShadow: "var(--boxShadow)",
		buttonBackground: "var(--buttonBackground)",
		buttonBorderColor: "var(--buttonBorderColor)",
		buttonHoverBackground: "var(--buttonHoverBackground)",
		overlayOpaqueBackgroundColor: "var(--overlayOpaqueBackgroundColor)",
		overlayBackgroundColor: "var(--overlayBackgroundColor)",
		popupColor: "var(--popupColor)",
		popupBackgroundColor: "var(--popupBackgroundColor)",
		popupBorderColor: "var(--popupBorderColor)",
		highlightBackground: "var(--highlightBackground)",
		highlightBorderColor: "var(--highlightBorderColor)",
		highlightBackgroundHover: "var(--highlightBackgroundHover)",
		mailboxActiveBackground: "var(--mailboxActiveBackground)",
		mailboxHoverBackgroundColor: "var(--mailboxHoverBackgroundColor)",
		msgItemActiveBackground: "var(--msgItemActiveBackground)",
		msgItemHoverBackgroundColor: "var(--msgItemHoverBackgroundColor)",
		msgItemFocusBorderColor: "var(--msgItemFocusBorderColor)",
		buttonTristateOnBackground: "var(--buttonTristateOnBackground)",
		buttonTristateOffBackground: "var(--buttonTristateOffBackground)",
		warningBackgroundColor: "var(--warningBackgroundColor)",
		successBackground: "var(--successBackground)",
		emphasisBackground: "var(--emphasisBackground)",
		// For authentication/security results.
		underlineGreen: "var(--underlineGreen)",
		underlineRed: "var(--underlineRed)",
		underlineBlue: "var(--underlineBlue)",
		underlineGrey: "var(--underlineGrey)",
		quoted1Color: "var(--quoted1Color)",
		quoted2Color: "var(--quoted2Color)",
		quoted3Color: "var(--quoted3Color)",
		linkColor: "var(--linkColor)",
		linkVisitedColor: "var(--linkVisitedColor)"
	};
	var styleClasses = {
		// For quoted text, with multiple levels of indentations.
		quoted: [
			css("quoted1", { color: styles.quoted1Color }),
			css("quoted2", { color: styles.quoted2Color }),
			css("quoted3", { color: styles.quoted3Color })
		],
		textMild: css("textMild", { color: styles.colorMild }),
		// For keywords (also known as flags/labels/tags) on messages.
		keyword: css("keyword", { padding: "0 .15em", borderRadius: ".15em", fontWeight: "normal", fontSize: ".9em", margin: "0 .15em", whiteSpace: "nowrap", background: styles.highlightBackground, color: styles.color, border: "1px solid", borderColor: styles.highlightBorderColor }),
		msgHeaders: css("msgHeaders", { marginBottom: "1ex", width: "100%" })
	};
	ensureCSS(".msgHeaders td", { wordBreak: "break-word" });
	ensureCSS(".keyword.keywordCollapsed", { opacity: 0.75 }), // Generic styling.
	ensureCSS("html", { backgroundColor: "var(--backgroundColor)", color: "var(--color)" });
	ensureCSS("*", { fontSize: "inherit", fontFamily: "'ubuntu', 'lato', sans-serif", margin: 0, padding: 0, boxSizing: "border-box" });
	ensureCSS(".mono, .mono *", { fontFamily: "'ubuntu mono', monospace" });
	ensureCSS("table td, table th", { padding: ".15em .25em" });
	ensureCSS(".pad", { padding: ".5em" });
	ensureCSS("iframe", { border: 0 });
	ensureCSS("img, embed, video, iframe", { backgroundColor: "white", color: "black" });
	ensureCSS("a", { color: styles.linkColor });
	ensureCSS("a:visited", { color: styles.linkVisitedColor });
	ensureCSS(".textmulti > *:nth-child(even)", { backgroundColor: ["#f4f4f4", "#141414"] });
	ensureCSS(".textmulti > *", {
		padding: "2ex .5em",
		margin: "-.5em"
		/* compensate pad */
	});
	ensureCSS(".textmulti > *:first-child", { padding: ".5em" });
	var join = /* @__PURE__ */ __name((l, efn) => {
		const r = [];
		const n = l.length;
		for (let i = 0; i < n; i++) {
			r.push(l[i]);
			if (i < n - 1) {
				r.push(efn());
			}
		}
		return r;
	}, "join");
	var displayName = /* @__PURE__ */ __name((s) => {
		const specials = /[()<>\[\]:;@\\,."]/;
		if (specials.test(s)) {
			return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"';
		}
		return s;
	}, "displayName");
	var formatDomain = /* @__PURE__ */ __name((dom2) => dom2.Unicode || dom2.ASCII, "formatDomain");
	var formatAddress = /* @__PURE__ */ __name((a) => {
		let s = "<" + a.User + "@" + formatDomain(a.Domain) + ">";
		if (a.Name) {
			s = displayName(a.Name) + " " + s;
		}
		return s;
	}, "formatAddress");
	var formatAddressElem = /* @__PURE__ */ __name((a) => {
		if (!a.Domain.Unicode) {
			return formatAddress(a);
		}
		return dom.span(a.Name ? [displayName(a.Name), " "] : "", "<", a.User, "@", dom.span(attr.title(a.Domain.ASCII), formatDomain(a.Domain)), ">");
	}, "formatAddressElem");
	var formatAddressValidated = /* @__PURE__ */ __name((a, m, use) => {
		const domainText = /* @__PURE__ */ __name((domstr, ascii) => {
			if (!use) {
				return domstr;
			}
			const extra = domstr === ascii ? "" : "; domain " + ascii;
			let name = "";
			let color = "";
			let title = "";
			switch (m.MsgFromValidation) {
				case Validation.ValidationStrict:
					name = "Strict";
					color = styles.underlineGreen;
					title = "Message would have matched a strict DMARC policy.";
					break;
				case Validation.ValidationDMARC:
					name = "DMARC";
					color = styles.underlineGreen;
					title = "Message matched DMARC policy of domain.";
					break;
				case Validation.ValidationRelaxed:
					name = "Relaxed";
					color = styles.underlineGreen;
					title = "Domain did not have a DMARC policy, but message would match a relaxed policy if it had existed.";
					break;
				case Validation.ValidationNone:
					if (m.IsForward || m.IsMailingList) {
						name = "Forwardlist";
						color = styles.underlineBlue;
						title = "Message would not pass DMARC policy, but came in through a configured mailing list or forwarding address.";
					} else {
						name = "Bad";
						color = styles.underlineRed;
						title = "Either domain did not have a DMARC policy, or message did not adhere to it.";
					}
					break;
				default:
					name = "Unknown";
					title = "Unknown DMARC verification result.";
					return dom.span(attr.title(title + extra), domstr);
			}
			return dom.span(attr.title(title + extra), css("addressValidation" + name, { borderBottom: "1.5px solid", borderBottomColor: color, textDecoration: "none" }), domstr);
		}, "domainText");
		let l = [];
		if (a.Name) {
			l.push(a.Name + " ");
		}
		l.push("<" + a.User + "@");
		l.push(domainText(formatDomain(a.Domain), a.Domain.ASCII));
		l.push(">");
		return l;
	}, "formatAddressValidated");
	var addressList = /* @__PURE__ */ __name((allAddrs, l) => {
		if (l.length <= 5 || allAddrs) {
			return dom.span(join(l.map((a) => formatAddressElem(a)), () => ", "));
		}
		let elem = dom.span(join(l.slice(0, 4).map((a) => formatAddressElem(a)), () => ", "), " ", dom.clickbutton("More...", attr.title("More addresses:\n" + l.slice(4).map((a) => formatAddress(a)).join(",\n")), /* @__PURE__ */ __name(function click() {
			const nelem = dom.span(join(l.map((a) => formatAddressElem(a)), () => ", "), " ", dom.clickbutton("Less...", /* @__PURE__ */ __name(function click2() {
				elem.replaceWith(addressList(allAddrs, l));
			}, "click")));
			elem.replaceWith(nelem);
			elem = nelem;
		}, "click")));
		return elem;
	}, "addressList");
	var loadMsgheaderView = /* @__PURE__ */ __name((msgheaderelem, mi, moreHeaders, refineKeyword, allAddrs) => {
		const msgenv = mi.Envelope;
		const received = mi.Message.Received;
		const receivedlocal = new Date(received.getTime());
		const msgHeaderFieldStyle = css("msgHeaderField", { textAlign: "right", color: styles.colorMild, whiteSpace: "nowrap" });
		const msgAttrStyle = css("msgAttr", { padding: "0px 0.15em", fontSize: ".9em" });
		dom._kids(
			msgheaderelem,
			// todo: make addresses clickable, start search (keep current mailbox if any)
			dom.tr(dom.td("From:", msgHeaderFieldStyle), dom.td(style({ width: "100%" }), dom.div(css("msgFromReceivedSpread", { display: "flex", justifyContent: "space-between" }), dom.div(join((msgenv.From || []).map((a) => formatAddressValidated(a, mi.Message, !!msgenv.From && msgenv.From.length === 1)), () => ", ")), dom.div(attr.title("Received: " + received.toString() + ";\nDate header in message: " + (msgenv.Date ? msgenv.Date.toString() : "(missing/invalid)")), receivedlocal.toDateString() + " " + receivedlocal.toTimeString().split(" ")[0])))),
			(msgenv.ReplyTo || []).length === 0 ? [] : dom.tr(dom.td("Reply-To:", msgHeaderFieldStyle), dom.td(join((msgenv.ReplyTo || []).map((a) => formatAddressElem(a)), () => ", "))),
			dom.tr(dom.td("To:", msgHeaderFieldStyle), dom.td(addressList(allAddrs, msgenv.To || []))),
			(msgenv.CC || []).length === 0 ? [] : dom.tr(dom.td("Cc:", msgHeaderFieldStyle), dom.td(addressList(allAddrs, msgenv.CC || []))),
			(msgenv.BCC || []).length === 0 ? [] : dom.tr(dom.td("Bcc:", msgHeaderFieldStyle), dom.td(addressList(allAddrs, msgenv.BCC || []))),
			dom.tr(dom._class("subjectHeaderRow"), dom.td("Subject:", msgHeaderFieldStyle), dom.td(dom.div(css("msgSubjectAttrsSpread", { display: "flex", justifyContent: "space-between" }), dom.div(dom._class("subjectHeaderText"), msgenv.Subject || ""), dom.div(mi.Message.IsForward ? dom.span(msgAttrStyle, "Forwarded", attr.title("Message came in from a forwarded address. Some message authentication policies, like DMARC, were not evaluated.")) : [], mi.Message.IsMailingList ? dom.span(msgAttrStyle, "Mailing list", attr.title("Message was received from a mailing list. Some message authentication policies, like DMARC, were not evaluated.")) : [], mi.Message.ReceivedTLSVersion === 1 ? dom.span(msgAttrStyle, css("msgAttrNoTLS", { borderBottom: "1.5px solid", borderBottomColor: styles.underlineRed }), "Without TLS", attr.title("Message received (last hop) without TLS.")) : [], mi.Message.ReceivedTLSVersion > 1 && !mi.Message.ReceivedRequireTLS ? dom.span(msgAttrStyle, css("msgAttrTLS", { borderBottom: "1.5px solid", borderBottomColor: styles.underlineGreen }), "With TLS", attr.title("Message received (last hop) with TLS.")) : [], mi.Message.ReceivedRequireTLS ? dom.span(css("msgAttrRequireTLS", { padding: ".1em .3em", fontSize: ".9em", backgroundColor: styles.successBackground, border: "1px solid", borderColor: styles.borderColor, borderRadius: "3px" }), "With RequireTLS", attr.title("Transported with RequireTLS, ensuring TLS along the entire delivery path from sender to recipient, with TLS certificate verification through MTA-STS and/or DANE.")) : [], mi.IsSigned ? dom.span(msgAttrStyle, css("msgAttrSigned", { backgroundColor: styles.colorMild, color: styles.backgroundColorMild, borderRadius: ".15em" }), "Message has a signature") : [], mi.IsEncrypted ? dom.span(msgAttrStyle, css("msgAttrEncrypted", { backgroundColor: styles.colorMild, color: styles.backgroundColorMild, borderRadius: ".15em" }), "Message is encrypted") : [], refineKeyword ? (mi.Message.Keywords || []).map((kw) => dom.clickbutton(styleClasses.keyword, dom._class("keywordButton"), kw, /* @__PURE__ */ __name(async function click() {
				await refineKeyword(kw);
			}, "click"))) : [])))),
			(mi.MoreHeaders || []).map((t) => dom.tr(dom.td(t[0] + ":", msgHeaderFieldStyle), dom.td(t[1]))),
			// Ensure width of all possible additional headers is taken into account, to
			// prevent different layout between messages when not all headers are present.
			dom.tr(dom.td(moreHeaders.map((s) => dom.div(s + ":", msgHeaderFieldStyle, style({ visibility: "hidden", height: 0 })))), dom.td())
		);
	}, "loadMsgheaderView");

	// .js/webmail/msg.js
	var init = /* @__PURE__ */ __name(() => {
		const mi = parser.MessageItem(messageItem);
		document.title = '"' + mi.Envelope.Subject + '"- from ' + ((mi.Envelope.From || []).map((a) => formatAddress(a)).join(", ") || "-") + " (id " + mi.Message.ID + ")";
		let msgattachmentview = dom.div();
		if (mi.Attachments && mi.Attachments.length > 0) {
			dom._kids(msgattachmentview, dom.div(css("msgAttachments", { borderTop: "1px solid", borderTopColor: styles.borderColor }), dom.div(dom._class("pad"), "Attachments: ", join(mi.Attachments.map((a) => a.Filename || "(unnamed)"), () => ", "))));
		}
		const msgheaderview = dom.tbody();
		loadMsgheaderView(msgheaderview, mi, [], null, true);
		const l = window.location.pathname.split("/");
		const w = l[l.length - 1];
		let iframepath;
		if (w === "msgtext") {
			iframepath = "text";
		} else if (w === "msghtml") {
			iframepath = "html";
		} else if (w === "msghtmlexternal") {
			iframepath = "htmlexternal";
		} else {
			window.alert("Unknown message type " + w);
			return;
		}
		iframepath += "?sameorigin=true";
		let iframe;
		const page = document.getElementById("page");
		const root = dom.div(dom.div(css("msgMeta", { backgroundColor: styles.backgroundColorMild, borderBottom: "1px solid", borderBottomColor: styles.borderColor }), dom.table(styleClasses.msgHeaders, msgheaderview), msgattachmentview), iframe = dom.iframe(attr.title("Message body."), attr.src(iframepath), css("msgIframe", { width: "100%", height: "100%" }), /* @__PURE__ */ __name(function load() {
			iframe.style.height = iframe.contentDocument.documentElement.scrollHeight + "px";
			if (window.location.hash === "#print") {
				window.print();
			}
		}, "load")));
		if (typeof moxBeforeDisplay !== "undefined") {
			moxBeforeDisplay(root);
		}
		dom._kids(page, root);
	}, "init");
	try {
		init();
	} catch (err) {
		window.alert("Error: " + (err.message || "(no message)"));
	}
})();
