import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,mkdtempSync,existsSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {fileURLToPath} from 'node:url';
import {runRonda,parseReply,partialToolSummary,generate,deepSeekFree} from './run-ronda.mjs';
import {checkHtmlBudget} from './html-budget.mjs';

test('MiMo mide el mensaje íntegro aunque el documento extraído sí quepa',t=>{
  const folder=mkdtempSync(join(tmpdir(),'mimo-longitud-'));
  t.after(()=>rmSync(folder,{recursive:true,force:true}));
  const source=fileURLToPath(new URL('../.agents/skills/web-design-intelligence/',import.meta.url));
  const version=readFileSync(join(source,'SKILL.md'),'utf8').match(/^  version: "([^"]+)"/m)[1];
  const file=join(folder,'attempts.json');
  writeFileSync(file,JSON.stringify({model:'opencode/mimo-v2.6-flash-free',version,prompt:'Nudo',captureRaw:true,attempts:[]}));
  const html='<!doctype html><html>'+ 'a'.repeat(4372) +'</html>';
  const answer=' '+html;
  runRonda(folder,source,({cwd})=>{
    t.after(()=>rmSync(cwd,{recursive:true,force:true}));
    return [{type:'text',timestamp:1,part:{text:answer}},{type:'step_finish',timestamp:2,part:{reason:'stop'}}];
  },['with-skill']);
  const raw=readFileSync(join(folder,'with-skill/response.txt'),'utf8');
  assert.equal(JSON.parse(readFileSync(file,'utf8')).attempts[0].attempt,'r1');
  assert.equal(raw,answer);
  assert.equal(checkHtmlBudget(raw,4400).remaining,-1);
  assert.equal(checkHtmlBudget(readFileSync(join(folder,'with-skill/index.html'),'utf8'),4400).remaining,0);
});

test('DeepSeek gratuito requiere selección explícita y conserva la respuesta íntegra',t=>{
  const folder=mkdtempSync(join(tmpdir(),'deepseek-110-'));
  t.after(()=>rmSync(folder,{recursive:true,force:true}));
  const source=fileURLToPath(new URL('../.agents/skills/web-design-intelligence/',import.meta.url));
  const version=readFileSync(join(source,'SKILL.md'),'utf8').match(/^  version: "([^"]+)"/m)[1];
  writeFileSync(join(folder,'attempts.json'),JSON.stringify({version,model:deepSeekFree,prompt:'Ejemplo',attempts:[]}));
  const raw='  <!doctype html><html>🌕</html>\r\n';
  const simulate=({model,cwd})=>{
    t.after(()=>rmSync(cwd,{recursive:true,force:true}));
    assert.equal(model,deepSeekFree);
    return [{type:'text',timestamp:1,part:{text:raw}},{type:'step_finish',timestamp:2,part:{reason:'stop'}}];
  };
  assert.throws(()=>generate({model:'opencode/deepseek-v4.1-flash'}),/gratuito/);
  assert.throws(()=>runRonda(folder,source,simulate,['with-skill']),/incompatibles/);
  const blocked=runRonda(folder,source,({cwd})=>{
    t.after(()=>rmSync(cwd,{recursive:true,force:true}));
    return [
      {type:'tool_use',part:{tool:'skill',state:{status:'completed',input:{id:'web-design-intelligence'}}}},
      {type:'error',timestamp:1,error:{type:'output-limit'}}
    ];
  },['with-skill'],deepSeekFree);
  assert.equal(blocked.attempt,'r1');
  assert.equal(blocked.partialTools[0].target,'web-design-intelligence');
  assert.equal(existsSync(join(folder,'with-skill/response.txt')),false);
  runRonda(folder,source,simulate,['with-skill'],deepSeekFree);
  assert.equal(readFileSync(join(folder,'with-skill/response.txt'),'utf8'),raw);
  assert.equal(readFileSync(join(folder,'with-skill/index.html'),'utf8'),raw.trim());
});

test('El diagnóstico rechaza esperas inválidas antes de lanzar OpenCode',()=>{
  for(const timeout of [0,-1,1.2,NaN,1800001]){
    assert.throws(()=>generate({timeout}),/Tiempo de generación inválido/);
  }
});

test('Una traza interrumpida descarta texto y rutas, conserva sólo llamadas completas',()=>{
  const events=[
    {type:'tool_use',part:{tool:'skill',state:{status:'completed',input:{id:'web-design-intelligence'}}}},
    {type:'text',part:{text:'Fragmento de HTML'}},
    {type:'tool_use',part:{tool:'read',state:{status:'error',input:{filePath:'private/art-direction.md'}}}}
  ];
  const trace=events.map(e=>JSON.stringify(e)).join('\r\n')+'\n{"type":"tool_use","part":';
  assert.deepEqual(partialToolSummary(trace),[
    {tool:'skill',status:'completed',target:'web-design-intelligence'},
    {tool:'read',status:'error',target:'art-direction.md'}
  ]);
});

