(function(){'use strict';
const $=id=>document.getElementById('patient-'+id);
const n=id=>{const s=$(id).value.trim().replace(',','.');return s!==''&&/^\d+(\.\d+)?$/.test(s)?Number(s):null;};
const f=(v,d=2)=>Number.isFinite(v)?v.toLocaleString('pt-BR',{maximumFractionDigits:d}):'—';
const ageLabel=x=>x.ageLabel||f(x.ageMonths)+' meses';
const fractionLabel=v=>v===2/3?'2/3 (66,67%)':f(v*100)+'%';
const sanitary=(context,stockNa)=>window.HydrationSanitary?window.HydrationSanitary.lines(context,stockNa):['Conferência sanitária: antes de utilizar soluções parenterais, confira fabricante, lote e fabricação nos alertas da seção Soluções e preparo.'];
function stageLines(metrics){return metrics.stages.map(z=>z.label+': '+f(z.volume)+' mL ('+f(z.mlKg)+' mL/kg) em '+f(z.hours)+' h → '+f(z.rate)+' mL/h ('+f(z.mlKgH)+' mL/kg/h). Acumulado: '+f(z.cumulativeVolume)+' mL em '+f(z.cumulativeHours)+' h.');}
function dripLines(metrics){return metrics.stages.filter(z=>z.drops.length).map(z=>z.label+' · equipo conforme rótulo: '+z.drops.map(d=>(d.factor===60?'60 microgotas/mL':d.factor+' gotas/mL')+' ≈ '+(d.rounded===0&&d.perMin>0?'menos de 1':f(d.rounded,0))+(d.factor===60?' microgotas/min':' gotas/min')).join('; ')+'.');}
const rx=(label,rows,note='')=>'<div class="rx-title">'+label+'</div>'+rows.map(x=>'<strong>'+x+'</strong>').join('')+(note?'<small>'+note+'</small>':'');
// Alertas de dose só na tela: linha "Alertas" do /ivac-aparencia.js (nunca entram em cópia, impressão ou receita).
const ivacAvisos=(()=>{const ativos=new Map(),pend=new Map();
 const reg=(A,id,nivel,texto,item)=>A.aviso({id,nivel,texto,item})||(nivel!=='teto'&&nivel!=='critico'&&nivel!=='offlabel'?A.aviso({id,nivel:'teto',texto,item}):null);
 const aplicar=(chave,lista,item='')=>{const A=globalThis.__ivacAparencia;if(!A?.aviso){if(lista&&lista.length)pend.set(chave,[lista,item]);else pend.delete(chave);return;}
  for(const id of ativos.get(chave)||[])A.limparAviso?.(id);ativos.delete(chave);const ids=[];
  (lista||[]).forEach((a,i)=>{const id=reg(A,chave+'#'+i,String(a.nivel||'aviso'),a.texto,item);if(id)ids.push(id);});if(ids.length)ativos.set(chave,ids);};
 aplicar.limpar=(prefixo='')=>{for(const k of new Set([...ativos.keys(),...pend.keys()]))if(k.startsWith(prefixo))aplicar(k,[]);};
 globalThis.addEventListener?.('load',()=>{for(const [k,[l,i]] of [...pend])aplicar(k,l,i);pend.clear();});
 return aplicar;})();
function showAlerts(list){list=list||[];let box=document.getElementById('patient-alertas');const st=$('status');
 if(!box&&st){box=document.createElement('div');box.id='patient-alertas';box.className='alerta-dose';box.setAttribute('data-ivac-alerta','');box.setAttribute('role','note');st.after(box);}
 if(box){box.replaceChildren(...list.map(a=>{const p=document.createElement('p');p.textContent=a.texto;if(a.nivel==='critico')p.className='critico';return p;}));box.hidden=!list.length;}
 ivacAvisos('hid',list,'Reidratação');}
const slots={};
let lastState={valid:false,pump:null};
function updateState(x,r){
 lastState={...r,inputs:x};
 if(!r.valid||!(r.pump||r.initialDraft))document.body.classList.remove('patient-print');
 for(const id of ['print-patient','copy-patient']){const control=document.getElementById(id);if(control){control.disabled=!r.valid||!(r.pump||r.initialDraft);control.setAttribute('aria-disabled',String(control.disabled));}}
 if(typeof window.dispatchEvent==='function'&&typeof CustomEvent==='function')window.dispatchEvent(new CustomEvent('hydration:updated',{detail:{valid:!!r.valid,hasPlan:!!r.pump,reason:r.reason||r.planPending||''}}));
}
function rchBreakdown(r,x){
 if(x.plan!=='rch'||!r.pump||!r.rch)return [];
 const z=r.rch,method=r.method==='421'?'4–2–1':'Holliday–Segar diário ÷ 24';
 return ['RCH · '+method+', peso de referência '+f(z.referenceWeight,3)+' kg: manutenção após fração '+fractionLabel(x.fraction)+' = '+f(z.maintenanceDaily)+' mL/24 h ('+f(z.maintenanceRate)+' mL/h) antes dos outros aportes basais.',
  'Déficit programado: '+f(z.deficit)+' mL/24 h. Outros aportes basais descontados: '+f(r.other)+' mL/h. Perdas permanecem à parte.',
  ...(z.maintenanceCapped?['Teto usual de 100 mL/h aplicado apenas ao basal antes da fração; não ao total da infusão.']:[])];
}
function planText(){
 const r=lastState,x=r.inputs;
 if(!x||JSON.stringify(inputs())!==JSON.stringify(x))return '';
 if(r.valid&&r.initialDraft)return initialDraftLines(x,r).join('\n');if(!r.valid||!r.pump||!x)return '';
 const p=r.pump,metrics=r.metrics||Hydration.infusionMetrics(r.w,p);
 return ['REIDRATAÇÃO PEDIÁTRICA — cálculo de apoio',f(r.w,3)+' kg · '+ageLabel(x),document.querySelector('#patient-plan option:checked')?.textContent || x.plan,p.fluid,...stageLines(metrics),...rchBreakdown(r,x),'Total deste plano: '+f(metrics.totalVolume)+' mL ('+f(metrics.totalMlKg)+' mL/kg) em '+f(metrics.totalHours)+' h; perdas adicionais à parte.',p.enteral?'Via enteral; não administrar EV.':'Via intravenosa.',...dripLines(metrics),...(!p.enteral?['Gotejamento aproximado por arredondamento a gotas inteiras; confirmar fator do equipo. Bomba com mL/h é a referência quando necessária precisão.']:[]),r.loss!==null?(x.lossVolume>0?'Perdas separadas: '+f(x.lossVolume)+' mL ('+f(x.lossVolume/r.w)+' mL/kg) em '+f(x.lossHours)+' h → '+f(r.loss)+' mL/h ('+f(r.loss/r.w)+' mL/kg/h); encerrar esta parcela ao término.':'Sem novas perdas registradas.'):'Perdas ainda não medidas: não incluídas neste plano inicial; medir e reavaliar.',p.review,...(p.enteral?[]:sanitary('iv')),...(r.eligibility[x.plan]?.warnings||[]).filter(w=>!w.startsWith('Perdas ainda não medidas:'))].join('\n');
}
function slot(key,section,needle){const parent=document.querySelector('#s'+section+' .section-body');const nodes=[...parent.children];const after=nodes.find(e=>e.textContent.includes(needle))||nodes[nodes.length-1];const e=document.createElement('div');e.className='rx-output';e.dataset.calculation=key;e.setAttribute('aria-live','polite');after.after(e);slots[key]=e;}
slot('shock',2,'NICE CG84 (gastroenterite em menores de 5 anos):');slot('b',3,'Total 100 × P');slot('c',3,'100 × P em 6 h');slot('rch',4,'24 h; reavaliar');slot('ng',4,'Rápida por SNG');slot('nice',5,'EV após choque');slot('maintenance',6,'Acima de 20 kg');slot('gradual',6,'Taxa gradual =');slot('tig',6,'TIG =');slot('presentations',7,'NaCl equivalente');slot('mix',8,'Volume da base');slot('additives',9,'KCl, se prescrito');slot('pump',10,'Conferir: soma dos volumes');slot('glucose',11,'TIG =');slot('targets',11,'G10,0 + NaCl');slot('cases',12,'sem outros aportes');slot('exceptions',13,'Dados ausentes');slot('review',14,'Antes de encerrar');
function inputs(){const age=Hydration.parseAge($('age').value,$('age-unit').value);$('age').setAttribute('inputmode',$('age-unit').value==='complete'?'text':'decimal');$('age').setAttribute('placeholder',$('age-unit').value==='complete'?'Ex.: 1a 2m 3d':'Idade');const values={weight:n('weight'),ageMonths:age.ageMonths,ageLabel:age.label,priorWeight:n('prior'),deficitPct:n('deficit'),fraction:$('fraction').value===''?null:Number($('fraction').value),plan:$('plan').value,shock:$('shock').value,hours:n('hours'),sodium:n('sodium'),lossVolume:n('loss'),lossHours:n('loss-hours'),other:n('other'),bagVolume:n('bag'),targetGlucose:Number($('target-glucose').value),stockGlucose:Number($('stock-glucose').value),stockNa:Number($('stock-na').value),grade:$('grade').value,diarrhea:$('diarrhea').value,currentShock:$('current-shock').value,conscious:$('conscious').value,eyes:$('eyes').value,thirst:$('thirst').value,skin:$('skin').value,crt:$('crt').value,perfusion:$('perfusion').value,
 cause:$('cause').value,enteral:['ng-fast-confirmed','ng-fast-extended-confirmed'].includes($('enteral').value)?'ng':$('enteral').value,ngRapidConfirmed:['ng-fast-confirmed','ng-fast-extended-confirmed'].includes($('enteral').value),ngExtensionConfirmed:$('enteral').value==='ng-fast-extended-confirmed',special:$('special').value,renal:$('renal').value,senior:$('senior').value,method:$('method').value,history:$('history').value,priorBolus:n('bolus'),previousDeficit:n('previous-deficit'),historyLog:$('history-log').value,residualConfirmed:$('residual-confirmed').value,potassium:n('potassium'),glucose:n('glucose'),creatinine:n('creatinine'),urea:n('urea'),urine:n('urine'),urineHours:n('urine-hours'),ngRate:n('ng-rate'),ngLimit:n('ng-limit')};
 values.initialIndication=Object.hasOwn(Hydration.initialPlans,values.plan);values.invalidFields=[...document.querySelectorAll('#patient-data input[inputmode="decimal"]')].filter(e=>e.id!=='patient-age'&&e.value.trim()!==''&&n(e.id.replace('patient-',''))===null).map(e=>e.closest('label').textContent.trim());if($('age').value.trim()&&!age.valid)values.invalidFields.push(age.error);return values;}

function renderCReference(x,r){
 const valid=!(Hydration.patientInputError?Hydration.patientInputError(x.weight,x.ageMonths):Hydration.patientWeightIssue(x.weight,x.ageMonths))&&Hydration.withinImciAge(x.ageMonths);
 for(const id of ['oms-c-total-infant','oms-c-total-child']){const e=document.getElementById(id);if(e)e.textContent=valid?' · '+f(100*x.weight)+' mL nominais':'';}
 if(!valid){slots.c.innerHTML=rx('OMS C — CÁLCULO DE REFERÊNCIA',[(x.currentShock==='yes'?'Choque: estabilização imediata; não aguardar preenchimento. ':'')+(Number.isFinite(x.ageMonths)&&!Hydration.withinImciAge(x.ageMonths)?'Fora da faixa dos planos OMS/IMCI deste módulo. Avaliar individualmente.':'Informe peso válido e idade entre 2 e 59 meses para calcular os volumes nominais.')],'A tabela é uma referência estática. Neonatos exigem protocolo próprio.')+'<details class="rx-pending"><summary>Informações complementares</summary>Indicação: diarreia com desidratação grave; confirmar perfusão e líquidos prévios antes de prescrever.</details>';return;}
 const firstHours=x.ageMonths<12?1:0.5,secondHours=x.ageMonths<12?5:2.5;
 const eligible=!!r.valid&&!!r.eligibility?.c?.eligible;
 if(eligible)return;
 const alerts=[];
 if(x.conscious==='lethargic'||x.perfusion==='abnormal'||x.crt==='veryDelayed')alerts.push('Alteração de consciência/perfusão: avaliação imediata antes de aplicar a referência.');
 if(x.currentShock==='yes')alerts.push('Choque: estabilização e reavaliação imediatas; não aguardar campos ou exames.');
 if(x.special==='yes'||x.renal==='abnormal')alerts.push('Condição especial/renal: não usar automaticamente este esquema.');
 if((x.priorBolus||0)>0||(x.previousDeficit||0)>0)alerts.push('Já recebeu líquidos: estes volumes NÃO são saldo a infundir; conciliar antes de qualquer prescrição.');
 if((x.sodium!=null&&(x.sodium<135||x.sodium>145))||(x.potassium!=null&&(x.potassium<3.5||x.potassium>5.5))||(x.glucose!=null&&(x.glucose<70||x.glucose>200)))alerts.push('Exame alterado conhecido: plano individualizado, não aplicar o esquema geral.');
 if(x.diarrhea==='no'||(x.grade&&x.grade!=='severe'))alerts.push('Indicação do Plano C não confirmada para o quadro informado.');
 const reasons=r.valid?r.eligibility.c.reasons:[r.reason];
 slots.c.innerHTML=(alerts.length?rx('ALERTAS CLÍNICOS',alerts):'')+rx('OMS C — CÁLCULO DE REFERÊNCIA, NÃO PRESCRIÇÃO',[
 'Total nominal: '+f(100*x.weight)+' mL (100 mL/kg).',
 '1ª etapa nominal: '+f(30*x.weight)+' mL em '+f(firstHours)+' h → '+f(30*x.weight/firstHours)+' mL/h.',
 '2ª etapa nominal: '+f(70*x.weight)+' mL em '+f(secondHours)+' h → '+f(70*x.weight/secondHours)+' mL/h.'
 ],'Referência para diarreia com desidratação grave. Confirmar indicação, perfusão e líquidos prévios; reavaliar antes da 2ª etapa. Sem liberação para copiar plano ou programar bomba.')+'<details class="rx-pending"><summary>Informações complementares</summary>'+rx('ANTES DE PRESCREVER',reasons,'Dados ausentes não impedem esta aritmética; contraindicações e critérios clínicos continuam essenciais à indicação.')+'</details>';
}

function initialDraftLines(x,r){
 const d=r.initialDraft;
 const title=d.protocol+' '+d.plan.toUpperCase()+' · Rascunho inicial · '+f(x.weight,3)+' kg · '+ageLabel(x);
 if(d.plan==='a')return [title,'SRO VO: '+d.perStoolMin+'–'+d.perStoolMax+' mL por evacuação líquida.','Pequenos goles. Se vomitar, pausar 10 min e retomar devagar. Preparar conforme rótulo.',d.review];
 if(d.range)return [title,'SRO VO: '+f(d.range.min)+'–'+f(d.range.max)+' mL em '+d.range.minHours+'–'+d.range.maxHours+' h (50–100 mL/kg; média de referência: '+f(d.range.target)+' mL, 75 mL/kg).',d.review+' Perdas à parte.'];
 if(!d.staged){const z=d.stages[0];return [title,'SRO VO: '+f(z.volume)+' mL em '+f(z.hours)+' h (média '+f(z.rate)+' mL/h, nunca EV).',f(z.volume/x.weight)+' mL/kg · '+f(z.rate/x.weight)+' mL/kg/h. Média para fracionar a oferta, sem programação de bomba.',d.review+' Perdas à parte.'];}
 const total=d.stages.reduce((t,z)=>({volume:t.volume+z.volume,hours:t.hours+z.hours}),{volume:0,hours:0});
 return [title,'Antes de usar este rascunho: confirme ausência de choque, de condições com protocolo próprio e de reidratação prévia. Se houver choque ou dúvida, não use este rascunho; avalie imediatamente e siga o protocolo aplicável.',d.fluid+': '+f(total.volume)+' mL em '+f(total.hours)+' h no total.',...stageLines(Hydration.infusionMetrics(x.weight,{...d,draft:true})),d.review,...(d.adjunctSroRate==null?[]:['Se VO segura: SRO VO ≈ '+f(d.adjunctSroRate)+' mL/h (5 mL/kg/h), à parte no balanço.']),'Total EV sem manutenção ou perdas. Rascunho inicial, sem liberação de programação da bomba.',...sanitary('iv')];
}
function renderInitialDraft(x,r){
 if(x.initialIndication!==true)return;
 const key=Hydration.initialPlans[x.plan]==='c'?'c':'b';
 if(r.initialDraft){const lines=initialDraftLines(x,r);$('plan-summary').innerHTML=rx(lines[0],lines.slice(1));slots[key].innerHTML=rx(lines[0],lines.slice(1));slots.pump.innerHTML=rx('BOMBA NÃO LIBERADA',['Rascunho, não programação.']);}
 else if(r.initialDraftPending?.length){$('plan-summary').innerHTML=rx('REAVALIAR',r.initialDraftPending,'Cópia indisponível.');if(key==='b')slots.b.innerHTML=rx('ALERTAS CLÍNICOS',r.initialDraftPending);}
}

function render(){const x=inputs();const assessment=Hydration.assess(Hydration.patientWeightIssue(x.weight,x.ageMonths)?{...x,priorWeight:null}:x);let r=Hydration.calculateForPatient(x);
 const names={none:'Sem desidratação',mild:'Desidratação leve',moderate:'Desidratação moderada',severe:'Desidratação grave'};
 const evalLines=[assessment.grade?names[assessment.grade]+' — '+assessment.source+'.':'Leve/moderada/grave ainda não definidas: registre o parecer médico ou pesos confiáveis.'];
 if(assessment.measured!==null)evalLines.push('Perda ponderal medida: '+f(assessment.measured)+'% ('+names[assessment.measuredGrade]+').');
 if(x.diarrhea==='yes'&&Number.isFinite(x.ageMonths)&&!Hydration.withinImciAge(x.ageMonths))evalLines.push('A classificação operacional OMS/IMCI e os planos A/B/C deste módulo são apresentados de 2 a 59 meses.');
 if(Hydration.withinImciAge(x.ageMonths)&&assessment.who)evalLines.push('OMS para diarreia: '+({none:'sem sinais suficientes para alguma/grave; Plano A se avaliação confirmar',some:'alguma desidratação; Plano B se elegível',severe:'desidratação grave; Plano C se elegível',indeterminate:'sinal grave isolado ou sinais discordantes; reavaliar a classificação'})[assessment.who]+'.');
 if(Hydration.withinImciAge(x.ageMonths)&&!assessment.grade&&assessment.who==='some')evalLines.push('A classe OMS “alguma desidratação” não distingue leve de moderada.');
 if(Hydration.withinImciAge(x.ageMonths)&&!assessment.who&&x.diarrhea==='yes')evalLines.push('OMS: exame incompleto; preencher estado geral, olhos, sede e prega.');
 if(assessment.conflict)evalLines.push('Divergência entre parecer, peso e/ou sinais: reavaliar; programação automática suspensa até conciliar os dados.');
 if(assessment.redFlags)evalLines.push('Sinal de alarme de perfusão, consciência ou via oral: avaliação imediata; não iniciar plano gradual/enteral automático.');
 if(x.currentShock==='yes')evalLines.push('Choque atual: estabilização e reavaliação antes do plano de reidratação.');
 if(x.currentShock==='')evalLines.push('Confirme perfusão atual antes de fechar uma programação.');
 document.getElementById('assessment-result').innerHTML=rx('CLASSIFICAÇÃO E PRÓXIMO PASSO',evalLines,'O parecer médico tem prioridade, mas sinais discordantes devem ser conciliados. Sinais ausentes não foram presumidos. Fontes complementares: OMS e RCH, listadas abaixo.');

 if(x.priorWeight!==null&&x.priorWeight<x.weight){r={valid:false,reason:'Peso anterior menor que o atual: rever pesos e balanço antes de estimar déficit.'};}
 // R2: déficit >20% não invalida mais o cálculo; o motor devolve o alerta.
 if($('other').value.trim()!==''&&x.other===null){r={valid:false,reason:'Informe outros aportes em mL/h com valor válido (zero se ausentes).'};}
 for(const k of ['prior','deficit','hours','sodium','loss','loss-hours','bag']){if($(k).value.trim()!==''&&n(k)===null)r={valid:false,reason:'Há um valor inválido nos campos complementares. Corrija para atualizar os resultados.'};}
 showAlerts(r.valid?r.alerts:[]);
 if(!r.valid){const urgent=x.currentShock==='yes'?'Choque atual: estabilização e reavaliação imediatas. Não aguardar correção dos campos ou exames.':assessment.redFlags?'Sinal de alarme: avaliação imediata. Não aguardar correção dos campos.':null;$('plan-summary').innerHTML=rx('RESULTADO DO PACIENTE',[...(urgent?[urgent]:[]),r.reason],'Nenhum volume liberado para programação.');$('status').textContent=r.reason;Object.values(slots).forEach(e=>e.innerHTML='<span class="rx-empty">'+r.reason+'</span>');if(urgent){
 const references=r.weightReview&&x.currentShock==='yes'&&x.special==='no'&&x.renal!=='abnormal'
  ?[...(x.ageMonths<60&&x.cause==='ge'?['NICE CG84']:[]),...(x.ageMonths<192?['NICE NG29']:[]),'RCH']:[];
 slots.shock.innerHTML=rx('PRIORIDADE CLÍNICA',[urgent,r.reason,
  ...(references.length?['Consulte a equipe e os protocolos aplicáveis ('+references.join(', ')+'). Confirme o peso antes de calcular os volumes.']:[])],
  'Cálculos suspensos. A avaliação clínica não deve esperar.');
}renderCReference(x,r);updateState(x,r);syncSN(x);return;}
 const context=f(r.w,3)+' kg · '+ageLabel(x);const fraction=x.fraction===null?'não escolhida':f(x.fraction*100);const high=r.maintenanceReview?'Peso >50 kg: conferir meta basal e peso ideal quando pertinente; o peso isolado não impede TRO. ':'';
 const ivNote=!r.ivNormalNa?'Plano EV condicional: informar/rever sódio e estado clínico antes de fechar a prescrição. ':'Cálculo EV condicionado à avaliação clínica e demais exames. ';
 $('status').textContent=context+' · plano: '+({a:'OMS A',b:'OMS B',c:'OMS C',msA:'MS/SUS A',msB:'MS/SUS B',msC:'MS/SUS C',rch:'RCH EV',ngFast:'RCH SNG rápida',ngSlow:'RCH SNG lenta',niceOral:'NICE CG84 enteral',niceIV:'NICE CG84 EV'}[x.plan]||'não selecionado')+((x.initialIndication||x.plan==='ngFast')?'':x.fraction===null?' · fração de manutenção a definir':' · fração de manutenção '+fraction+'%')+' · protocolos alternativos; não somar. '+high;
 slots.b.innerHTML=Hydration.withinImciAge(r.a)?rx('OMS — ALTERNATIVAS A/B',[
 'Plano B, se alguma desidratação OMS: SRO '+f(r.b.volume)+' mL por VO/SNG em 4 h (média '+f(r.b.rate)+' mL/h).',
 'Plano A, após cada evacuação: '+(r.a<24?'SRO 50–100 mL.':'SRO 100–200 mL.')
 ],'Plano B: 75 × '+f(r.w,3)+' = '+f(r.b.volume)+' mL. Confirmar classificação OMS, tolerância e registrar perdas novas à parte.'):rx('OMS/IMCI — FAIXA ETÁRIA',['Planos A/B/C neste módulo: 2 a 59 meses. Fora dessa faixa, individualizar.']);
 slots.c.innerHTML=rx('OMS C — SE DIARREIA COM DESIDRATAÇÃO GRAVE',[
 '1ª etapa: Ringer lactato '+f(r.c.first)+' mL EV em '+f(r.c.firstHours)+' h → '+f(r.c.firstRate)+' mL/h.',
 '2ª etapa: Ringer lactato '+f(r.c.second)+' mL EV em '+f(r.c.secondHours)+' h → '+f(r.c.secondRate)+' mL/h.',
 'Total: '+f(r.c.total)+' mL em '+f(r.c.firstHours+r.c.secondHours)+' h. SF 0,9% se RL indisponível.',
 'SRO assim que puder beber: cerca de '+f(5*r.w)+' mL/h, contabilizada e ajustada à resposta.'
 ],'Confirmar relação dos bolus prévios com a primeira etapa; não somar outra manutenção ou déficit completo. Reavaliar inicialmente a cada 15–30 min.');
 const deficitNote=x.priorWeight!==null?'Déficit pelos dois pesos = ('+f(x.priorWeight,3)+' − '+f(r.w,3)+') × 1.000 = '+f(r.deficit)+' mL ('+f(r.residualPct)+'%).':'Déficit estimado = '+f(r.w,3)+' × '+f(x.deficitPct)+' × 10 = '+f(r.deficit)+' mL.';
 slots.rch.innerHTML=r.w<4?rx('RCH EV',['Peso <4 kg: avaliação pediátrica antes de fechar volume e taxa.']):r.rch?rx('RCH EV — CÁLCULO CONDICIONAL',[
 'Déficit residual: '+f(r.deficit)+' mL; parcela das primeiras 24 h: '+f(r.rch.deficit)+' mL → '+f(r.rch.deficitRate)+' mL/h.',
 'Manutenção escolhida, peso de referência '+f(r.rch.referenceWeight,3)+' kg: '+f(r.rch.maintenanceDaily)+' mL/24 h → '+f(r.rch.maintenanceRate)+' mL/h.',
 r.other>r.rch.maintenanceRate?'Outros aportes superam a manutenção basal: rever distribuição; não reduzir automaticamente o déficit.':high?'Total teórico basal + déficit: '+f(r.rch.total)+' mL/24 h ('+f(r.rch.rate)+' mL/h).':'NaCl 0,9% + G5 pronto, se escolhido: '+f(r.rch.total)+' mL em 24 h → '+f(r.rch.rate)+' mL/h; perdas à parte.',
 ...(r.loss!==null&&r.rch.rate>=0?['Perdas separadas: '+f(x.lossVolume)+' mL em '+f(x.lossHours)+' h → '+f(r.loss)+' mL/h; aporte total durante essa janela: '+f(r.rch.withLoss)+' mL/h.']:[])
 ],deficitNote+' '+ivNote+high+'Outros aportes basais descontados: '+f(r.other)+' mL/h. Não se aplica a disnatremias ou condições especiais sem protocolo próprio.'):rx('RCH EV',['Preencha peso anterior ou déficit residual (%) para calcular a parcela de reidratação.'],ivNote);
 slots.ng.innerHTML=rx('RCH — SNG, ALTERNATIVAS CONDICIONAIS',[
 ...(r.a>=6?['Rápida, se elegível: SRO '+f(r.ngFast.low)+'–'+f(r.ngFast.high)+' mL/h por 4 h (total '+f(r.ngFast.volumeLow)+'–'+f(r.ngFast.volumeHigh)+' mL).']:['SNG rápida: lactente <6 meses exige avaliação pediátrica; sem taxa automática.']),
 ...(r.ngSlow?['Lenta, se escolhida: SRO '+f(r.ngSlow.deficit)+' mL em 6 h → '+f(r.ngSlow.rate)+' mL/h; depois, se indicado, necessidade basal '+f(r.ngSlow.maintenance)+' mL nas 18 h seguintes → '+f(r.ngSlow.maintenanceRate)+' mL/h.']:['SNG lenta: informe déficit residual para calcular.'])
 ],'Reidratação enteral; não é taxa EV. Confirmar elegibilidade, posição da sonda e tolerância. '+high);
 slots.nice.innerHTML=r.a>=60?rx('NICE CG84',['Idade ≥5 anos: fora da população do CG84; os esquemas CG84 não são calculados.']):rx('NICE CG84 — VIA ORAL OU EV',[
 ...(r.other>r.niceM?['Outros aportes superam a manutenção: rever volume basal antes do plano oral.']:['SRO por VO/SNG: déficit '+f(r.niceOral.deficit)+' mL + basal correspondente '+f(r.niceOral.maintenance)+' mL = '+f(r.niceOral.volume)+' mL em 4 h → '+f(r.niceOral.rate)+' mL/h.']),
 ...(r.niceIV?[r.other>r.niceM?'Aportes superam a manutenção basal: rever distribuição; não reduzir automaticamente o déficit.':'EV, se indicado: déficit '+f(r.niceIV.deficit)+' mL em '+f(x.hours)+' h + manutenção '+f(r.niceM*x.hours)+' mL − outros aportes '+f(r.other*x.hours)+' mL = '+f(r.niceIV.total)+' mL → '+f(r.niceIV.rate)+' mL/h, antes das perdas.']:['EV sem choque: déficit '+f(50*r.w)+' mL; após choque tratado: '+f(100*r.w)+' mL. Preencha choque inicial e prazo (h) para obter o esquema EV.']),
 'Após reidratação, se maior risco: considerar SRO '+f(5*r.w)+' mL após evacuação aquosa volumosa.'
 ],ivNote+high+'Solução EV isotônica conforme necessidade de glicose. Na >145: avaliação especializada, déficit geralmente em 48 h; não usar prazo automático.');
 slots.maintenance.innerHTML=rx('MANUTENÇÃO — HOLLIDAY–SEGAR DIÁRIO',[
 'Referência teórica 100%: '+f(r.daily)+' mL/24 h → '+f(r.daily/24)+' mL/h.',
 'Fração escolhida '+fraction+'%: '+f(r.daily*x.fraction)+' mL/24 h → '+f(r.niceM)+' mL/h; descontar os aportes basais simultâneos.'
 ],high+'Método diário ÷24, não regra aproximada 4–2–1. Manutenção não inclui déficit e perdas; não somar ao Plano C.');
 slots.gradual.innerHTML=rx('DÉFICIT E PERDAS',[
 r.deficit!==null?deficitNote:'Déficit ainda não informado: preencha peso anterior ou percentual residual.',
 r.loss!==null?'Reposição de perdas medidas: '+f(x.lossVolume)+' mL ÷ '+f(x.lossHours)+' h = '+f(r.loss)+' mL/h, apenas por '+f(x.lossHours)+' h.':'Para novas perdas: preencha volume medido (mL) e prazo (h); não presumir zero.',
 'Outros aportes basais a descontar: '+f(r.other)+' mL/h.'
 ],'Perdas por SRO se enteral; se EV, composição conforme avaliação. K somente com indicação explícita, K sérico, diurese e função renal conhecidos.');
 const glucoseRate=r.pump&&!r.pump.staged&&!r.pump.enteral?r.pump.rate:null;
 slots.tig.innerHTML=rx('TIG',glucoseRate!==null?['Se a parcela EV de '+f(glucoseRate)+' mL/h contiver G5: TIG = 50 × '+f(glucoseRate)+' ÷ ('+f(r.w,3)+' × 60) = '+f(50*glucoseRate/r.w/60)+' mg/kg/min.']:['G5: TIG = 50 × taxa da parcela com glicose (mL/h) ÷ '+f(r.w*60)+' = mg/kg/min. Selecione plano EV elegível para obter valor.'],'Perdas em solução sem glicose não entram no numerador.');
 const composition=()=>!r.pump||r.pump.enteral||r.pump.staged?rx('PREPARO NÃO LIBERADO',['Escolha um plano EV gradual elegível antes de calcular componentes.'],'Preferir bolsa industrializada. Fórmulas de referência não autorizam preparo.'):r.mix?rx('PREPARO MATEMÁTICO — VOLUME FINAL EXATO',[
 'Alvo: '+f(r.mix.volume)+' mL FINAIS de NaCl 0,9% + G'+f(x.targetGlucose)+'%, sem K.',
 'SF 0,9%: '+f(r.mix.base,3)+' mL + glicose '+f(x.stockGlucose)+'%: '+f(r.mix.glucose,3)+' mL + NaCl '+f(x.stockNa)+'%: '+f(r.mix.sodium,3)+' mL.',
 'Conferência: NaCl '+f(r.mix.volume*9)+' mg e glicose '+f(r.mix.volume*x.targetGlucose*10)+' mg em '+f(r.mix.volume)+' mL.',...sanitary('preparation',x.stockNa)
 ],'O alvo de preparo é independente da escolha do protocolo e não muda a solução indicada nele. Preferir bolsa industrializada; estes são volumes finais incluindo aditivos, para preparo pela farmácia. Valores com 3 casas são referências aritméticas; arredondamento, assepsia, compatibilidade e prazo precisam ser conferidos. Não é expansão com NaCl concentrado.'):rx('PREPARO',['Combinação de estoque e alvo não realizável com estes três componentes; reveja as concentrações ou o volume final.']);
 slots.presentations.innerHTML=rx('APRESENTAÇÕES',['Confira o rótulo e as concentrações escolhidas nos campos.',...sanitary('preparation',x.stockNa)],'<a href="#s8">Ver único cálculo de preparo na seção 8 ↓</a>');slots.mix.innerHTML=composition();
 slots.additives.innerHTML=rx('KCl E OUTROS ADITIVOS',['KCl não incluído nos volumes calculados: exige dose prescrita, concentração do rótulo, K sérico, diurese e função renal.'],'Não adicionar concentrados sobre a bolsa calculada sem refazer volume final e concentrações. Exemplos fixos do PDF permanecem exemplos, não doses individualizadas.');
 const pump=r.pump;
 slots.pump.innerHTML=pump?pump.staged?rx('BOMBA — PLANO C ESCOLHIDO',pump.stages.map((z,i)=>'Etapa '+(i+1)+': volume a infundir '+f(z.volume)+' mL; taxa '+f(z.rate)+' mL/h; duração '+f(z.hours)+' h.'),'Não programar a soma em taxa única. Limite de volume e reavaliação por etapa.'):rx('PLANO ESCOLHIDO — PROGRAMAÇÃO',[
 pump.fluid+': '+f(pump.volume)+' mL em '+f(pump.hours)+' h → '+f(pump.rate)+' mL/h.',
 ...(x.bagVolume>0&&pump.rate>0&&!pump.enteral?['Bolsa de '+f(x.bagVolume)+' mL: '+Math.floor(pump.volume/x.bagVolume)+' bolsa(s) completa(s)'+(pump.volume%x.bagVolume>0.00001?' + última com '+f(pump.volume%x.bagVolume)+' mL.':'.'),
 'Cada bolsa completa: '+f(x.bagVolume/pump.rate)+' h'+(pump.volume%x.bagVolume>0.00001?'; última: '+f((pump.volume%x.bagVolume)/pump.rate)+' h.':'.')]:[])
 ],'Reversa: '+f(pump.rate)+' × '+f(pump.hours)+' ≈ '+f(pump.volume)+' mL (arredondamento de exibição). '+(pump.enteral?'Taxa média ENTERAL; não programar EV.':'Perdas em programação própria; não somar a mesma parcela duas vezes.')):rx('BOMBA',[r.planPending||'Selecione um protocolo e complete os dados correspondentes para calcular a programação.'],'NICE EV: idade <5 anos, choque inicial e prazo; RCH: déficit residual; EV geral: Na avaliado e limites basais individualizados.');
 slots.glucose.innerHTML=rx('TIG — TAXA EV DO PLANO ESCOLHIDO',glucoseRate!==null?[2.5,5,10].map(g=>'Se G'+f(g)+'% a '+f(glucoseRate)+' mL/h: '+f(g*10*glucoseRate/r.w/60)+' mg/kg/min.'):['Selecione um plano EV elegível para calcular a TIG na taxa deste paciente.'],'Concentrações alternativas para comparação, não autorização para trocar a solução. Não inclui perdas em solução sem glicose.');
 slots.targets.innerHTML=rx('ALVO DE PREPARO',['A composição completa está na seção 8. Não somar os exemplos de concentrações.']);
 slots.cases.innerHTML=rx('PARA O PESO INFORMADO',['Os casos abaixo continuam fictícios (10 kg). Para '+f(r.w,3)+' kg, consulte os resultados em vermelho nas seções de cada protocolo.'],'Não misturar os valores dos exemplos fixos com o plano individualizado.');
 slots.exceptions.innerHTML=rx('DADOS PENDENTES',[
 !r.ivNormalNa?(x.sodium===null?'Sódio não informado: plano EV ainda condicional.':x.sodium>145?'Hipernatremia: não fechar plano EV geral; avaliação especializada e ritmo conforme tendência do Na.':'Sódio fora da faixa usual: plano específico e monitorização antes de fechar EV.'):'Sódio '+f(x.sodium)+' mmol/L: conferir demais exames, perfusão e balanço.',
 r.deficit===null?'Déficit residual não informado.':'Déficit residual informado: '+f(r.deficit)+' mL.',
 r.loss===null?'Novas perdas não definidas: informar medida e prazo.':'Perdas programadas apenas pela janela informada.',
 'Neonatos, prematuridade, CAD, desnutrição grave, cardiopatia, doença renal/hepática, queimaduras e sobrecarga exigem estratégia própria.'
 ]);
 slots.review.innerHTML=rx('CHECAGEM FINAL',[pump?'Confira solução, via, volume e taxa do plano selecionado acima; registrar início e revisão.':'Ainda não há plano selecionado completo para prescrever.','Reavaliar perfusão, peso, aceitação, diurese, perdas, eletrólitos e glicemia; encerrar a parcela do déficit corrigido.']);
 applyProtocolView(x,r,assessment);
 updateState(x,r);
 renderCReference(x,r);
 renderInitialDraft(x,r);
 syncSN(x);
}

function applyProtocolView(x,r,a){
 const pending=k=>rx('APLICABILIDADE — '+({a:'OMS A',b:'OMS B',c:'OMS C',rch:'RCH EV',ngFast:'RCH SNG rápida',ngSlow:'RCH SNG lenta',niceOral:'NICE oral',niceIV:'NICE EV'})[k],r.eligibility[k].reasons,'Reavaliar os critérios clínicos ou completar os dados indicados. As fórmulas de referência permanecem disponíveis; limites do software estão identificados quando aplicáveis.');
 const ok=k=>r.eligibility[k].eligible;
 const safe=(k,html)=>ok(k)?html:k===x.plan?pending(k):'<details class="rx-pending"><summary>Protocolo alternativo: '+r.eligibility[k].reasons.length+' critério(s) não atendido(s). Ver motivos</summary>'+pending(k)+'</details>';
 const losses=r.loss!==null?'Perdas novas: '+f(x.lossVolume)+' mL'+(x.lossVolume>0?' ('+f(x.lossVolume/r.w)+' mL/kg) em '+f(x.lossHours)+' h → '+f(r.loss)+' mL/h ('+f(r.loss/r.w)+' mL/kg/h), depois ENCERRAR esta parcela.':'; sem reposição adicional.'):'Perdas ainda não medidas: não incluídas neste plano inicial; medir e reavaliar.';
 const maintMethod=r.method==='421'?'4–2–1, basal com teto usual de 100 mL/h':'Holliday–Segar diário ÷ 24, com máximo basal usual RCH';
 slots.b.innerHTML=safe('b',rx('OMS B — APLICÁVEL',[
  'SRO '+f(r.b.volume)+' mL em 4 h → média ENTERAL '+f(r.b.rate)+' mL/h (75 mL/kg).',
  'Manter aleitamento; reavaliar em 4 h e antes se piorar. '+losses
 ],'Dar pequenas porções frequentes. Não somar outra manutenção completa ao Plano B. Preparo do sachê conforme rótulo.'));
 if(Hydration.withinImciAge(r.a)&&a.who==='none'&&!r.commonPending.length&&!a.redFlags&&['oral','ng'].includes(x.enteral)&&(!a.grade||a.grade==='none'))slots.b.innerHTML=rx('OMS A — SEM DESIDRATAÇÃO',[
 'Manter aleitamento/alimentação e oferecer SRO após evacuações: '+(r.a<24?'50–100 mL.':'100–200 mL.'),
 'Retornar se piora clínica, pouca urina, incapacidade de beber, prostração ou sangue nas fezes.'
 ]);
 slots.c.innerHTML=safe('c',rx('OMS C — APLICÁVEL, ETAPAS SEQUENCIAIS',[
 '1. Ringer lactato '+f(r.c.first)+' mL EV em '+f(r.c.firstHours)+' h → '+f(r.c.firstRate)+' mL/h.',
 '2. Após reavaliação: '+f(r.c.second)+' mL EV em '+f(r.c.secondHours)+' h → '+f(r.c.secondRate)+' mL/h.',
 'Total EV '+f(r.c.total)+' mL em '+f(r.c.firstHours+r.c.secondHours)+' h. SF 0,9% se RL indisponível.',
 'SRO apenas quando beber com segurança: cerca de '+f(5*r.w)+' mL/h; registrar no balanço e ajustar à resposta.'
 ],'Reavaliar frequentemente e antes da etapa 2; reclassificar ao final. Não acrescentar manutenção/novo déficit integral. Repetição da etapa inicial depende de avaliação do pulso e resposta, nunca automática.'));
 slots.rch.innerHTML=safe('rch',r.rch?rx('RCH EV — APLICÁVEL',[
 'Déficit residual '+f(r.deficit)+' mL; repor '+f(r.rch.deficit)+' mL nas primeiras 24 h → '+f(r.rch.deficitRate)+' mL/h.',
 'Manutenção '+maintMethod+', '+f((x.fraction??1)*100)+'%, peso de referência '+f(r.rch.referenceWeight,3)+' kg: '+f(r.rch.maintenanceDaily)+' mL/24 h → '+f(r.rch.maintenanceRate)+' mL/h.',
 'Descontar outros aportes BASAIS '+f(r.other)+' mL/h. Basal + déficit: '+f(r.rch.total)+' mL/24 h → '+f(r.rch.rate)+' mL/h.',
 'Déficit restante após 24 h: '+f(r.rch.remainingDeficit)+' mL — NÃO programado; reavaliar.',losses,
 ...(x.lossVolume>0?['Durante as primeiras '+f(Math.min(24,x.lossHours))+' h: aporte total '+f(r.rch.rate+r.loss)+' mL/h em parcelas próprias; basal/déficit continua '+f(r.rch.rate)+' mL/h até o prazo de 24 h.',...(x.lossHours>24?['Perdas ainda não repostas após 24 h: '+f(x.lossVolume-r.loss*24)+' mL; reavaliar.']:[])]:[])
 ],'Preferir NaCl 0,9% + G5 industrializado se indicada glicose. Reavaliar em até 6 h; eletrólitos/glicemia em 4–6 h se maior gravidade/perdas e ao menos diariamente em EV contínua. Bolus e líquidos já refletidos no déficit residual não são subtraídos novamente.'):'');
 let fast=safe('ngFast',rx('RCH SNG RÁPIDA — APLICÁVEL',[
 'SRO: alvo '+f(r.ngFast.volume)+' mL ('+f(x.ngRate)+' mL/kg/h × 4 h).',
 'Taxa ENTERAL '+f(r.ngFast.rate)+' mL/h, duração efetiva '+f(r.ngFast.hours)+' h; limite informado '+f(x.ngLimit)+' mL/h.',losses
 ],'Confirmar ausência de dor abdominal, infecção de vias aéreas inferiores, meningite, alteração eletrolítica importante ou comorbidade significativa antes do esquema rápido. Não usar SNG se choque, risco de aspiração, obstrução suspeita, trauma facial/base de crânio ou jejum indicado. Se a bomba limitar a taxa, o tempo só é prolongado após autorização clínica. Preservar o volume-alvo e reavaliar em 4 h e antes se piorar. Considerar glicemia/eletrólitos se suporte além de 4–6 h ou perdas importantes; não somar manutenção integral.'));
 let slow=safe('ngSlow',r.ngSlow?rx('RCH SNG LENTA — APLICÁVEL',[
 'Primeira etapa: SRO '+f(r.ngSlow.deficit)+' mL em 6 h → '+f(r.ngSlow.rate)+' mL/h.',
 'Ao final de 6 h: reavaliar. Necessidade diária de manutenção, se ainda indicada, pode ser distribuída nas próximas 18 h; essa etapa NÃO está programada automaticamente.',losses
 ,...(x.fraction!==null?['Referência para a etapa posterior: '+f(r.ngSlow.maintenance)+' mL em 18 h → '+f(r.ngSlow.maintenanceRate)+' mL/h. Método: '+(r.method==='daily'?'Holliday–Segar diário':'4–2–1 com teto basal RCH × 24 h')+', fração '+fractionLabel(x.fraction)+'. Exige nova decisão após reavaliar.']:['Fração de manutenção ainda não escolhida; sem taxa para a etapa posterior.'])
 ],'Confirmar posição/tolerância da sonda. Não adicionar simultaneamente a manutenção destinada à etapa posterior. A tabela RCH usa valores arredondados; esta saída aplica a fórmula identificada, sem arredondamento intermediário.'):'');
 slots.ng.innerHTML=fast+'<hr>'+slow;
 const niceOral=safe('niceOral',rx('NICE CG84 ENTERAL — APLICÁVEL',[
 (x.enteral==='ng'?'SRO por SNG':'SRO por via oral (VO)')+': déficit '+f(r.niceOral.deficit)+' mL + manutenção líquida '+f(r.niceOral.maintenance)+' mL = '+f(r.niceOral.volume)+' mL em 4 h → média ENTERAL '+f(r.niceOral.rate)+' mL/h.',
 'Manutenção adotada neste módulo: diário ÷ 24, '+f((x.fraction??1)*100)+'%; outros aportes basais descontados uma vez.',losses
 ],'Reavaliar durante o plano e ao final de 4 h. Após reidratação, em maior risco, considerar '+f(5*r.w)+' mL de SRO após evacuação aquosa volumosa. Não duplicar reposição medida e por episódio para a mesma perda.'));
 const niceIV=safe('niceIV',r.niceIV?rx('NICE CG84 EV — APLICÁVEL',[
 'Déficit '+f(r.niceIV.deficit)+' mL ('+(x.shock==='yes'?'100':'50')+' mL/kg) + manutenção '+f(r.niceM*x.hours)+' mL − outros aportes '+f(r.other*x.hours)+' mL.',
 'Total '+f(r.niceIV.total)+' mL em '+f(x.hours)+' h → '+f(r.niceIV.rate)+' mL/h, antes das perdas.',losses,
 ...(x.lossVolume>0?['Aporte total enquanto ambas as parcelas correm: '+f(r.niceIV.rate+r.loss)+' mL/h; encerrar cada parcela ao atingir seu próprio volume/prazo.']:[])
 ],'NaCl 0,9%, com G5 se indicada. Prazo escolhido pela equipe; CG84 não define 24 h para todos. Bolus do choque ficam registrados à parte e não são repetidos/descontados novamente. Reintroduzir SRO precocemente conforme tolerância.'):'');
 slots.nice.innerHTML=niceOral+'<hr>'+niceIV;
 slots.maintenance.innerHTML=rx('MANUTENÇÃO — MÉTODOS ALTERNATIVOS',[
 'Holliday–Segar diário: '+f(r.daily)+' mL/dia ÷ 24 = '+f(r.daily/24)+' mL/h.',
 '4–2–1 sem teto: '+f(Hydration.hourly421(r.w))+' mL/h. Basal RCH a 100% com teto usual: '+f(Hydration.rchMaintenance(r.w,'421'))+' mL/h = '+f(Hydration.rchMaintenance(r.w,'421')*24)+' mL/dia.',
 'RCH, tabelas EV e SNG: 100 mL/h = 2.400 mL em 24 h no basal de referência acima de 60 kg. A calculadora externa calcula só mL/h; 2.500 mL/dia aparece apenas na nota, não na saída.',
 'Método RCH: '+maintMethod+'; fração '+(x.fraction===null?'a definir':fractionLabel(x.fraction))+'. NICE usa diário ÷ 24, calculado independentemente. O NG29 abrange menores de 16 anos.',
 ...(x.fraction===null?[]:['Referência HH diário sem teto RCH, na fração escolhida: '+f(r.daily*x.fraction)+' mL/24 h → '+f(r.niceM)+' mL/h ('+f(r.niceM/r.w)+' mL/kg/h).',
 'RCH, método escolhido '+(r.method==='421'?'4–2–1':'Holliday–Segar diário ÷ 24')+', no peso atual, após fração: '+f(r.m*24)+' mL/24 h → '+f(r.m)+' mL/h ('+f(r.m/r.w)+' mL/kg/h). '+(r.rchCapApplied?'Teto usual aplicado ao basal antes da fração.':'Sem redução por teto basal neste peso e método.')])
 ],'66% exatos diferem de 2/3 (66,67%). A fração incide apenas sobre manutenção; déficit e perdas têm cálculo próprio. Restrição de 50–80% no NICE NG29 depende de risco de retenção de água/ADH; não é padrão para toda desidratação. Não somar os métodos. Nos dois métodos do ramo RCH, o máximo basal usual de 2.400 mL/24 h é aplicado antes da fração. Déficit, perdas e basal NICE têm cálculos próprios. Individualizar em obesidade ou necessidades especiais.');
 slots.gradual.innerHTML=rx('BALANÇO E PERDAS',[
 x.history==='none'?'Sem líquidos terapêuticos prévios, conforme informado.':x.history==='recorded'?'Bolus prévios '+f(x.priorBolus)+' mL; reidratação prévia '+f(x.previousDeficit)+' mL.':'Histórico de líquidos não informado.',
 r.deficit!==null?'Déficit residual calculado '+f(r.deficit)+' mL.':'Déficit residual ainda não definido.',losses,
 r.urineRate!==null?'Diurese '+f(r.urineRate)+' mL/kg/h no intervalo informado.':'Diurese numérica não informada; avaliação clínica renal permanece necessária.'
 ],'Perdas novas excluem o déficit já contabilizado. Não repor diurese habitual como perda gastrointestinal. Se VO/SNG: SRO; se EV: usualmente NaCl 0,9%, composição individualizada; K somente com prescrição e avaliação.');
 if(r.commonPending.length)slots.gradual.innerHTML=rx('BALANÇO — PENDÊNCIAS',r.commonPending);
 if(x.currentShock==='yes'){
   const urgent='Choque atual: estabilização e reavaliação imediatas. Não aguardar exames ou preencher mais campos.';
   if(x.special!=='no'||x.renal==='abnormal')slots.shock.innerHTML=rx('CHOQUE — PRIORIDADE IMEDIATA',[
     urgent,'Condição especial presente, suspeita ou ainda não esclarecida: a equipe deve individualizar a ressuscitação; nenhum volume é exibido.'
   ]);
   else slots.shock.innerHTML=rx('CHOQUE — PRIORIDADE IMEDIATA',[
     urgent,
     ...(r.a<60&&x.cause==='ge'?['NICE CG84 (gastroenterite em menores de 5 anos): SF 0,9% '+f(10*r.w)+' mL EV (10 mL/kg), rapidamente. Se persistir, uma segunda alíquota de 10 mL/kg e investigação de outras causas; considerar terapia intensiva pediátrica após a segunda se ainda em choque.']:[]),
     ...(r.a<192?['NICE NG29 (ressuscitação EV hospitalar, menores de 16 anos): cristaloide sem glicose, Na 131–154 mmol/L, 10 mL/kg em menos de 10 min; cardiopatia ou nefropatia pode exigir menor volume. Reavaliar; apoio especializado se forem necessários 40–60 mL/kg ou mais na ressuscitação inicial.']:[]),
     'RCH: SF 0,9% '+f(10*r.w)+'–'+f(20*r.w)+' mL por alíquota (10–20 mL/kg), com reavaliação imediata. Avaliação sênior a partir de 20 mL/kg; considerar suporte vasoativo a partir de 40 mL/kg.'
   ],'Protocolos alternativos: não somar alíquotas entre diretrizes nem repetir sem reavaliação. Não há programação de bomba para choque atual.');
 }else slots.shock.innerHTML=rx('PERFUSÃO',x.currentShock==='no'?['Perfusão declarada estável. Bolus não indicado automaticamente.']:['Avaliar perfusão antes do plano. Em choque, estabilização precede reidratação programada.']);
 slots.exceptions.innerHTML=rx('CRITÉRIOS DO PLANO ESCOLHIDO',x.initialIndication?(r.initialDraft?['Rascunho inicial disponível. Sem programação da bomba.']:(r.initialDraftPending||[r.planPending])):x.plan?(r.eligibility[x.plan]?.eligible?['Cálculo disponível para os dados informados. Conferir indicação e reavaliar durante o tratamento.',...(r.eligibility[x.plan]?.warnings||[]).filter(w=>!w.startsWith('Perdas ainda não medidas:'))]:r.eligibility[x.plan]?.reasons||['Plano não reconhecido.']):['Escolha um protocolo; os critérios de cada alternativa estão na respectiva seção.'],'TRO habitual não requer exames laboratoriais de rotina. Condições especiais, alterações conhecidas e necessidade de EV exigem avaliação proporcional. Limites operacionais do software não substituem diagnóstico clínico.');
 const pump=r.pump;
 if(pump){
 const metrics=r.metrics;
 slots.pump.innerHTML='<div class="rx-summary">'+metrics.stages.map((z,i)=>'<div class="rx-stage">'+(pump.staged?'<b>Etapa '+(i+1)+' · reavaliar antes de avançar</b>':'<b>'+(pump.enteral?'Via enteral · não EV':'Via intravenosa')+'</b>')+'<dl><div><dt>Volume · '+f(z.mlKg)+' mL/kg</dt><dd>'+f(z.volume)+' mL</dd></div><div><dt>'+(pump.enteral?'Média enteral':'Taxa')+' · '+f(z.mlKgH)+' mL/kg/h</dt><dd>'+f(z.rate)+' mL/h</dd></div><div><dt>Tempo</dt><dd>'+f(z.hours)+' h</dd></div></dl><small>Acumulado até esta etapa: '+f(z.cumulativeVolume)+' mL em '+f(z.cumulativeHours)+' h.</small></div>').join('')+'</div>'+rx('CONFERÊNCIA DO PLANO',[
 'Total programado: '+f(metrics.totalVolume)+' mL ('+f(metrics.totalMlKg)+' mL/kg) em '+f(metrics.totalHours)+' h; perdas adicionais à parte.',...dripLines(metrics)
 ],pump.enteral?'Oferta e equipamentos exclusivamente enterais.':'Gotas/min = mL/h × fator do equipo ÷ 60. Valores aproximados em gotas inteiras; confirmar fator no rótulo. Taxas baixas e infusões que exigem precisão devem usar bomba adequada.')+slots.pump.innerHTML;
 }
 if(pump){slots.pump.innerHTML+='<small>'+pump.review+' '+losses+'</small>';slots.pump.innerHTML+='<small>Conferência independente de volume, tempo e unidades: '+(r.checks.every(c=>c.ok)?'PASSOU':'FALHOU')+'. Valores exibidos arredondados; cálculo interno sem arredondamento intermediário.</small>';}
 $('plan-summary').innerHTML=pump?rx('RESULTADO DO PACIENTE — '+f(r.w,3)+' kg · '+ageLabel(x),[
 pump.fluid,
 ...stageLines(r.metrics),
 ...rchBreakdown(r,x),
 pump.enteral?'VIA ENTERAL. Não administrar EV.':'VIA INTRAVENOSA. Conferir indicação e solução.',
 ...(pump.enteral?[]:sanitary('iv')),
 losses,
 ...(r.eligibility[x.plan]?.warnings||[]).filter(w=>!w.startsWith('Perdas ainda não medidas:'))
 ],pump.review+' <a href="#s10">Ver conferência completa ↓</a>'):rx('PLANO AINDA NÃO DEFINIDO',x.plan?r.eligibility[x.plan]?.reasons||[r.planPending]:['Escolha o esquema e confirme os critérios clínicos. TRO habitual dispensa exames.'],'Resolva os itens acima. Exames ausentes não são normais. <a href="#patient-plan">Ir aos campos do plano</a>.');
 slots.review.innerHTML=rx('REAVALIAÇÃO E ENCERRAMENTO',[
 pump?pump.review:'Sem programação completa: resolver os critérios da diretriz escolhida.',
 'Interromper/rever diante de piora da perfusão, dispneia, edema, estertores, hepatomegalia, rebaixamento ou queda da diurese.',
 'Registrar início, volume efetivamente administrado, balanço e próxima avaliação. Encerrar déficit corrigido; retomar dieta/aleitamento e SRO conforme tolerância.'
 ]);
}

function syncSN(x){const frame=document.querySelector('#sintomaticos-sn iframe');if(!frame||!frame.contentDocument)return;const doc=frame.contentDocument,w=doc.getElementById('weight'),a=doc.getElementById('ageYears');if(w&&a){
 const valid=!(Hydration.patientInputError?Hydration.patientInputError(x.weight,x.ageMonths):Hydration.patientWeightIssue(x.weight,x.ageMonths));
 w.value=valid?x.weight:'';a.value=valid?x.ageMonths/12:'';w.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('input',{bubbles:true}));}}
const ngExtensionInputs=new Set(['patient-weight','patient-age','patient-age-unit','patient-ng-rate','patient-ng-limit']);
document.querySelectorAll('#patient-data input,#patient-data select').forEach(e=>{
 let previous=e.value;
 const refresh=()=>{
  const changed=e.value!==previous;
  previous=e.value;
  if(changed&&ngExtensionInputs.has(e.id)&&$('enteral').value==='ng-fast-extended-confirmed')$('enteral').value='ng-fast-confirmed';
  render();
 };
 e.addEventListener('input',refresh);e.addEventListener('change',refresh);
});
document.getElementById('print-patient').addEventListener('click',()=>{render();if(!lastState.valid||!(lastState.pump||lastState.initialDraft))return;document.body.classList.add('patient-print');window.print();});
window.HydrationUI={render,getState:()=>lastState,getPlanText:planText};
window.addEventListener('afterprint',()=>document.body.classList.remove('patient-print'));
const sn=document.querySelector('#sintomaticos-sn iframe');if(sn)sn.addEventListener('load',()=>syncSN(inputs()));render();
})();
