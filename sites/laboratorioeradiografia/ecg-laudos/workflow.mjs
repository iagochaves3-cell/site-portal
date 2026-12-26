export const MAX_TRACE_BYTES=30*1024*1024;
const extensionType={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',pdf:'application/pdf'};
const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const ascii=new TextDecoder('ascii');
export async function inspectTrace(file){
 const mime=extensionType[file.name.split('.').pop()?.toLowerCase()];
 if(!mime||(file.type&&file.type!=='application/octet-stream'&&file.type!==mime))throw Error('Use um PNG, JPEG, WebP ou PDF com extensão compatível.');
 if(!file.size||file.size>MAX_TRACE_BYTES)throw Error('Escolha um arquivo não vazio de até 30 MiB.');
 const head=new Uint8Array(await file.slice(0,1024).arrayBuffer()),tail=new Uint8Array(await file.slice(Math.max(0,file.size-2048)).arrayBuffer());
 const label=ascii.decode(head);
 let ok=false;
 if(mime==='image/png')ok=equal(head.slice(0,8),[137,80,78,71,13,10,26,10])&&label.slice(12,16)==='IHDR'&&equal(tail.slice(-12),[0,0,0,0,73,69,78,68,174,66,96,130]);
 if(mime==='image/jpeg')ok=equal(head.slice(0,3),[255,216,255])&&equal(tail.slice(-2),[255,217]);
 if(mime==='image/webp')ok=head.length>=20&&label.slice(0,4)==='RIFF'&&label.slice(8,12)==='WEBP'&&/^VP8[ LX]/.test(label.slice(12,16))&&new DataView(head.buffer).getUint32(4,true)+8===file.size;
 if(mime==='application/pdf'){
  const end=/startxref[ \t\r\n]+(\d+)[ \t\r\n]+%%EOF[\0\t\n\f\r ]*$/.exec(ascii.decode(tail));const pos=Number(end?.[1]);
  if (/^%PDF-\d\.\d[\r\n]/.test(label)&&end&&Number.isSafeInteger(pos)&&pos>=8&&pos<file.size){
   const xref=ascii.decode(await file.slice(pos,pos+96).arrayBuffer());
   ok=/^(?:xref\b|\d+[ \t]+\d+[ \t]+obj\b)/.test(xref);
  }
 }
 if(!ok)throw Error('O conteúdo do arquivo não corresponde à extensão ou está incompleto.');
 return mime;
}
// Merge only when each side's changed line range is disjoint. A conflict keeps
// the edited text intact and requires explicit resolution. No fuzzy matching.
function span(base,changed){
 let left=0,right=0;
 while(left<base.length&&left<changed.length&&base[left]===changed[left])left++;
 while(right<base.length-left&&right<changed.length-left&&base.at(-1-right)===changed.at(-1-right))right++;
 return {left,right:base.length-right,lines:changed.slice(left,changed.length-right)};
}
export function reconcile(base,edited,fresh){
 if(edited===base)return {text:fresh,conflict:false};
 if(fresh===base||edited===fresh)return {text:edited,conflict:false};
 const lines=base.split('\n'),a=span(lines,edited.split('\n')),b=span(lines,fresh.split('\n'));
 if((a.left===b.left)||(a.left<b.right&&b.left<a.right))return {text:edited,conflict:true};
 for(const c of [a,b].sort((x,y)=>y.left-x.left))lines.splice(c.left,c.right-c.left,...c.lines);
 return {text:lines.join('\n'),conflict:false};
}

// The views differ only in presentation. Preserve findings and explicit caveats.
export function reportView(full, view){
 if(view==='full')return full;
 if(!['summary','free','line'].includes(view))throw Error('Formato de laudo inválido.');
 const [title,...body]=full.split('\n');
 const headings=new Set(['DESCRIÇÃO','CONCLUSÃO']);
 if(view==='summary'){
  const omitted=new Set(['Paciente/exame: não informado.','Idade: não informada. Sexo: não informado.','Data do exame: não informada.','Contexto clínico: não informado.','Qualidade técnica: não informada.','Calibração informada: velocidade não informado; ganho não informado.','Ritmo: não informado.','Frequência cardíaca informada: não informado.','Onda P: não informada.','Intervalo PR: não informado.','Eixo QRS: não informado.','Complexo QRS: duração não informado; morfologia não informada.','Segmento ST: não informado.','Onda T: não informada.','Intervalo QT informado: não informado. RR: não informado.']);
  return [title,'RESUMO',...body.filter(x=>x&&!headings.has(x)&&!omitted.has(x)),'Campos omitidos por falta de registro não equivalem a achados normais.'].join('\n');
 }
 if(view==='line')return full.replace(/\s+/g,' ').trim();
 const paragraphs=body.join('\n').split(/\n{2,}/).map(block=>block.split('\n').filter(x=>x&&!headings.has(x)).join(' ')).filter(Boolean);
 return [title,...paragraphs].join('\n\n');
}
