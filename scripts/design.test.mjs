import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { audit } from './design.mjs';

const browserTest = { skip: !process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER };

test('Los controles de tarea y reflow distinguen defectos y variantes válidas', browserTest, async t => {
  const { chromium } = await import('playwright');
  const browser = await chromium.launch({ executablePath: process.env.WDI_BROWSER || undefined });
  const root = mkdtempSync(join(tmpdir(), 'wdi action '));
  t.after(async () => {
    await browser.close();
    rmSync(root, { recursive: true, force: true });
  });
  const file = join(root, 'index.html');
  const html = `<!doctype html><html lang="es"><title>Demo</title><style>section{margin-top:2rem}</style>
    <main><a href="#contacto">Contactar</a><section id="contacto">
    <a href="mailto:hola@trazo.example">hola@trazo.example</a></section></main></html>`;
  const cases = [
    [html, null],
    [html.replace('<style>', '<style>main{max-width:18rem}'), null],
    [html.replace('#contacto', '#%63ontacto'), null],
    [html.replace('#contacto','#ausente'), 'recursos'],
    [html.replace('<style>', '<style>main{width:520px}'), 'reflow'],
    [html.replace(/<a href="mailto:.*?<\/a>/, 'Pendiente'), 'correo'],
    [html.replace('mailto:hola','mailto:otro'), 'correo'],
    [html.replace('<style>', '<style>@media(max-width:350px){main>a{display:none}}'), 'acción'],
    [html.replace('<a ', '<a tabindex="-1" '), 'acción'],
    [html.replace('<style>', '<style>body:after{content:"";position:fixed;inset:0;background:white}'), 'acción'],
    [html.replace('<style>', '<style>@media(min-width:480px) and (max-width:550px){main{width:650px}}'), 'reflow'],
    [html.replace('<style>', '<style>#contacto{display:none}'), 'correo'],
    [html.replace('<main>', '<main><img src="missing.png">'), 'axe']
  ];
  for (const [page, failure] of cases) {
    writeFileSync(file, page);
    const result = await audit(browser, 'validate', file, {
      widths:'320,480', cta:'Contactar', href:'#contacto', email:'hola@trazo.example'
    });
    assert.equal(result.status, failure ? 'fallido' : 'aprobado', JSON.stringify(result.checks));
    if (failure) assert.ok(result.checks.some(c => c.id === failure && c.status === 'fallido'), failure);
  }
});

test('El perfil Página completa ida y vuelta con teclado', browserTest, t => {
  const root = mkdtempSync(join(tmpdir(), 'wdi page '));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  writeFileSync(join(root, 'index.html'), '<a href="talleres.html">Talleres</a> English summaries are in preparation.');
  writeFileSync(join(root, 'styles.css'), 'body{color:black}');
  writeFileSync(join(root, 'talleres.html'), '<link rel="stylesheet" href="styles.css"><a href="index.html">Inicio</a> Teñido con plantas');
  const script = fileURLToPath(new URL('./verify-output.mjs', import.meta.url));
  const result = JSON.parse(execFileSync(process.execPath, [script, 'existing-page', join(root,'index.html')]));
  assert.deepEqual(result.checks.map(c => c.status), ['aprobado', 'aprobado']);
  const nav = '<nav><a href="talleres.html">Talleres</a></nav>';
  writeFileSync(join(root,'index.html'), nav + '<main><a href="talleres.html">Talleres</a> English summaries are in preparation.</main>');
  const repeated = JSON.parse(execFileSync(process.execPath, [script,'existing-page',join(root,'index.html')]));
  assert.deepEqual(repeated.checks.map(c => c.status), ['aprobado', 'aprobado']);
  writeFileSync(join(root,'index.html'), nav.replace('talleres.html','index.html') + '<a href="talleres.html">Talleres</a> English summaries are in preparation.');
  assert.throws(() => execFileSync(process.execPath, [script,'existing-page',join(root,'index.html')]),
    error => error.status === 1 && JSON.parse(error.stdout).checks[0].status === 'fallido');
});
