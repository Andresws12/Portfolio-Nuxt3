// Utilidades compartidas por las herramientas del cerebro. Sin dependencias.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const ROOT = resolve(here, '..');
export const BRAIN = join(ROOT, 'brain');

export function frontmatter(text) {
  if (!text.startsWith('---\n')) return null;
  const end = text.indexOf('\n---', 4);
  if (end === -1) return null;
  const fm = {};
  for (const line of text.slice(4, end).split('\n')) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (m) fm[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  if (fm.generated) {
    fm.by = (fm.generated.match(/by:\s*([^,}\s]+)/) ?? [])[1];
    fm.at = (fm.generated.match(/at:\s*([^,}\s]+)/) ?? [])[1];
  }
  fm.tagList = (fm.tags ?? '')
    .replace(/^\[|\]$/g, '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return fm;
}

export function* concepts(dir = BRAIN) {
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    if (d.name.startsWith('.')) continue;
    const p = join(dir, d.name);
    if (d.isDirectory()) yield* concepts(p);
    else if (d.name.endsWith('.md') && !['index.md', 'log.md'].includes(d.name)) {
      const text = readFileSync(p, 'utf8');
      yield { path: p, text, fm: frontmatter(text) };
    }
  }
}

export const journalDir = join(BRAIN, 'bitacora');
export const hasJournal = () => existsSync(journalDir);
