#!/usr/bin/env node
// Crea una entrada de bitácora y mantiene los índices (mes y raíz de la bitácora).
// Uso: node tools/bitacora-new.mjs --by <actor> --area a,b --title "…" --desc "…" <slug>
//   actor: human:<alias> | claude-code/<modelo> | antigravity/<modelo>
//   áreas: contenido, diseno, frontend, seo, a11y, ci, ia, proceso
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { journalDir } from './lib-brain.mjs';

const AREAS = ['contenido', 'diseno', 'frontend', 'seo', 'a11y', 'ci', 'ia', 'proceso'];
const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i > -1 ? args[i + 1] : undefined;
};
const slug = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--')).pop();
const by = opt('by'),
  title = opt('title'),
  desc = opt('desc');
const areas = (opt('area') ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const die = (m) => {
  console.error(
    `error: ${m}\nUso: node tools/bitacora-new.mjs --by <actor> --area a,b --title "…" --desc "…" <slug>`
  );
  process.exit(2);
};
if (!by || !/^(human:[\w-]+|claude-code\/[\w.-]+|antigravity\/[\w.-]+)$/.test(by))
  die('--by inválido (human:<alias>, claude-code/<modelo> o antigravity/<modelo>)');
if (!title || !desc) die('faltan --title y --desc');
if (desc.length > 200) die('--desc supera 200 caracteres');
if (!areas.length || areas.some((a) => !AREAS.includes(a)))
  die(`--area obligatorio, valores: ${AREAS.join(', ')}`);
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) die('slug en kebab-case');

const now = new Date();
const iso = now.toISOString().replace(/\.\d+Z$/, 'Z');
const day = iso.slice(0, 10),
  month = iso.slice(0, 7);
const dir = join(journalDir, month);
const file = `${day}-${slug}.md`;
const path = join(dir, file);
if (existsSync(path)) die(`ya existe ${path}`);
mkdirSync(dir, { recursive: true });

writeFileSync(
  path,
  `---
type: Journal
title: ${title}
description: ${desc}
tags: [${areas.join(', ')}]
generated: { by: ${by}, at: ${iso} }
---

# Hecho

- 

# Decisiones

- Ninguna.

# Siguiente

- 

# Bloqueos y preguntas

- Ninguno.
`
);

const entryLine = `* [${title}](${file}) - ${desc}`;
const addLine = (indexPath, header, line, after) => {
  let t = existsSync(indexPath) ? readFileSync(indexPath, 'utf8') : header;
  const lines = t.split('\n');
  const first = lines.findIndex((l) => l.startsWith('* ['));
  if (first === -1) lines.splice(lines.length - (lines[lines.length - 1] === '' ? 1 : 0), 0, line);
  else lines.splice(first, 0, line);
  writeFileSync(indexPath, lines.join('\n').replace(/\n*$/, '\n'));
};
addLine(join(dir, 'index.md'), `# Bitácora ${month}\n\n`, entryLine);
const rootIdx = join(journalDir, 'index.md');
const rootText = existsSync(rootIdx)
  ? readFileSync(rootIdx, 'utf8')
  : '# Bitácora\n\nUna entrada por sesión de trabajo, agrupadas por mes. Para el estado actual: `node tools/brain-status.mjs`.\n\n';
if (!rootText.includes(`(${month}/)`))
  addLine(rootIdx, rootText, `* [${month}](${month}/) - Entradas de ${month}`);
console.log(path);
