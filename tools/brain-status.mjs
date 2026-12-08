#!/usr/bin/env node
// Resumen de estado del proyecto para retomar el trabajo (humanos y agentes).
// Se genera al vuelo desde bitácora, preguntas abiertas y git: nunca se desfasa.
// Uso: node tools/brain-status.mjs [--entries N]
import { readFileSync, existsSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, BRAIN, concepts, frontmatter } from './lib-brain.mjs';

const nArg = process.argv.indexOf('--entries');
const N = nArg > -1 ? Number(process.argv[nArg + 1]) || 5 : 5;
const run = (cmd, args) => {
  try {
    return execFileSync(cmd, args, {
      cwd: ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch (e) {
    return (e.stdout ?? '').toString().trim();
  }
};
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

const all = [...concepts()];
const journal = all
  .filter((c) => c.fm?.type === 'Journal')
  .sort((a, b) => (b.fm.at ?? '').localeCompare(a.fm.at ?? ''));
const real = all.filter((c) => c.fm && c.fm.type !== 'Journal' && c.fm.type !== 'Template');
const byStatus = {};
const draftsByType = {};
for (const c of real) {
  byStatus[c.fm.status] = (byStatus[c.fm.status] ?? 0) + 1;
  if (c.fm.status === 'draft') draftsByType[c.fm.type] = (draftsByType[c.fm.type] ?? 0) + 1;
}

console.log(`# Estado de Portfolio-Nuxt3 (generado ${new Date().toISOString().slice(0, 16)}Z)`);

// Git
const branch = run('git', ['rev-parse', '--abbrev-ref', 'HEAD']);
const porcelain = run('git', ['status', '--porcelain'])
  .split('\n')
  .filter(Boolean)
  .filter((l) => {
    if (!l.startsWith('??')) return true;
    try {
      const s = lstatSync(join(ROOT, l.slice(3).replace(/\/$/, '')));
      return s.isFile() || s.isDirectory();
    } catch {
      return false;
    }
  });
console.log(`\n## Git\nRama ${branch} · ${porcelain.length} cambios sin commitear`);
for (const l of run('git', ['log', '-3', '--format=%h %s']).split('\n').filter(Boolean))
  console.log(`- ${cut(l, 100)}`);

// Cerebro
const lint =
  run('node', [join(ROOT, 'tools', 'okf-lint.mjs')])
    .split('\n')
    .filter((l) => /errores|avisos/.test(l))
    .pop() ?? 'sin datos';
console.log(
  `\n## Cerebro\n${real.length} conceptos · ${Object.entries(byStatus)
    .map(([k, v]) => `${k} ${v}`)
    .join(' · ')} · validador: ${lint}`
);
console.log(
  `Borradores por validar: ${
    Object.entries(draftsByType)
      .map(([k, v]) => `${k} ${v}`)
      .join(', ') || 'ninguno'
  }`
);

// Preguntas abiertas
const qf = join(BRAIN, 'product', 'open-questions.md');
if (existsSync(qf)) {
  const open = [...readFileSync(qf, 'utf8').matchAll(/^- (Q\d+)\. (.*)$/gm)].filter(
    (m) => !/^Resuelta/.test(m[2])
  );
  console.log(`\n## Preguntas abiertas (${open.length}) — product/open-questions.md`);
  for (const m of open) console.log(`- ${m[1]} ${cut(m[2], 90)}`);
}

// Bitácora
console.log(
  `\n## Bitácora (últimas ${Math.min(N, journal.length)} de ${journal.length}) — brain/bitacora/`
);
if (!journal.length) console.log('Sin entradas todavía.');
for (const j of journal.slice(0, N)) {
  console.log(
    `- ${(j.fm.at ?? '').slice(0, 10)} · ${j.fm.by} · ${cut(j.fm.title, 80)} [${j.fm.tagList.join(',')}]`
  );
}
if (journal[0]) {
  const section = (name) => {
    const m = journal[0].text.match(
      new RegExp(`^# ${name}\\n([\\s\\S]*?)(?=^# |$(?![\\s\\S]))`, 'm')
    );
    return m
      ? m[1]
          .trim()
          .split('\n')
          .filter((l) => l.trim() && !/^-\s*$/.test(l.trim()))
          .slice(0, 6)
      : [];
  };
  for (const [name, label] of [
    ['Siguiente', 'Siguiente (última entrada)'],
    ['Bloqueos y preguntas', 'Bloqueos (última entrada)'],
  ]) {
    const lines = section(name);
    if (lines.length) console.log(`\n## ${label}\n${lines.map((l) => cut(l, 140)).join('\n')}`);
  }
}
console.log(
  '\n## Cómo seguir\nLee brain/index.md y el índice de la carpeta que toque; ADR stable vinculantes. Al cerrar: node tools/bitacora-new.mjs (ver process/conventions.md).'
);
