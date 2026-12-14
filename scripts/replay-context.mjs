import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { audit } from './design.mjs';
import { compact, detail } from './context.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.WDI_PLAYWRIGHT || 'playwright');
const { Tiktoken } = require('js-tiktoken/lite');
const encoder = new Tiktoken(require('js-tiktoken/ranks/o200k_base'));
const tokens = v => encoder.encode(JSON.stringify(v), [], []).length;
const browser = await chromium.launch({executablePath:process.env.WDI_BROWSER || undefined});
const rows = [];
try {
  for (const caseId of ['service-landing','professional-portfolio','bounded-menu-fix']) {
    for (const condition of ['with-skill','without-skill']) {
      for (const rep of [1,2,3]) {
        const file = 'evaluations/results/iteration-3/' + caseId + '/' + condition + '-rep' + rep + '/index.html';
        const report = await audit(browser,'validate',file,{widths:'320,1440'});
        const summary = compact(report,'evidencia.json');
        const issues = report.checks.filter(c => ['fallido','pendiente'].includes(c.status));
        const recovered = summary.findings.map(f => detail(report,f.ref));
        assert.deepEqual(recovered, issues);
        for (const [i,f] of summary.findings.entries()) {
          for (const key of ['status','id','width','method']) assert.equal(f[key],issues[i][key]);
        }
        const decision = summary.findings.some(f => f.status === 'fallido') ? 'fallido'
          : summary.findings.length ? 'pendiente' : 'aprobado';
        assert.equal(decision,report.status);
        assert.ok(!report.checks.some(c => c.id === 'ejecución'),file);
        rows.push({caseId,condition,rep,decision,issues:issues.length,full:tokens(report),
          compact:tokens(summary),details:recovered.reduce((n,c) => n + tokens(c),0)});
      }
    }
  }
  const sum = key => rows.reduce((n,r) => n + r[key],0);
  console.log(JSON.stringify({browser:browser.version(),widths:[320,1440],encoding:'o200k_base',
    totals:{issues:sum('issues'),full:sum('full'),compact:sum('compact'),details:sum('details')},rows},null,2));
} finally {
  await browser.close();
}
