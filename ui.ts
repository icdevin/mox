/// <reference path="webui/css.d.ts" />
import {dom, attr, style, ElemArg} from './lib'
import './webui/theme.js'
import themeCSS from './webui/theme.css'
import settingsCSS from './webui/settings.css'
import componentCSS from './webui/component.css'




export const brandName = document.querySelector<HTMLMetaElement>('meta[name="mox-ui-brand"]')?.content || 'mox'

// Installing shared foundations before page-specific and administrator overrides.
export const installUI = (settings: boolean) => {
	const sheet = document.createElement('style')
	sheet.textContent = themeCSS + componentCSS
	if (settings) {
		sheet.textContent += settingsCSS
	}
	document.head.prepend(sheet)
}

export const callout = (color: string, ...kids: ElemArg[]) => dom.div(dom._class('uiCallout'), style({backgroundColor: color}), kids)

export const section = (title: string, ...kids: ElemArg[]) => dom.div(dom._class('uiSection'), dom.h2(title), kids)

declare global {
	interface Window { moxTheme: {mount: (select: HTMLSelectElement) => void} }
}

export const themeControl = (select: HTMLSelectElement) => window.moxTheme.mount(select)

export const themeControls = () => {
	const select = dom.select()
	const root = dom.div(dom._class('themeControls'), dom.label(dom._class('themeSetting'), 'Appearance', select))
	themeControl(select)
	return root
}

// Keeping dismissal, keyboard focus and visual treatment consistent across applications.
export const dialog = (onClose: () => void, ...kids: ElemArg[]) => {
	const original = document.activeElement
	let root: HTMLElement
	const close = () => {
		if (!root.isConnected) { return }
		root.remove()
		onClose()
		if (original instanceof HTMLElement && original.isConnected) { original.focus() }
	}
	let content: HTMLElement
	root = dom.div(dom._class('uiOverlay'),
		function click() { close() },
		function keydown(e: KeyboardEvent) {
			if (e.key === 'Escape') { e.stopPropagation(); close(); return }
			if (e.key !== 'Tab') { return }
			const focusable = Array.from(content.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href], [tabindex]')).filter(e => e.tabIndex >= 0 && !e.matches(':disabled') && e.getClientRects().length > 0)
			if (!focusable.length) { e.preventDefault(); content.focus(); return }
			const first = focusable[0], last = focusable[focusable.length-1]
			if (e.shiftKey && (document.activeElement === first || document.activeElement === content)) { e.preventDefault(); last.focus() }
			else if (!e.shiftKey && (document.activeElement === last || document.activeElement === content)) { e.preventDefault(); first.focus() }
		},
		content=dom.div(dom._class('uiDialog'), attr.tabindex('-1'), dom._attrs({role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Dialog'}),
			function click(e: MouseEvent) { e.stopPropagation() }, kids))
	const title = content.querySelector('h1, h2')
	if (title) { content.setAttribute('aria-label', title.textContent || 'Dialog') }
	document.body.append(root)
	content.focus()
	return close
}

export const detailLine = (label: string, ...value: ElemArg[]) => dom.div(dom._class('queueInfo'), dom.span(dom._class('queueInfoLabel'), label), value)

export const sessionNotice = (reason: string) => {
	let message = reason
	if (reason.startsWith('unknown session')) {
		message = 'Your session has ended. Enter your password to continue.'
	}
	const notice = dom.div(dom._class('loginNotice'), dom._attrs({role: 'status'}),
		dom.div(dom._class('loginNoticeTitle'), 'Please sign in again'), dom.div(message))
	notice.hidden = !reason
	return notice
}

export const loginHeader = (label: string) => dom.div(dom._class('uiLoginHeader'),
	dom.h1(brandName), dom.p(label))
