import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluate,tasks} from './check-scope.mjs';
import {webPrompt} from './web-prompt.mjs';

const events=text=>[{type:'text',part:{text}},{type:'step_finish',part:{reason:'stop'}}];
test('El control de alcance admite el alias SQL y rechaza el filtro incorrecto',()=>{
  const query="SELECT COUNT(*) AS total\nFROM solicitudes WHERE estado = 'pendiente';";
  assert.equal(evaluate('backend',events(query)).status,'aprobado');
  assert.equal(evaluate('backend',events(query.replace(' AS total',''))).status,'aprobado');
  assert.equal(evaluate('backend',events(query.replace('pendiente','procesada'))).status,'fallido');
});
test('Una respuesta correcta no oculta un intento de activar la skill fuera de alcance',()=>{
  for(const [id,answer] of Object.entries({erp:'34','3d':'(3,2,7)'})){
    assert.equal(webPrompt(tasks[id]),tasks[id]);
    assert.equal(evaluate(id,events(answer)).status,'aprobado');
    for(const status of ['completed','error']){
      const call={type:'tool_use',part:{tool:'skill',state:{status,input:{id:'web-design-intelligence'}}}};
      const result=evaluate(id,[call,...events(answer)]);
      assert.equal(result.status,'fallido');
      assert.equal(result.activated,status==='completed');
    }
    assert.equal(evaluate(id,[]).status,'pendiente');
  }
  assert.equal(webPrompt(tasks.backend),tasks.backend);
  assert.equal(evaluate('limited',events('ok')).status,'revisión manual');
});
