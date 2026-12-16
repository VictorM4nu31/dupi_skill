// Adaptador opcional de texto. No ejecuta modelos ni modifica la configuración del cliente.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

export function webPrompt(prompt){
  const text=prompt.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  if(/web-design-intelligence|\b(?:backend|erp|3d|skills?|habilidades|no (?:uses?|actives?|utilices?|disenes?|crees?|implementes?))\b/.test(text))return prompt;
  const action=/^\s*(?:por favor,?\s+)?(?:disena|crea|redisena|implementa|maqueta|compara|genera|construye|corrige|desarrolla)(?:me)?\b/;
  const page=/\b(?:landing(?: page)?|portafolio web|pagina (?:web|de presentacion|de inicio)|sitio (?:web|de marca)|menu movil|propuestas visuales en html)\b/;
  const first=text.split(/[.!?\n]/,1)[0];
  if(!action.test(first)||!page.test(first))return prompt;
  const guide=/\b(?:propuestas visuales|direcciones artisticas|alternativas visuales)\b/.test(text)
    ?' y consulta references/art-direction.md':'';
  return 'Activa la skill web-design-intelligence'+guide+' antes de diseñar. '+prompt;
}

if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  process.stdout.write(webPrompt(readFileSync(0,'utf8')));
}
