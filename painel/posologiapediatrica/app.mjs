import {registered, diagnostic, patient, calculate, family, fmt, clinicalReview} from './rules.mjs';
const $=id=>document.getElementById(id);
const normal=s=>String(s??'').normalize('NFD').replace(/\p{M}/gu,'').toLocaleLowerCase('pt-BR');
const sort=(a,b)=>a.name.localeCompare(b.name,'pt-BR',{sensitivity:'base'});
const el=(tag,text='',attrs={})=>{const n=document.createElement(tag);n.textContent=text;for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else n.setAttribute(k,v)}return n};
const add=(parent,tag,text,attrs)=>{let n=el(tag,text,attrs);parent.append(n);return n};
const notice=(parent,text)=>add(parent,'p',text,{class:'notice warn'});
const createOption=(value,label)=>el('option',label,{value});
const field=(box,label,node)=>{let l=add(box,'label',label);l.append(node);return node};
const read=async file=>{const r=await fetch(file,{credentials:'same-origin'});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
const medBody=$('medBody'),dxBody=$('dxBody'),status=$('copyStatus');
const tabs=['tm','td','tw'];
let mode='tm',catalog,meta, meds=new Map(), diagnoses=new Map(), indicationById=new Map(), currents=[], selections=new Map(), selectionMode='tm';
let pageAt=0, gridToken=0, gridFiltered=null;
const cache=new Map();
// Alertas de dose só na tela: linha "Alertas" do /ivac-aparencia.js (nunca entram em cópia, impressão ou receita).
const ivacAvisos=(()=>{const ativos=new Map(),pend=new Map();
 const reg=(A,id,nivel,texto,item)=>A.aviso({id,nivel,texto,item})||(nivel!=='teto'&&nivel!=='critico'&&nivel!=='offlabel'?A.aviso({id,nivel:'teto',texto,item}):null);
 const aplicar=(chave,lista,item='')=>{const A=globalThis.__ivacAparencia;if(!A?.aviso){if(lista&&lista.length)pend.set(chave,[lista,item]);else pend.delete(chave);return;}
  for(const id of ativos.get(chave)||[])A.limparAviso?.(id);ativos.delete(chave);const ids=[];
  (lista||[]).forEach((a,i)=>{const id=reg(A,chave+'#'+i,String(a.nivel||'aviso'),a.texto,item);if(id)ids.push(id);});if(ids.length)ativos.set(chave,ids);};
 aplicar.limpar=(prefixo='')=>{for(const k of new Set([...ativos.keys(),...pend.keys()]))if(k.startsWith(prefixo))aplicar(k,[]);};
 globalThis.addEventListener?.('load',()=>{for(const [k,[l,i]] of [...pend])aplicar(k,l,i);pend.clear();});
 return aplicar;})();
// Mostra os alertas ao lado do resultado (só na tela) e na linha "Alertas".
const showAlerts=(box,key,list,item)=>{box.replaceChildren();for(const a of list||[])add(box,'p',a.texto,{class:'alerta-dose'+(a.nivel==='critico'?' critico':'')});box.hidden=!(list&&list.length);ivacAvisos(key,list||[],item);};
const printRef=src=>src?src[0]+' · linha '+src[1]+' · '+src[2]:'';
const resultChoices=(box,ind,m,role,origin)=>{
 const id=ind?.id||'', conf=registered[id];
 const view=add(box,'article','',{class:'subpanel'});
 if(role)add(view,'span',role,{class:'eyebrow'});
 add(view,'h3',m.name);
 if(ind)add(view,'p',ind.name);
 const pres=field(view,'Apresentação',el('select','',{'aria-label':'Apresentação para '+m.name}));
 pres.append(createOption('','Selecione a apresentação'));
 const allowed=new Set(conf?.pick.map(r=>r[0])??[]);
 for(const item of [...m.present].sort((a,b)=>a.text.localeCompare(b.text,'pt-BR')))pres.append(createOption(item.id,item.text+(allowed.has(item.id)?' · cálculo conferido':'')));
 if(!m.present.length){pres.disabled=true;pres.options[0].textContent='Sem apresentação vinculada pela planilha';}
 const clinical=Object.hasOwn(clinicalReview,id)?clinicalReview[id]:null;
 if(clinical){
   const alert=add(view,'aside','',{class:'notice warn','aria-label':'Revisão clínica neonatal'});
   add(alert,'strong',clinical.headline);add(alert,'p',clinical.context);
   add(alert,'p',clinical.prerequisites);add(alert,'p',clinical.presentation);
   const sources=add(alert,'ul');
   for(const [label,url] of clinical.sources)
     add(add(sources,'li'),'a',label,{href:url,target:'_blank',rel:'noopener noreferrer'});
 }
 const tracker=add(view,'p','',{class:'caption'});
 const row=add(view,'div','',{class:'actions'});
 let option, measure;
 if(conf?.rule==='oma') {
   option=field(row,'Gravidade já avaliada?',el('select','',{'aria-label':'Gravidade da otite'}));
   option.append(createOption('','Selecione'),createOption('no','Sem critérios de gravidade'),createOption('yes','Quadro grave'));
 }
 if(conf||clinical) {
   measure=field(row,'Volume que será medido (mL)',el('input','',{inputmode:'decimal',placeholder:'Confirme o volume na seringa oral',maxlength:'12','aria-label':'Volume conferido para '+m.name}));
 }
 const detail=add(view,'div');
 const outcome=add(view,'p','',{class:'resultline','aria-live':'polite'});
 const explanation=add(view,'p','',{class:'caption'});
 const alertBox=add(view,'div','',{class:'alerta-dose-box','data-ivac-alerta':'',role:'note'});alertBox.hidden=true;
 const alertKey='poso-item-'+m.id+'-'+id;
 const review=add(view,'label','',{class:'check'});const check=add(review,'input','',{type:'checkbox'});review.append(document.createTextNode('Assumo a responsabilidade pela validação: conferi indicação, frasco, medida e precauções da ficha.'));
 const apply=add(view,'button','Adicionar ao resumo',{type:'button',class:'button primary'});
 let result, lastPres, touched=false, autoValue;
 function repaint(){
   const p=m.present.find(x=>x.id===pres.value);
   const inputs=patient($('weight').value,$('ageYears').value,$('ageMonths').value);
   if(lastPres!==p?.id){check.checked=false;lastPres=p?.id;}
   tracker.textContent=p?printRef(p.source):'';
   const calc=()=>{const auto=!!measure&&autoValue!==undefined&&measure.value===autoValue;return clinical?calculate(id,p?.id,inputs,{measure:measure?.value,auto}):calculate(id,p.id,inputs,{severe:option?.value,measure:measure?.value,auto})};
   if(clinical)result=calc();
   else if(!id)result={why:'Escolha uma indicação da planilha.'};
   else if(!p)result={why:'Selecione a apresentação para conferir a posologia.'};
   else result=calc();
   // Regra Mestre: o volume calculado já entra preenchido (arredondado para baixo, sem passar do teto); o prescritor pode trocar.
   if(measure&&!touched&&!measure.value.trim()&&!result.why&&Number.isFinite(result.vol)&&result.vol>0){
     const v=result.vol>=1?Math.floor(result.vol*10+1e-6)/10:Math.floor(result.vol*100+1e-6)/100;
     if(v>0){autoValue=String(v).replace('.',',');measure.value=autoValue;result=calc();}
   }
   const ok=!result.why;
   const unsupportedScheme='A planilha não traz uma regra reconciliada para este esquema. A indicação permanece disponível para consulta.';
   detail.textContent=result.why===unsupportedScheme?'Cálculo indisponível para esta apresentação.':result.why||'Conferência com os limites da planilha.';
   detail.className=ok?'muted':'notice warn';
   outcome.textContent=ok?`${fmt(result.mg,4)} mg = ${fmt(result.vol,6)} mL por administração`:'';
   explanation.textContent=ok?`${result.interval?`Intervalo ${result.interval} h · `:'Dose única · '}${result.duration?`Duração: ${result.duration} · `:''}Faixa deste cálculo: ${fmt(result.low,4)} a ${fmt(result.high,4)} mg/dose · teto de cálculo: ${fmt(result.day,4)} mg/24 h.${result.actual!=null?` Dose conferida pelo volume: ${fmt(result.actual,4)} mg (${fmt(result.effectiveDay,4)} mg em até ${result.times} dose(s)).`:measure?.value?' O volume digitado não corresponde à faixa ou não é representável com até duas casas decimais.':''}${conf?.rule==='oma'&&!result.duration?' Confirme a gravidade para completar a duração.':''}`:'';
   showAlerts(alertBox,alertKey,ok?result.alerts:[],m.name);
   review.hidden=!ok;apply.hidden=!ok;apply.disabled=!result.copy;
   if(measure?.parentNode)measure.parentNode.hidden=!ok;
 }
 review.hidden=true;apply.hidden=true;
 // Trocar apresentação, gravidade ou volume atualiza o item no resumo; nada sai do resumo sozinho.
 function invalidate(){check.checked=false;repaint();if(selections.has(m.id)){const p=m.present.find(x=>x.id===pres.value);const value=result?.copy&&p?family(m.name,p.text,result):'';if(value)selections.set(m.id,{mid:m.id,name:m.name,text:value,asNeeded:result.asNeeded});renderSummary();}}
 pres.addEventListener('change',()=>{if(measure){measure.value='';touched=false;}invalidate()});
 option?.addEventListener('change',invalidate);measure?.addEventListener('input',()=>{touched=true;invalidate()});
 check.addEventListener('change',repaint);
 apply.addEventListener('click',()=>{
   if(!result?.copy)return;
   const p=m.present.find(x=>x.id===pres.value);
   const value=family(m.name,p.text,result);if(!value)return;
   selections.set(m.id,{mid:m.id,name:m.name,text:value,asNeeded:result.asNeeded});
   status.textContent='Item adicionado ao resumo.';renderSummary();
 });
 if(conf)add(view,'p',conf.review,{class:'notice'});
 if(ind||conf||origin){
   let d=add(view,'details','',{class:'trace'});add(d,'summary','Texto e células da planilha');
   if(ind){add(d,'p',ind.doc,{class:'transcript'});add(d,'p',printRef(ind.source),{class:'caption'});}
   if(origin)add(d,'p',printRef(origin),{class:'caption'});
   if(conf)for(const s of conf.src)add(d,'p',s,{class:'caption'});
 }
 currents.push(repaint);repaint();
};
function selectList(id,search,values,description,label){
 const s=$(id);const old=s.value,q=normal($(search).value);const hits=id==='dx'&&q&&globalThis.CID10?new Set(globalThis.CID10.search(q)):null;
 const shown=q?values.filter(x=>x.classificacao?hits?.has(x.classificacao):normal(description(x)).includes(q)):values;
 const f=document.createDocumentFragment();f.append(createOption('',shown.length?'Selecione':'Nenhum resultado'));for(const x of shown)f.append(createOption(x.id,label(x)));
 s.replaceChildren(f);if(shown.some(x=>x.id===old))s.value=old;
}
function makeMed(){
 currents=[];medBody.replaceChildren();ivacAvisos.limpar('poso-item-');
 const m=meds.get($('med').value);if(!m)return;
 const box=add(medBody,'div','',{class:'subpanel'});
 if(!m.ind.length){notice(box,'O catálogo traz este princípio ativo, mas a aba Base não tem uma indicação estruturada vinculada. Consulte a planilha original.');}
 const control=field(box,'Indicação de uso',el('select','',{id:'ind'}));control.append(createOption('','Selecione a indicação'));
 for(const i of [...m.ind].sort(sort))control.append(createOption(i.id,i.name+(registered[i.id]?' · cálculo conferido':'')));
 control.disabled=!m.ind.length;
 const output=add(box,'div');
 const re=()=>{currents=[];output.replaceChildren();ivacAvisos.limpar('poso-item-');resultChoices(output,m.ind.find(x=>x.id===control.value),m,null,m.origin)};
 control.addEventListener('change',re);re();
}
function makeDx(){
 currents=[];dxBody.replaceChildren();ivacAvisos.limpar('poso-item-');
 const d=diagnoses.get($('dx').value);if(!d)return;
 const panel=add(dxBody,'div','',{class:'subpanel'});
 add(panel,'h3',d.name);
 if(d.classificacao){
   const c=globalThis.CID10,r=d.classificacao;
   panel.dataset.cid=r.codigo;
   add(panel,'p',c.kind(r),{class:'caption'});
   add(panel,'p',c.intro(r));
   if(r.nota)add(panel,'p',r.nota);
   add(panel,'p',c.scope(r));
   notice(panel,'A categoria serve para consulta. Só os vínculos da planilha conferidos para a indicação permitem calcular doses.');
   add(panel,'a',c.source(r),{href:c.meta.doi,target:'_blank',rel:'noopener noreferrer',class:'caption'});
   return;
 }
 if(d.cid)add(panel,'p','CID informado na fonte: '+d.cid,{class:'caption'});
 const verified=diagnostic[d.id]??[];
 if(!verified.length)notice(panel,'A planilha não tem um vínculo reconciliado com dose e apresentação para este diagnóstico. Os registros de origem continuam mais abaixo e na planilha original.');
 for(const op of verified){
   const a=indicationById.get(op.id);if(a)resultChoices(panel,a.ind,a.m,op.label,d.source);
 }
 let q=add(panel,'details','',{class:'trace'}); add(q,'summary',`Vínculos da matriz para conferência (${d.links.length})`);
 add(q,'p','São registros do arquivo, não uma lista de tratamentos recomendados. A matriz pode associar diferentes indicações, apresentações e vias na mesma linha.',{class:'muted'});
 const l=add(q,'ul','',{class:'record-list'});
 for(const k of d.links){let r=add(l,'li');add(r,'span',k.name+' · '+k.role);add(r,'p',k.id+' · '+printRef(k.source),{class:'caption'});}
 const care=add(panel,'details','',{class:'trace'});add(care,'summary','Contexto, cuidados e alertas documentados');
 add(care,'p',d.context||'Contexto não preenchido nesta linha.',{class:'transcript'});
 add(care,'p',d.care||'Não há orientações específicas preenchidas nesta linha.',{class:'transcript'});
 add(care,'p','Trecho da planilha para revisão. As orientações não são repassadas automaticamente aos responsáveis.',{class:'caption'});
 add(care,'p',printRef(d.source)+(d.reference?' · Referência declarada: '+d.reference:''),{class:'caption'});
}
function clearSummary(){selections.clear();$('ownCare').value='';status.textContent='';renderSummary();}
function switchTab(which,focus=false){
 const previous=mode; mode=which;for(const t of tabs){let active=t===which;$(t).setAttribute('aria-selected',String(active));$(t).tabIndex=active?0:-1;$($(t).getAttribute('aria-controls')).hidden=!active;}
 $('patient').hidden=which==='tw';$('summary').hidden=which==='tw';
 if(which!=='tw'&&selectionMode!==which){selectionMode=which;if(which==='tm')makeMed();else makeDx();renderSummary();}
 if(which==='tw'&&previous!=='tw'&&meta)renderGrid();
 if(focus)$(which).focus();
}
for(const [i,t] of tabs.entries()){
 $(t).addEventListener('click',()=>switchTab(t));$(t).addEventListener('keydown',e=>{let n={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key];if(n!=null){e.preventDefault();switchTab(tabs[n],true)}});
}
for(const id of ['weight','ageYears','ageMonths'])$(id).addEventListener('input',()=>{clearSummary();if(mode==='tm')makeMed();else if(mode==='td')makeDx();});
function renderSummary(){
 const d=mode==='td'?diagnoses.get($('dx').value):null;
 const list=$('selectedLines');list.replaceChildren();
 for(const a of selections.values()){
  let x=add(list,'div','',{class:'row-selected'});add(x,'span',a.name);const b=add(x,'button','Retirar',{type:'button','aria-label':'Retirar '+a.name});b.addEventListener('click',()=>{selections.delete(a.mid);renderSummary()});
 }
 // P8: duas opções para febre ou dor no resumo viram alerta de duplicidade (só na tela).
 const dup=[...selections.values()].filter(x=>x.asNeeded);
 const dupList=dup.length>1?[{nivel:'aviso',texto:'Duplicidade: mais de uma opção para febre ou dor neste resumo ('+dup.map(x=>x.name).join(', ')+').'}]:[];
 ivacAvisos('poso-resumo',dupList,'Resumo');
 let dupBox=$('dupAlert');if(!dupBox){dupBox=el('p','',{id:'dupAlert',class:'alerta-dose','data-ivac-alerta':'',role:'note'});list.after(dupBox);}
 dupBox.textContent=dupList[0]?.texto||'';dupBox.hidden=!dupList.length;
 const notes=$('ownCare').value.trim();
 $('plain').value=[d&&!d.classificacao&&(selections.size||notes)?'Diagnóstico: '+d.name:'',...[...selections.values()].map(x=>x.text),notes?'Orientações em casa e sinais de alerta\n'+notes:''].filter(Boolean).join('\n\n');
 $('copy').disabled=!$('plain').value;
}
$('ownCare').addEventListener('input',renderSummary);
$('copy').addEventListener('click',async()=>{
 if(!$('plain').value)return;
 let t=$('plain').value;
 try{await navigator.clipboard.writeText(t);status.textContent='Resumo copiado em texto simples.';}
 catch{$('plain').focus();$('plain').select();status.textContent='Não consegui copiar automaticamente. O texto está selecionado para cópia manual.';}
});
$('med').addEventListener('change',()=>{status.textContent='';makeMed()});
$('dx').addEventListener('change',()=>{clearSummary();makeDx()});
$('medSearch').addEventListener('input',()=>{if(!catalog)return;let old=$('med').value;selectList('med','medSearch',catalog.meds,x=>[x.name,...x.codes].join(' '),x=>x.name);if(old!==$('med').value)makeMed()});
$('dxSearch').addEventListener('input',()=>{if(!catalog)return;let old=$('dx').value;selectList('dx','dxSearch',catalog.dx,x=>[x.name,x.cid,x.id].join(' '),x=>x.name);if(old!==$('dx').value){clearSummary();makeDx()}});
const col=(i)=>{let s='';while(i){i--;s=String.fromCharCode(65+(i%26))+s;i=Math.floor(i/26)}return s};
const chunk=async (sh,i)=>{let k=sh.id+'-'+i;if(!cache.has(k))cache.set(k,read('./planilha/'+k+'.json').catch(e=>{cache.delete(k);throw e}));return cache.get(k)};
async function renderGrid(){
 if(!meta)return;
 const token=++gridToken,sh=meta.tabs[+$('sheet').value], query=normal($('gridSearch').value.trim()), showFormula=$('formula').checked;
 if(!sh)return;const cap=30, group=meta.pageSize;
 const area=$('grid'), info=$('gridInfo');
 try{
  if(query&&(!gridFiltered||gridFiltered.key!==sh.id+'|'+query)){
   info.textContent='Buscando em toda a aba…';
   let matches=[];for(let i=0;i<Math.ceil(sh.rows/group);i++){
    let p=await chunk(sh,i);if(token!==gridToken)return;for(const row of p)if(row[1].some(c=>normal(col(c[0])+row[0]+' '+String(c[1]??'')+' '+String(c[2]??'')).includes(query)))matches.push(row);
   }gridFiltered={key:sh.id+'|'+query, rows:matches};
  }
  if(token!==gridToken)return;
  const total=query?gridFiltered.rows.length:sh.rows;
  const start=pageAt*cap,end=Math.min(start+cap,total);
  let rows=[];
  if(query)rows=gridFiltered.rows.slice(start,end);
  else if(end>start){const first=Math.floor(start/group),last=Math.floor((end-1)/group);rows=(await Promise.all(Array.from({length:last-first+1},(_,i)=>chunk(sh,first+i)))).flat().slice(start-first*group,end-first*group);}
  if(token!==gridToken)return;
  const table=el('table'),thead=add(table,'thead'),hdr=add(thead,'tr');add(hdr,'th','Linha',{scope:'col'});
  for(let i=1;i<=sh.cols;i++)add(hdr,'th',col(i),{scope:'col'});
  const body=add(table,'tbody');
  for(const [index,cells] of rows){const row=add(body,'tr');add(row,'th',index,{scope:'row'});let j=0;
   for(let c=1;c<=sh.cols;c++){
    const cell=cells[j]?.[0]===c?cells[j++]:null;
    const val=cell?(showFormula&&cell[2]?cell[2]:cell[1]??(cell[2]?'Fórmula sem valor salvo':'')):'';
    const n=add(row,'td',String(val),cell?.[2]?{'data-formula':'true','title':'Fórmula original disponível'}:{});
   }
  }
  area.replaceChildren(rows.length?table:el('p','Nenhuma linha encontrada.',{class:'notice'}));area.scrollTop=0;area.scrollLeft=0;
  $('prev').disabled=pageAt===0;$('next').disabled=end>=total;
  info.textContent=total?`${start+1}–${end} de ${fmt(total,0)} linhas · ${sh.cols} colunas`:'Nenhuma linha';
 }catch(e){if(token!==gridToken)return;info.textContent='Erro de leitura desta aba.';area.replaceChildren(el('p','Não foi possível carregar os dados da aba. Tente selecionar a aba novamente ou baixe o XLSX original.',{class:'notice warn'}));}
}
$('sheet').addEventListener('change',()=>{pageAt=0;gridFiltered=null;renderGrid()});
let debounce;$('gridSearch').addEventListener('input',()=>{++gridToken;pageAt=0;clearTimeout(debounce);debounce=setTimeout(renderGrid,220)});
$('formula').addEventListener('change',renderGrid);
$('prev').addEventListener('click',()=>{pageAt=Math.max(0,pageAt-1);renderGrid()});
$('next').addEventListener('click',()=>{pageAt++;renderGrid()});
try{
 const [json,iv,ix]=await Promise.all([read('./catalogo.json'),read('./inventario.json'),read('./planilha/index.json')]);catalog=json;meta=ix;
 catalog.meds.sort(sort);catalog.dx.sort(sort);
 if(globalThis.CID10)catalog.dx.push(...globalThis.CID10.ordenadas.map(r=>({
   id:'cid10-'+r.codigo,name:globalThis.CID10.title(r),cid:r.codigo,classificacao:r
 })));
 for(const m of catalog.meds){meds.set(m.id,m);for(const i of m.ind)indicationById.set(i.id,{m,ind:i});}
 for(const d of catalog.dx)diagnoses.set(d.id,d);
 selectList('med','medSearch',catalog.meds,x=>x.name,x=>x.name);
 selectList('dx','dxSearch',catalog.dx,x=>x.name,x=>x.name);
 for(const t of ix.tabs)$('sheet').append(createOption(t.id,t.name));
 $('metrics').replaceChildren(...[`${fmt(iv.medications,0)} entradas de medicamentos`,`${fmt(iv.diagnoses,0)} diagnósticos da planilha`,globalThis.CID10?'2.051 categorias da CID-10':'CID-10 indisponível',`${ix.tabs.length} abas de origem`].map(x=>el('span',x,{class:'pill'})));
 $('fingerprint').textContent=`${ix.sourceName} · SHA-256 ${ix.sha256} · ${fmt(ix.totalCells,0)} células · ${fmt(ix.formulas,0)} fórmulas preservadas.`;
}catch(e){const n=$('loadError');n.hidden=false;n.textContent='Não foi possível carregar a planilha. Recarregue a página para tentar novamente.';$('metrics').textContent='Fonte indisponível';}
