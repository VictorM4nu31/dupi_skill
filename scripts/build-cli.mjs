import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkPackage } from './check-package.mjs';
import { loadCatalog } from './validate-catalog.mjs';

const source = fileURLToPath(new URL('..', import.meta.url));
const modules = ['design', 'context', 'patterns', 'repair', 'visual', 'summarize-pair',
  'derive-status', 'validate-catalog', 'model-matrix', 'html-budget'];

export function buildCli(destination, root = source) {
  const base = realpathSync(root);
  const errors = checkPackage(base);
  if (errors.length) throw new Error(errors.join('\n'));
  const read = name => {
    const path = resolve(base, name);
    if (realpathSync(path) !== path) throw new Error('Archivo redirigido: ' + name);
    return readFileSync(path);
  };
  const pkg = JSON.parse(read('scripts/package.json'));
  const lock = JSON.parse(read('scripts/package-lock.json'));
  const version = read('.agents/skills/web-design-intelligence/SKILL.md').toString()
    .match(/^  version: "([0-9]+\.[0-9]+\.[0-9]+)"\r?$/m)?.[1];
  if (!version || [pkg,lock,lock.packages['']].some(p => p.version !== version)) {
    throw new Error('Versiones incompatibles entre skill, CLI y lockfile');
  }
  for (const [name, pin] of Object.entries(pkg.dependencies)) {
    if (lock.packages[''].dependencies[name] !== pin || lock.packages['node_modules/' + name]?.version !== pin) {
      throw new Error('Dependencia sin fijar: ' + name);
    }
  }
  const fixtures = loadCatalog(base).cases.flatMap(c => c.files.map(f => 'evaluations/' + f));
  const files = new Set(['LICENSE','scripts/README.md','scripts/package.json','scripts/package-lock.json',
    ...modules.map(m => 'scripts/' + m + '.mjs'), 'evaluations/cases.json', ...fixtures]);
  const target = resolve(destination ?? join(base, 'dist', pkg.name + '-' + version));
  if (existsSync(target)) throw new Error('El destino ya existe: ' + target);
  const parent = dirname(target);
  mkdirSync(parent,{recursive:true});
  const staging = mkdtempSync(join(parent,'.wdi-cli-'));
  try {
    const hashes = [];
    for (const name of [...files].sort()) {
      const bytes = read(name);
      const output = join(staging,name);
      mkdirSync(dirname(output),{recursive:true});
      writeFileSync(output,bytes,{flag:'wx'});
      hashes.push(createHash('sha256').update(bytes).digest('hex') + '  ' + name);
    }
    writeFileSync(join(staging,'SHA256SUMS'),hashes.join('\n') + '\n');
    renameSync(staging,target);
    return target;
  } finally {
    if (dirname(staging) === parent && existsSync(staging)) rmSync(staging,{recursive:true,force:true});
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv.length > 3) throw new Error('Uso: node scripts/build-cli.mjs [destino]');
    console.log(buildCli(process.argv[2]));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
