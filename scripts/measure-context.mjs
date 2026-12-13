import { createRequire } from 'node:module';
import { audit } from './design.mjs';
import { compact, detail } from './context.mjs';
import { compareReports } from './patterns.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.WDI_PLAYWRIGHT || 'playwright');
const tokenizer = process.env.WDI_TOKENIZER || 'js-tiktoken';
const { Tiktoken } = require(tokenizer + '/lite');
const encoder = new Tiktoken(require(tokenizer + '/ranks/o200k_base'));
const count = value => encoder.encode(JSON.stringify(value), [], []).length;
const files = [
  'evaluations/fixtures/existing-page/index.html',
  'evaluations/results/iteration-3/service-landing/without-skill-rep2/index.html'
];
const results = [];
function measure(report) {
  const summary = compact(report,'evidencia.json');
  const findings = summary.findings ?? summary.pairs;
  const full = count(report);
  const short = count(summary);
  const first = findings.length ? count(detail(report,findings[0].ref)) : 0;
  results.push({mode:report.mode, file:report.file, status:report.status, full, short, first});
}

const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
try {
  const comparisons = [];
  for (const file of files) {
    for (const mode of ['validate','visual','compare']) {
      const report = await audit(browser,mode,file,{widths:'320,1440'});
      if (mode === 'compare') comparisons.push(report);
      else measure(report);
    }
  }
  measure(compareReports(comparisons,'cross-project'));
  console.table(results);
  for (const key of ['full','short','first']) console.log(key,results.reduce((sum,r) => sum+r[key],0));
} finally {
  await browser.close();
}
