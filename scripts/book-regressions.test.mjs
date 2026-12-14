import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { bindCopyFeedback } from '../.agents/skills/web-design-intelligence/assets/copy-feedback.mjs';
import { measureContrast, sharedColors } from './visual.mjs';

const require = createRequire(import.meta.url);
const options = {skip:!process.env.WDI_BROWSER && !process.env.WDI_TEST_BROWSER};
async function openCase(t, path) {
  const { chromium } = require(process.env.WDI_PLAYWRIGHT || 'playwright');
  const browser = await chromium.launch({ executablePath:process.env.WDI_BROWSER || undefined });
  t.after(() => browser.close());
  const page = await browser.newPage({offline:true,reducedMotion:'reduce',serviceWorkers:'block'});
  page.setDefaultTimeout(3000);
  const file = new URL('../evaluations/results/mimo-auto-r1/' + path + '/output/index.html', import.meta.url);
  await page.goto(file.href);
  return page;
}

test('Trazo recupera etiqueta, foco y anuncio tras repetición, error y respuestas tardías', options, async t => {
  const page = await openCase(t,'service-landing/with-skill');
  await page.clock.install();
  await page.evaluate(() => {
    window.requests = [];
    Object.defineProperty(navigator,'clipboard',{value:{
      writeText: text => new Promise((resolve,reject) => window.requests.push({text,resolve,reject}))
    }});
  });
  const button = page.locator('#copy-email');
  const message = page.locator('#copy-status');
  const label = await button.textContent();
  async function activate() {
    await button.focus();
    await page.keyboard.press('Enter');
  }
  const finish = (index,method='resolve') => page.evaluate(([i,key]) => window.requests[i][key](),[index,method]);
  // Reproduce el defecto antes de sustituir sólo el manejador en memoria.
  await activate();
  await finish(0);
  await activate();
  await finish(1);
  await page.clock.fastForward(4500);
  assert.notEqual(await button.textContent(),label);
  await page.evaluate(original => {
    const old = document.querySelector('#copy-email');
    const fresh = old.cloneNode(true);
    fresh.textContent = original;
    old.replaceWith(fresh);
  },label);
  await page.addScriptTag({content: 'window.bindCopyFeedback = ' + bindCopyFeedback.toString()});
  await page.evaluate(() => {
    const button = document.querySelector('#copy-email');
    window.dispose = window.bindCopyFeedback(button,document.querySelector('#copy-status'),button.dataset.email);
  });
  await activate();
  await finish(2);
  await activate();
  await finish(3);
  assert.equal(await message.textContent(),'Texto copiado.');
  await page.clock.fastForward(4500);
  assert.equal(await message.textContent(),'');
  assert.equal(await button.textContent(),label);
  await activate();
  await activate();
  await finish(5,'reject');
  await finish(4);
  assert.match(await message.textContent(),/No se pudo copiar.*hola@trazo\.example/);
  assert.equal(await button.evaluate(b => document.activeElement === b),true);
  await activate();
  await finish(6);
  assert.equal(await message.textContent(),'Texto copiado.');
  await page.evaluate(() => window.dispose());
  await activate();
  assert.equal(await page.evaluate(() => window.requests.length),7);
  assert.equal(await message.textContent(),'');
});

test('Mara corrige el contraste repetido sin ocultar los resultados incompletos', options, async t => {
  const page = await openCase(t,'professional-portfolio/core-only');
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  for (const width of [320,1440]) {
    await page.setViewportSize({width,height:844});
    await page.evaluate(() => document.documentElement.style.removeProperty('--ink-faint'));
    const before = await page.evaluate(measureContrast);
    const candidate = sharedColors(before).find(s => s.original === '#7a746a');
    assert.ok(candidate && candidate.affectedNodes > 1);
    await page.evaluate(c => document.documentElement.style.setProperty('--ink-faint',c),candidate.change.color);
    const after = await page.evaluate(measureContrast);
    t.diagnostic(JSON.stringify({width,color:candidate.change.color,before:before.failed.nodes,
      after:after.failed.nodes,incomplete:after.incomplete.nodes}));
    assert.equal(after.failed.nodes,0);
    assert.equal(after.incomplete.nodes,before.incomplete.nodes);
    assert.ok(after.passed.nodes >= before.passed.nodes + before.failed.nodes);
  }
});
