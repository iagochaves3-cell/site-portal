'use strict';
(() => {
const el=id=>document.getElementById(id), model=el('model'), format=el('format'), src=el('source'), out=el('output'), hint=el('model-hint'), note=el('note'), rev=el('review'), cpf=el('cpf'), cid=el('cid'), raw=el('raw'), manual=el('manual'), badge=el('badge'), copy=el('copy'), print=el('print'), printed=el('printtext');
const downloads=['pdf','docx','txt'].map(el);
let current=false;
const msg=(s,problem=false)=>{note.textContent=s;note.classList.toggle('problem',problem);};
const status=(s)=>{badge.textContent=s;};
const search=el('model-search'), count=el('model-count');
let selectedId='transferencia';
function refreshModels(){
 const results=Report.searchTemplates(search.value);
 const active=Report.templates.find(t=>t.id===selectedId);
 const excluded=!results.some(t=>t.id===selectedId);
 const nodes=results.map(t=>{const o=document.createElement('option');o.value=t.id;o.textContent=t.label;return o;});
 if(excluded){
  const placeholder=document.createElement('option');
  placeholder.value='';placeholder.disabled=true;
  placeholder.textContent=results.length?'Selecione um modelo':'Nenhum modelo encontrado';
  nodes.unshift(placeholder);
 }
 model.replaceChildren(...nodes);model.value=excluded?'':selectedId;model.disabled=results.length===0;
 const summary=results.length===0?'Nenhum modelo encontrado. Tente outro termo ou limpe a busca.':results.length+(results.length===1?' modelo em ordem alfabética.':' modelos em ordem alfabética.');
 count.textContent=summary+(excluded?' Modelo atual: '+active.label+'.':'');
}
search.addEventListener('input',refreshModels);
search.addEventListener('keydown',e=>{if(e.key==='Escape'&&search.value){e.preventDefault();search.value='';refreshModels();}});
refreshModels();
for(const f of Report.formats){const o=document.createElement('option');o.value=f.id;o.textContent=f.label;format.append(o);}
format.value='livre';
const example=['Paciente: Criança Exemplo (caso fictício)','Idade: 6 anos','Data do atendimento: 14/02/2026','Destino: Hospital de Referência (fictício)','Motivo da transferência: necessidade de avaliação hospitalar após atendimento inicial.','História clínica: tosse e febre referidas desde ontem.','Exame físico: alerta, hidratado.','Sinais vitais: FC 105 bpm, FR 24 irpm, SpO₂ 97% em ar ambiente.','Hipóteses: quadro respiratório em investigação.','Evolução: mantém-se alerta em observação.','Conduta: reavaliado pela equipe.','Pendências: avaliação da equipe receptora.'].join('\n');
function readActive(){return Report.templates.find(t=>t.id===selectedId);}
function setOptions(){
 const t=readActive();hint.textContent=t.limit||'Modelo assistencial. O gerador organiza informações registradas, sem inferir diagnóstico ou conduta.';
 cpf.disabled=t.kind==='coletivo';cid.disabled=t.kind==='coletivo'||t.kind==='restrito';raw.disabled=t.kind!=='assistencial';
 el('format-hint').textContent=Report.formats.find(f=>f.id===format.value)?.description||'';
 if(cpf.disabled)cpf.checked=false;if(cid.disabled)cid.checked=false;if(raw.disabled)raw.checked=false;
}
function buttons(){const ok=current&&rev.checked&&!!out.value.trim();copy.disabled=print.disabled=!ok;downloads.forEach(b=>b.disabled=!ok);}
function invalidate(clear=false){
 rev.checked=false;current=false;rev.disabled=true;buttons();printed.textContent='';
 if(clear){out.value='';out.disabled=true;status('Sem minuta');}
 else if(out.value){out.disabled=true;status('Desatualizada');msg('A entrada mudou. Gere uma nova minuta antes de copiar ou imprimir.',true);}
}
function material(){return ReportFiles.clean(out.value);}
function canUse(){return current&&rev.checked&&!!out.value.trim();}
function clearCase(focus=true){src.value='';manual.value='';raw.checked=cid.checked=cpf.checked=false;invalidate(true);msg('O documento aparecerá aqui. Você poderá editar, copiar ou imprimir.');if(focus)src.focus();}
for(const node of [src,manual])node.addEventListener('input',()=>invalidate());
for(const node of [cpf,cid,raw])node.addEventListener('change',()=>invalidate());
model.addEventListener('change',()=>{if(!Report.searchTemplates(search.value).some(t=>t.id===model.value))return;selectedId=model.value;refreshModels();setOptions();invalidate();});
format.addEventListener('change',()=>{setOptions();invalidate();});
rev.addEventListener('change',()=>{status(rev.checked?'Conferida':'Minuta');buttons();});
out.addEventListener('input',()=>{rev.checked=false;printed.textContent='';status('Minuta editada');buttons();});
el('example').addEventListener('click',()=>{if((src.value||manual.value||out.value)&&!window.confirm('Substituir o texto atual pelo caso fictício?'))return;clearCase(false);selectedId='transferencia';search.value='';refreshModels();setOptions();src.value=example;src.focus();msg('Caso fictício inserido. Clique em Gerar minuta.');});
el('clear').addEventListener('click',()=>clearCase());
el('generate').addEventListener('click',()=>{
 try{
 const t=readActive();const r=Report.formatChronological(src.value,t.id,{format:format.value,includeCid:cid.checked,includeCpf:cpf.checked,includeUnclassified:raw.checked,manual:manual.value});
 out.value=ReportFiles.clean(r.text);current=true;out.disabled=false;rev.disabled=false;rev.checked=false;status('Minuta');buttons();
 const issues=[],clinical=r.kind==='assistencial';if(r.empty)issues.push('O texto colado não tem trecho que caiba neste tipo de documento. Nada foi acrescentado.');if(r.omitted)issues.push('No formato resumido, '+r.omitted+' trecho(s) complementares não foram incluídos.');if(r.leftOut.length&&!r.empty)issues.push('Ficou fora, por não fazer parte deste modelo: '+r.leftOut.join('; ')+'.');if(r.unclassified)issues.push('Um trecho sem título do texto colado não entrou neste documento.');if(r.hiddenCid)issues.push('O CID informado só entra com a opção marcada.');if(!clinical&&r.formalBlanks.length)issues.push('Campos formais para o médico preencher: '+r.formalBlanks.join('; ')+'.');if(!clinical)issues.push('Confirme quais informações podem ser entregues ao destinatário.');
 msg(issues.length?issues.join(' '):'Minuta organizada. Confira os achados, a finalidade e o destinatário.',issues.length>0);out.focus();
 }catch(e){invalidate(true);msg(e.message,true);src.focus();}
});
copy.addEventListener('click',async()=>{
 if(!canUse())return;const text=material();
 try{
  if(typeof ClipboardItem==='function'&&navigator.clipboard.write){
   try{await navigator.clipboard.write([new ClipboardItem({'text/plain':new Blob([text],{type:'text/plain'}),'text/html':new Blob([ReportFiles.html(text)],{type:'text/html'})})]);}
   catch{await navigator.clipboard.writeText(text);}
  }else await navigator.clipboard.writeText(text);
  msg('Relatório copiado. Confira o destino antes de colar.');
 }catch{out.value=text;out.focus();out.select();msg('O navegador bloqueou a cópia. O texto limpo foi selecionado; use o comando Copiar do dispositivo.',true);}
});
const mime={pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',txt:'text/plain;charset=utf-8'};
for(const btn of downloads)btn.addEventListener('click',()=>{
 if(!canUse())return;
 try{
  const ext=btn.id, content=material();let bytes,chars=[];
  if(ext==='pdf'){const r=ReportFiles.pdf(content,globalThis.ReportFont);bytes=r.bytes;chars=r.missing;}else bytes=ReportFiles[ext](content);
  const url=URL.createObjectURL(new Blob([bytes],{type:mime[ext]})),a=document.createElement('a');
  a.href=url;a.download='relatorio-'+selectedId+'-'+format.value+'.'+ext;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),15000);
  msg(chars.length?'PDF gerado. Alguns símbolos não estão disponíveis na fonte do PDF; confira o Word ou TXT.':'Arquivo '+ext.toUpperCase()+' gerado para download. Guarde-o no destino autorizado.',chars.length>0);
 }catch(e){msg(e.message||'Não foi possível gerar o arquivo. Tente copiar o texto.',true);}
});
function preparePrint(){printed.textContent=canUse()?material():'Gere e confira a minuta antes de imprimir.';}
print.addEventListener('click',()=>{if(canUse()){preparePrint();window.print();}});
window.addEventListener('beforeprint',preparePrint);
window.addEventListener('afterprint',()=>{printed.textContent='';});
window.addEventListener('pagehide',()=>{search.value='';refreshModels();clearCase(false);});
window.addEventListener('pageshow',e=>{if(e.persisted)clearCase(false);});
setOptions();
})();
