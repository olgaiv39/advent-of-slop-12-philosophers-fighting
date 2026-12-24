import { world } from './world';
import { debates } from './debates';
import { ui } from './ui';
import { phaseTwo } from './phase-two';
import type { Tr } from '../prescience/sources';

export const languages = ['en', 'pl', 'ru'] as const;
type Language = typeof languages[number];
type Row = readonly [string, string, string];
const catalog = new Map<string, Row>();
for (const row of [...world, ...debates, ...ui, ...phaseTwo]) {
  if (!catalog.has(row[0])) catalog.set(row[0], row);
}

const preference = 'dune-atlas-language';
export const isLanguage = (value: string | null): value is Language =>
  languages.some(language => language === value);

function initialLanguage(): Language {
  const direct = new URLSearchParams(location.search).get('lang');
  if (isLanguage(direct)) {
    try { localStorage.setItem(preference, direct); } catch { /* Continue without storage. */ }
    return direct;
  }
  try {
    const saved = localStorage.getItem(preference);
    if (isLanguage(saved)) return saved;
  } catch { /* Continue with browser preferences. */ }
  for (const tag of navigator.languages ?? [navigator.language]) {
    const language = tag.split('-')[0]?.toLowerCase() ?? null;
    if (isLanguage(language)) return language;
  }
  return 'en';
}

export let language = initialLanguage();
export const tr = (value: Tr) => value[languages.indexOf(language)] ?? value[0];

export function t(source: string, values?: Record<string, string | number>): string {
  const row = catalog.get(source);
  const translation = row?.[languages.indexOf(language)] ?? source;
  return values ? translation.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match)) : translation;
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.title = t('Dune — The Architecture of Power');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('An atlas of political power and philosophical judgment across Frank Herbert’s Dune and Denis Villeneuve’s films.'));
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
}

export function setLanguage(next: Language) {
  language = next;
  try { localStorage.setItem(preference, next); } catch { /* The choice remains available in memory. */ }
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  history.replaceState(history.state, '', url);
  applyLanguage();
  window.dispatchEvent(new Event('atlas-languagechange'));
}

export function shareAddress(): string {
  const url = new URL(location.href);
  url.search = '';
  url.searchParams.set('lang', language);
  return url.href;
}

function translateText(text: string): string {
  const [, before = '', content = '', after = ''] = text.match(/^(\s*(?:[←→↗↓]\s+)?)([\s\S]*?)(?:(\s+[←→↗↓]\s*|\s*))$/) ?? [];
  return before + t(content) + after;
}

// Templates retain the English source copy; IDs, data attributes and URLs stay stable.
export function localize(root: HTMLElement) {
  if (language === 'en') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.nodeValue?.trim()) node.nodeValue = translateText(node.nodeValue);
  }
  for (const element of root.querySelectorAll('[aria-label], [title]')) {
    for (const attr of ['aria-label', 'title']) {
      const value = element.getAttribute(attr);
      if (value) element.setAttribute(attr, t(value));
    }
  }
}

applyLanguage();
