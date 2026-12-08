#!/usr/bin/env node
// Validador del cerebro: conformidad OKF v0.2 + reglas propias del portfolio
// (brain/process/conventions.md). Sin dependencias. Uso: node tools/okf-lint.mjs [dir]
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(process.argv[2] ?? join(here, '..', 'brain'));
const TYPES = [
  'Vision',
  'Audit',
  'Plan',
  'Question',
  'Research',
  'ADR',
  'Process',
  'Template',
  'Journal',
];
const STATUS = ['draft', 'stable', 'deprecated'];
const REQUIRED = ['type', 'title', 'description', 'status', 'generated'];
const MAX_LINES = 150;
const RESERVED = ['index.md', 'log.md'];

const errors = [];
const warns = [];
const rel = (p) => relative(root, p) || '.';
const err = (p, m) => errors.push(`${rel(p)}: ${m}`);
const warn = (p, m) => warns.push(`${rel(p)}: ${m}`);

function frontmatter(text) {
  if (!text.startsWith('---\n')) return null;
  const end = text.indexOf('\n---', 4);
  if (end === -1) return null;
  const keys = {};
  for (const line of text.slice(4, end).split('\n')) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/); // solo claves de primer nivel
    if (m) keys[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return keys;
}

function links(text) {
  const body = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  return [...body.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
}

function checkLinks(file, text) {
  for (const href of links(text)) {
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    const path = href.split('#')[0];
    const target = path.startsWith('/') ? join(root, path) : join(dirname(file), path);
    if (!existsSync(target)) err(file, `enlace roto: ${href}`);
  }
}

function checkConcept(file, text) {
  const fm = frontmatter(text);
  if (!fm) return err(file, 'falta frontmatter YAML (OKF §11)');
  // Las entradas de bitácora son registro, no propuesta: no llevan status.
  const required = fm.type === 'Journal' ? REQUIRED.filter((k) => k !== 'status') : REQUIRED;
  for (const k of required) if (!(k in fm)) err(file, `falta el campo \`${k}\``);
  if (fm.type && !TYPES.includes(fm.type)) err(file, `type desconocido: ${fm.type}`);
  if (fm.type === 'Journal' && fm.status) err(file, 'las entradas de bitácora no llevan status');
  if (fm.status && !STATUS.includes(fm.status)) err(file, `status inválido: ${fm.status}`);
  if (fm.description && fm.description.length > 200) warn(file, 'description > 200 caracteres');
  const lines = text.split('\n').length;
  if (lines > MAX_LINES) warn(file, `${lines} líneas (máx. ${MAX_LINES}): divídelo`);
}

function checkIndex(file, text, entries) {
  if (text.startsWith('---') && dirname(file) !== root)
    err(file, 'index.md sin frontmatter salvo en la raíz');
  const listed = new Set(links(text).map((h) => h.replace(/^\.\//, '')));
  for (const e of entries) if (!listed.has(e)) err(file, `no lista \`${e}\``);
}

function checkLog(file, text) {
  for (const h of text.match(/^## .*$/gm) ?? []) {
    if (!/^## \d{4}-\d{2}-\d{2}$/.test(h)) err(file, `encabezado de fecha inválido: "${h}"`);
  }
}

// Referencias Q<n>: deben existir en product/open-questions.md; citar una ya resuelta es aviso.
const QFILE = join(root, 'product', 'open-questions.md');
const qDefs = new Map();
if (existsSync(QFILE)) {
  for (const m of readFileSync(QFILE, 'utf8').matchAll(/^- (Q\d+)\. (.*)$/gm))
    qDefs.set(m[1], /^Resuelta/.test(m[2]));
}

function checkQuestionRefs(file, text) {
  // La bitácora es histórica: puede citar preguntas ya resueltas.
  if (
    !qDefs.size ||
    file === QFILE ||
    file.includes(`${join(root, 'bitacora')}`) ||
    RESERVED.includes(file.split('/').pop())
  )
    return;
  const body = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
  const seen = new Set();
  for (const m of body.matchAll(/\bQ(\d+)\b/g)) {
    const q = `Q${m[1]}`;
    if (seen.has(q)) continue;
    seen.add(q);
    if (!qDefs.has(q)) err(file, `referencia a ${q}, que no existe en preguntas abiertas`);
    else if (qDefs.get(q)) warn(file, `cita ${q}, ya resuelta: actualiza o enlaza la decisión`);
  }
}

function walk(dir) {
  const items = readdirSync(dir, { withFileTypes: true }).filter((d) => !d.name.startsWith('.'));
  const subdirs = items.filter((d) => d.isDirectory()).map((d) => d.name);
  const mds = items.filter((d) => d.isFile() && d.name.endsWith('.md')).map((d) => d.name);
  const concepts = mds.filter((n) => !RESERVED.includes(n));

  for (const name of mds) {
    const file = join(dir, name);
    const text = readFileSync(file, 'utf8');
    if (name === 'index.md') checkIndex(file, text, [...concepts, ...subdirs.map((s) => `${s}/`)]);
    else if (name === 'log.md') checkLog(file, text);
    else checkConcept(file, text);
    checkLinks(file, text);
    checkQuestionRefs(file, text);
  }
  if (!mds.includes('index.md')) err(dir, 'falta index.md');
  for (const s of subdirs) walk(join(dir, s));
}

if (!existsSync(root)) {
  console.error(`No existe ${root}`);
  process.exit(2);
}
walk(root);
for (const w of warns) console.log(`aviso  ${w}`);
for (const e of errors) console.log(`error  ${e}`);
console.log(`${errors.length} errores, ${warns.length} avisos`);
process.exit(errors.length ? 1 : 0);