test('El análisis conserva el HTML y separa los comentarios posteriores al bloque',()=>{
  const html='<html lang="es">Ronda</html>';
  assert.deepEqual(parseReply(html),{html,fenced:false,extraText:false});
  const block='```html\r\n'+html+'\r\n```';
  assert.deepEqual(parseReply(block),{html,fenced:true,extraText:false});
  assert.deepEqual(parseReply(block+'\r\n\r\nTexto adicional'),{html,fenced:true,extraText:true});
});

test('Ronda se detiene ante cuota, respeta la espera y conserva entregas previas sin contactar al proveedor',t=>{
  const folder=mkdtempSync(join(tmpdir(),'ronda-test-'));
  t.after(()=>rmSync(folder,{recursive:true,force:true}));
  const source=fileURLToPath(new URL('../.agents/skills/web-design-intelligence/',import.meta.url));
  const file=join(folder,'attempts.json');
  const read=()=>JSON.parse(readFileSync(file,'utf8'));
  const save=data=>writeFileSync(file,JSON.stringify(data));
  const version=readFileSync(join(source,'SKILL.md'),'utf8').match(/^  version: "([^"]+)"/m)[1];
  save({model:'opencode/mimo-v2.6-flash-free',version,prompt:'ensayo',attempts:[]});
  const calls=[];
  const simulate=({cwd,prompt,condition})=>{
    t.after(()=>rmSync(cwd,{recursive:true,force:true}));
    assert.equal(prompt,'ensayo');
    const dir=join(cwd,'.agents/skills/web-design-intelligence');
    assert.equal(existsSync(join(dir,'SKILL.md')),condition!=='without-skill');
    assert.equal(existsSync(join(dir,'references')),condition==='with-skill');
    calls.push(condition);
    if(calls.length===2) return [{type:'error',timestamp:Date.now(),
      error:{type:'provider.free-limit',status:429,retryAfterMs:60000}}];
    return [{type:'text',timestamp:100,part:{text:'<html lang="es">Prueba</html>'}},
      {type:'step_finish',timestamp:101,part:{reason:'stop'}}];
  };
  assert.equal(runRonda(folder,source,simulate).http,429);
  assert.deepEqual(calls,['without-skill','with-skill']);
  assert.throws(()=>runRonda(folder,source,simulate),/Espera/);
  const data=read();
  data.attempts.at(-1).timestamp-=61000;
  save(data);
  assert.equal(runRonda(folder,source,simulate).status,'completed');
  runRonda(folder,source,simulate);
  assert.deepEqual(calls,['without-skill','with-skill','with-skill','core-only']);
  assert.equal(read().attempts.filter(a=>a.status==='completed').length,3);
  assert.throws(()=>runRonda(folder,source,simulate,['otra']),/desconocida/);
  const repeat=mkdtempSync(join(tmpdir(),'ronda-repeat-'));
  t.after(()=>rmSync(repeat,{recursive:true,force:true}));
  writeFileSync(join(repeat,'attempts.json'),JSON.stringify({...read(),attempts:[]}));
  calls.length=0;
  runRonda(repeat,source,simulate,['with-skill']);
  assert.deepEqual(calls,['with-skill']);
});

test('Un timeout de MiMo queda registrado y se reanuda sólo bajo petición',t=>{
  const folder=mkdtempSync(join(tmpdir(),'telar-timeout-'));
  t.after(()=>rmSync(folder,{recursive:true,force:true}));
  const source=fileURLToPath(new URL('../.agents/skills/web-design-intelligence/',import.meta.url));
  const version=readFileSync(join(source,'SKILL.md'),'utf8').match(/^  version: "([^"]+)"/m)[1];
  const file=join(folder,'attempts.json');
  writeFileSync(file,JSON.stringify({model:'opencode/mimo-v2.6-flash-free',version,prompt:'Telar',attempts:[]}));
  let calls=0;
  const execute=({cwd})=>{
    t.after(()=>rmSync(cwd,{recursive:true,force:true}));
    if(++calls===1) throw Object.assign(new Error('timeout'),{code:'ETIMEDOUT'});
    if(calls===2) throw Object.assign(new Error('timeout'),{code:'ETIMEDOUT',timeoutMs:1800000});
    return [{type:'text',timestamp:1,part:{text:'<html>Telar</html>'}},
      {type:'step_finish',timestamp:2,part:{reason:'stop'}}];
  };
  assert.equal(runRonda(folder,source,execute).timeoutMs,900000);
  assert.equal(calls,1);
  assert.equal(runRonda(folder,source,execute).timeoutMs,1800000);
  assert.equal(existsSync(join(folder,'without-skill','index.html')),false);
  assert.equal(runRonda(folder,source,execute,['without-skill']).status,'completed');
  assert.deepEqual(JSON.parse(readFileSync(file,'utf8')).attempts.map(a=>[a.attempt,a.status]),
    [['r2','timeout'],['r3','timeout'],['r4','completed']]);
});
