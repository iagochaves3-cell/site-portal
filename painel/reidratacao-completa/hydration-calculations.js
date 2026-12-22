(function(root){
'use strict';
const initialPlans=Object.freeze({a:'a',b:'b',c:'c',msA:'a',msB:'b',msC:'c'});
const positive=v=>Number.isFinite(v)&&v>0, nonnegative=v=>Number.isFinite(v)&&v>=0;
const maintenanceFractions=Object.freeze([0.5,0.66,2/3,0.75,0.8,1]);
function parseAge(value,unit='months'){
 const text=String(value??'').trim().toLowerCase();
 const invalid=error=>({valid:false,ageMonths:null,label:'',error});
 if(!text)return invalid('Informe a idade.');
 if(unit==='complete'){
  const match=text.match(/^(?:(\d+)\s*a\s*)?(?:(\d+)\s*m\s*)?(?:(\d+)\s*d\s*)?$/);
  if(!match||!match.slice(1).some(v=>v!==undefined))return invalid('Idade completa: use anos, meses e dias, por exemplo 1a 2m 3d.');
  const years=Number(match[1]||0),months=Number(match[2]||0),days=Number(match[3]||0);
  if(![years,months,days].every(Number.isSafeInteger)||months>11||days>30)return invalid('Idade completa: meses de 0 a 11 e dias de 0 a 30; normalize os anos e meses completos.');
  // The fraction orders completed months; it is not a conversion of calendar months into days.
  const ageMonths=years*12+months+days/31;
  const parts=[[years,'ano','anos'],[months,'mês','meses'],[days,'dia','dias']].filter(([v])=>v>0).map(([v,s,p])=>v+' '+(v===1?s:p));
  return {valid:true,ageMonths,years,months,days,label:parts.join(', ')||'0 dias',error:null};
 }
 if(!['months','years'].includes(unit)||!/^\d+(?:[.,]\d+)?$/.test(text))return invalid('Informe idade numérica válida ou selecione anos, meses e dias.');
 const number=Number(text.replace(',','.')),ageMonths=number*(unit==='years'?12:1);
 if(!Number.isFinite(ageMonths))return invalid('Idade fora do intervalo numérico.');
 return {valid:true,ageMonths,label:number.toLocaleString('pt-BR')+' '+(unit==='years'?(number===1?'ano':'anos'):(number===1?'mês':'meses')),error:null};
}
function infusionMetrics(weight,pump){
 const invalid=()=>({valid:false,stages:[],totalVolume:null,totalHours:null,totalMlKg:null,checks:[]});
 if(!positive(weight)||!pump)return invalid();
 const source=Array.isArray(pump.stages)&&pump.stages.length?pump.stages:[pump];
 if(!source.length||source.some(z=>![z.volume,z.rate].every(nonnegative)||!positive(z.hours)))return invalid();
 let totalVolume=0,totalHours=0;
 const checks=[],check=(name,l,r)=>checks.push({name,ok:Number.isFinite(l)&&Number.isFinite(r)&&Math.abs(l-r)<=1e-7*Math.max(1,Math.abs(l),Math.abs(r))});
 const stages=source.map((z,i)=>{
  totalVolume+=z.volume;totalHours+=z.hours;
  const mlKg=z.volume/weight,mlKgH=z.rate/weight;
  check('etapa '+(i+1)+': volume/taxa/tempo',z.volume,z.rate*z.hours);
  check('etapa '+(i+1)+': volume por kg reverso',z.volume,mlKg*weight);
  check('etapa '+(i+1)+': taxa por kg reversa',z.rate,mlKgH*weight);
  const drops=pump.enteral||pump.draft?[]:[10,15,20,60].map(factor=>{
   const perMin=z.rate*factor/60;check('etapa '+(i+1)+': equipo '+factor+' reverso',z.rate,perMin*60/factor);
   return {factor,perMin,rounded:Math.round(perMin)};
  });
  return {...z,label:source.length>1?'Etapa '+(i+1):'Etapa única',mlKg,mlKgH,cumulativeVolume:totalVolume,cumulativeHours:totalHours,drops};
 });
 return {valid:checks.every(c=>c.ok),stages,totalVolume,totalHours,totalMlKg:totalVolume/weight,checks};
}
function daily(w){return w<=10?w*100:w<=20?1000+(w-10)*50:1500+(w-20)*20;}
function hourly421(w){return Math.min(w,10)*4+Math.max(0,Math.min(w-10,10))*2+Math.max(0,w-20);}
function maintenance(w,method){return method==='421'?hourly421(w):daily(w)/24;}
// RCH's usual maximum applies to basal fluid before adjusting the fraction.
function rchMaintenance(w,method='421'){return Math.min(100,maintenance(w,method));}
function mix(v,g,gs,ns){
 if(![v,g,gs,ns].every(positive)||gs<=g||ns<=0.9)return null;
 const vg=v*g/gs,vn=9*vg/(ns*10-9),vs=v-vg-vn;
 if(vs<0)return null;
 return {base:vs,glucose:vg,sodium:vn,volume:v,glucoseFinal:g,sodiumFinal:0.9};
}
function assess(x){
 const severe=[x.conscious==='lethargic',x.eyes==='sunken',x.thirst==='poor',x.skin==='verySlow'].filter(Boolean).length;
 const some=[x.conscious==='restless',x.eyes==='sunken',x.thirst==='eager',x.skin==='slow'].filter(Boolean).length;
 const complete=[x.conscious,x.eyes,x.thirst,x.skin].every(Boolean);
 const isolatedDanger=x.conscious==='lethargic'||x.thirst==='poor'||x.skin==='verySlow';
 const who=x.diarrhea==='yes'?(severe>=2?'severe':isolatedDanger?'indeterminate':some>=2?'some':complete?'none':null):null;
 const measured=positive(x.priorWeight)&&positive(x.weight)&&x.priorWeight>=x.weight?(x.priorWeight-x.weight)/x.priorWeight*100:null;
 const measuredGrade=measured===null?null:measured<0.001?'none':measured<5?'mild':measured<10?'moderate':'severe';
 const grade=x.grade||measuredGrade||(who==='severe'?'severe':null);
 const redFlags=x.currentShock==='yes'||x.conscious==='lethargic'||x.thirst==='poor'||x.perfusion==='abnormal'||x.crt==='veryDelayed'||x.skin==='verySlow';
 const conflict=!!((x.grade&&measuredGrade&&x.grade!==measuredGrade)||(x.grade&&x.grade!=='severe'&&who==='severe')||(x.grade==='none'&&who==='some'));
 return {grade,who,measured,measuredGrade,source:x.grade?'parecer médico':measuredGrade?'perda ponderal medida':who==='severe'?'critérios OMS':'avaliação incompleta',severeSigns:severe,someSigns:some,redFlags,conflict,complete};
}
const withinImciAge=a=>Number.isFinite(a)&&a>=2&&a<60;
// Age/weight entry checks for the interactive application. This is a
// transcription guard, not a diagnostic rule or a dose adjustment.
// Use the existing initial-draft bounds under 5 and the conservative PPS
// screen (pediatric-input-safety.ts) for ages 5–18. Do not clamp inputs.
function earlyWeightMaximum(a){return a<6?10:a<12?15:a<24?20:30;}
function patientWeightIssue(w,a){
 if(!positive(w)||w>200)return 'Confira o peso em kg (positivo e até 200 kg).';
 if(!Number.isFinite(a)||a<1||a>216)return 'Confira a idade. O módulo geral atende de 1 mês até 18 anos. Fora dessa faixa, use avaliação específica.';
 if(Math.abs(w*1000-Math.round(w*1000))>1e-8)return 'Informe o peso medido em kg, com até três casas decimais (gramas). Confira a unidade.';
 const min=a<60?2:a<120?8:15;
 const max=a<60?earlyWeightMaximum(a):Math.min(200,40+(a-24)*160/192);
 if(w<min||w>max)return 'Confira peso, idade, unidade (kg) e separador decimal. Combinação fora da faixa de conferência automática. Se os dados estiverem corretos, individualize com a equipe. Não ajuste o peso para liberar o cálculo.';
 return '';
}
// Erros de entrada que impedem qualquer cálculo (peso não positivo, >200 kg ou com mais de 3 casas).
// A plausibilidade peso × idade de patientWeightIssue vira alerta (R1), nunca trava.
function patientInputError(w,a){
 if(!positive(w)||w>200)return 'Confira o peso em kg (positivo e até 200 kg).';
 if(Math.abs(w*1000-Math.round(w*1000))>1e-8)return 'Informe o peso medido em kg, com até três casas decimais (gramas). Confira a unidade.';
 return '';
}
function calculateForPatient(x){
 // Preserve explicit input errors, neonatal triage and age limits.
 if(x.invalidFields?.length||!positive(x.weight)||x.weight>200||!Number.isFinite(x.ageMonths)||x.ageMonths<1||x.ageMonths>216)return calculate(x);
 const hard=patientInputError(x.weight,x.ageMonths);
 if(hard)return {valid:false,pump:null,reason:hard,weightReview:true};
 const problem=patientWeightIssue(x.weight,x.ageMonths);
 if(x.priorWeight!=null&&(x.priorWeight>200||Math.abs(x.priorWeight*1000-Math.round(x.priorWeight*1000))>1e-8)){
  return {valid:false,pump:null,reason:'Confira o peso anterior em kg, até 200 kg e com no máximo três casas decimais.',weightReview:true};
 }
 const r=calculate(x);
 // R1: peso fora da faixa de conferência para a idade = alerta; o cálculo segue.
 if(problem){r.weightReview=true;if(r.valid)r.alerts=[{nivel:'aviso',texto:problem},...(r.alerts||[])];}
 return r;
}
// The arithmetic engine is retained for independent reference calculations.
function calculate(x){
 const w=x.weight,a=x.ageMonths;
 const invalid=reason=>({valid:false,reason,pump:null});
 // R2: idade fora da população e perdas >20% viram alertas (nunca travam). Ficam como erro só os campos inválidos e os pesos incoerentes.
 const alerts=[],warn=texto=>alerts.push({nivel:'aviso',texto});
 if(x.invalidFields?.length)return invalid('Corrija valores inválidos: '+x.invalidFields.join(', ')+'.');
 if(!positive(w)||w>200||!Number.isFinite(a)||a<0)return invalid('Preencha idade e peso válidos (peso até 200 kg neste módulo).');
 if(a<1)warn('Menor de 1 mês: este calculador geral exige avaliação específica com dias de vida, idade gestacional, diurese, Na e glicemia. Neonatos (até 28 dias) têm protocolo próprio.');
 if(a>216)warn('Idade fora da população pediátrica deste guia (até 18 anos).');
 if(a<12&&w>50)warn('Peso acima de 50 kg em menor de 1 ano: confira idade, unidade e separador decimal. Combinação fora do escopo operacional; não é um teto clínico de fluidos.');
 for(const k of ['priorWeight','deficitPct','fraction','hours','sodium','potassium','glucose','creatinine','urea','lossVolume','lossHours','other','priorBolus','previousDeficit','urine','urineHours','ngRate','ngLimit'])if(x[k]!=null&&!nonnegative(x[k]))return invalid('Valor inválido: '+k+'.');
 if(x.priorWeight!=null&&(!positive(x.priorWeight)||x.priorWeight<w))return invalid('Peso anterior inválido ou menor que o atual: rever pesos e balanço.');
 if(x.deficitPct>20)warn('Déficit >20%: conferir dados e avaliação especializada.');
 if(x.fraction!=null&&!maintenanceFractions.includes(x.fraction))return invalid('Escolha uma fração de manutenção disponível.');
 if(x.method&&!['daily','421'].includes(x.method))return invalid('Método de manutenção inválido.');
 if(x.lossVolume>0&&!positive(x.lossHours))return invalid('Perdas positivas exigem prazo de reposição maior que zero.');
 // The selected protocol handles its own duration and equipment constraints.
 
 
 if((x.urine!=null||x.urineHours!=null)&&(!nonnegative(x.urine)||!positive(x.urineHours)))return invalid('Diurese: informar volume e intervalo maior que zero.');
 const method=x.method||'421';
 const d=daily(w),fraction=x.fraction??1,m=rchMaintenance(w,method)*fraction,niceM=d*fraction/24;
 const deficit=positive(x.priorWeight)?(x.priorWeight-w)*1000:nonnegative(x.deficitPct)?w*x.deficitPct*10:null;
 const residualPct=positive(x.priorWeight)?(x.priorWeight-w)/x.priorWeight*100:x.deficitPct;
 if(residualPct>20&&!(x.deficitPct>20))warn('Perda ponderal >20%: verificar peso e avaliação especializada.');
 if(positive(x.priorWeight)&&nonnegative(x.deficitPct)&&Math.abs(residualPct-x.deficitPct)>0.5)return invalid('Peso anterior e percentual residual discordam; conciliar antes de calcular.');
 const loss=x.lossVolume===0?0:positive(x.lossVolume)&&positive(x.lossHours)?x.lossVolume/x.lossHours:null;
 const other=x.other??0,assessment=assess(x);
 const result={valid:true,w,a,daily:d,m,niceM,other,deficit,residualPct,loss,assessment,method,urineRate:nonnegative(x.urine)&&positive(x.urineHours)?x.urine/w/x.urineHours:null,ivNormalNa:Number.isFinite(x.sodium)&&x.sodium>=135&&x.sodium<=145,maintenanceReview:w>50,rchCapApplied:maintenance(w,method)>100,warnings:[],alerts};
 result.b={volume:75*w,hours:4,rate:75*w/4};
 result.c={first:30*w,firstHours:a<12?1:0.5,second:70*w,secondHours:a<12?5:2.5,total:100*w};
 result.c.firstRate=result.c.first/result.c.firstHours;result.c.secondRate=result.c.second/result.c.secondHours;
 const ref=x.priorWeight||w;
 result.rch=deficit!==null?{deficit:Math.min(deficit,ref*50),hours:24,referenceWeight:ref,maintenanceRate:rchMaintenance(ref,method)*fraction,maintenanceUncapped:maintenance(ref,method)*fraction,maintenanceCapped:maintenance(ref,method)>100}:null;
 if(result.rch){const z=result.rch;z.maintenanceDaily=z.maintenanceRate*24;z.deficitRate=z.deficit/24;z.rate=z.maintenanceRate+z.deficitRate-other;z.total=z.rate*24;z.withLoss=z.rate+(loss||0);z.remainingDeficit=Math.max(0,deficit-z.deficit);}
 result.ngFast={low:10*w,high:25*w,hours:4,volumeLow:40*w,volumeHigh:100*w};
 if(positive(x.ngRate)&&positive(x.ngLimit)){const z=result.ngFast,targetRate=x.ngRate*w;z.volume=targetRate*4;z.rate=Math.min(targetRate,x.ngLimit);z.hours=z.volume/z.rate;z.needsExtension=z.rate<targetRate;}
 result.ngSlow=deficit!==null?{deficit:Math.min(deficit,w*50),rate:Math.min(deficit,w*50)/6,maintenance:m*24,maintenanceRate:m*24/18,maintenanceMethod:method,maintenanceFraction:fraction}:null;
 result.niceOral={deficit:50*w,maintenance:Math.max(0,niceM-other)*4,volume:50*w+Math.max(0,niceM-other)*4};result.niceOral.rate=result.niceOral.volume/4;
 result.niceIV=positive(x.hours)&&['no','yes'].includes(x.shock)?{deficit:(x.shock==='yes'?100:50)*w,hours:x.hours}:null;
 if(result.niceIV){const z=result.niceIV;z.deficitRate=z.deficit/x.hours;z.rate=niceM+z.deficitRate-other;z.total=z.rate*x.hours;}
 result.mix=mix(x.bagVolume,x.targetGlucose,x.stockGlucose,x.stockNa);
 const common=[];
 const estimatedGrade=x.deficitPct==null?null:x.deficitPct===0?'none':x.deficitPct<5?'mild':x.deficitPct<10?'moderate':'severe';
 if(x.grade&&estimatedGrade&&x.grade!==estimatedGrade)common.push('Déficit percentual e parecer de gravidade discordantes: conciliar antes de programar.');
 if(x.lossVolume>0&&(x.lossHours<1||x.lossHours>24||x.lossVolume/x.lossHours/w>10))common.push('Perdas fora da faixa operacional: janela 1–24 h e taxa até 10 mL/kg/h. Reavaliar perdas intensas e formular plano individual.');
 if((x.priorBolus||0)/w>=20&&x.senior!=='yes')common.push('Bolus prévios ≥20 mL/kg: documentar avaliação pediátrica sênior.');
 if(w>50)result.warnings.push('Peso >50 kg: conferir peso ideal em obesidade, estado clínico e meta de manutenção. O peso isolado não impede TRO; no método RCH 4–2–1, o basal a 100% tem teto usual de 100 mL/h.');
 if(x.currentShock!=='no')common.push(x.currentShock==='yes'?'Choque atual: ressuscitar e reavaliar; não programar reidratação automática.':'Informar perfusão atual.');
 if(x.perfusion==='abnormal'||['delayed','veryDelayed'].includes(x.crt))common.push('Sinais de hipoperfusão discordantes de estabilidade: reavaliar.');
 if(assessment.conflict)common.push('Conciliar divergência entre parecer, peso e sinais.');
 if(!['ge','other'].includes(x.cause))common.push('Definir causa; doença sistêmica/incerta exige avaliação específica.');
 if(x.special!=='no')common.push(x.special==='yes'?'Condição especial: usar protocolo individualizado.':'Avaliar condições especiais e sobrecarga.');
 if(x.renal==='abnormal')common.push('Alteração renal/oligúria conhecida: individualizar volumes e monitorização.');
 if(x.renal!=='normal'&&x.renal!=='abnormal')result.warnings.push('Avaliar diurese e função renal clinicamente. TRO habitual não exige ureia ou creatinina de rotina.');
 if(a<6)result.warnings.push('Lactente <6 meses: maior risco; reavaliar com frequência. A idade isolada não contraindica TRO; SNG rápida permanece fora deste esquema.');
 if(x.sodium!=null&&(x.sodium<135||x.sodium>145))result.warnings.push('Disnatremia conhecida: monitorização e avaliação específica. NICE admite SRO inclusive na hipernatremia com via segura; o plano EV geral não se aplica.');
 if(x.potassium!=null&&(x.potassium<3.5||x.potassium>5.5))result.warnings.push('Potássio fora da referência: avaliar gravidade, ECG e necessidade de correção. O módulo não prescreve potássio.');
 if(x.glucose!=null&&(x.glucose<70||x.glucose>200))result.warnings.push('Glicemia alterada: avaliar e tratar a causa; considerar protocolo específico quando indicado.');
 if(x.glucose!=null&&x.glucose>200)common.push('Hiperglicemia conhecida: excluir CAD/estado hiperosmolar e individualizar antes do plano automático. Limite operacional, não diagnóstico isolado.');
 if(x.glucose!=null&&x.glucose<70)common.push('Hipoglicemia: corrigir e reavaliar antes de fechar o plano automático.');
 if(x.sodium!=null&&(x.sodium<135||x.sodium>=170))common.push(x.sodium>=170?'Hipernatremia grave (Na ≥170 mmol/L): avaliação especializada urgente e plano individual.':'Hiponatremia conhecida: individualizar o plano e monitorizar, especialmente se sintomas neurológicos.');
 if(x.potassium!=null&&(x.potassium<3.5||x.potassium>5.5))common.push('Potássio alterado conhecido: avaliar gravidade e corrigir conforme indicação antes do plano automático. Faixa operacional, não diagnóstico isolado.');
 if(result.urineRate!==null&&result.urineRate<(a<12?1:0.5))common.push('Diurese reduzida no intervalo informado: reavaliar antes de programar.');
 if(!['none','recorded'].includes(x.history))common.push('Informar líquidos prévios.');
 if(x.history==='none'&&((x.priorBolus||0)>0||(x.previousDeficit||0)>0))common.push('Histórico contraditório: há volumes prévios registrados.');
 if(x.history==='recorded'&&(!nonnegative(x.priorBolus)||!nonnegative(x.previousDeficit)||!String(x.historyLog||'').trim()))common.push('Completar volumes, solução, via, horário e finalidade dos líquidos prévios.');
 if(x.history==='recorded'&&x.residualConfirmed!=='yes')common.push('Atualizar peso/avaliação após os líquidos prévios; não descontar novamente do déficit residual.');
 if(!nonnegative(x.lossVolume))result.warnings.push('Perdas ainda não medidas: plano inicial não inclui reposição adicional; medir e reavaliar. Ausência de medida não significa ausência de perdas.');
 if(!nonnegative(x.other))common.push('Informar outros aportes basais (0 somente se ausentes).');
 const basal=[];
 if(x.fraction==null)basal.push('Escolher fração de manutenção.');
 const rchBasal=[...basal];
 const iv=[];
 if(!nonnegative(x.lossVolume))iv.push('EV programada: informar novas perdas (0 somente se ausentes).');
 if(!result.ivNormalNa)iv.push(x.sodium==null?'Informar Na para programar EV; ausência não significa normalidade.':'Sódio fora de 135–145 mmol/L: plano EV individualizado; não usar o esquema geral.');
 if(!positive(x.potassium)||!positive(x.glucose)||!positive(x.creatinine)||!nonnegative(x.urea))iv.push('EV programada: avaliar e registrar K, glicemia, creatinina e ureia; não atrasar ressuscitação indicada para colher exames.');
 if(x.renal!=='normal')iv.push('EV programada: confirmar avaliação de função renal e diurese.');
 if(x.potassium!=null&&(x.potassium<3.5||x.potassium>5.5))iv.push('Potássio alterado: individualizar solução e monitorização antes da EV programada.');
 if(x.glucose!=null&&x.glucose>200)iv.push('Hiperglicemia: excluir CAD/estado hiperosmolar e individualizar a solução EV.');
 const planCSpecific=[];
 if(!nonnegative(x.lossVolume))planCSpecific.push('Plano C: registrar perdas e balanço; não atrasar estabilização indicada.');
 if(x.sodium!=null&&(x.sodium<135||x.sodium>145))planCSpecific.push('Disnatremia conhecida: esquema EV individualizado; não usar as etapas fixas do Plano C.');
 if(x.potassium!=null&&(x.potassium<3.5||x.potassium>5.5))planCSpecific.push('Potássio alterado: individualizar tratamento EV.');
 if(x.glucose!=null&&x.glucose>200)planCSpecific.push('Hiperglicemia: excluir CAD/estado hiperosmolar antes de usar o plano geral.');
 const enteral=[];
 if(!['oral','ng'].includes(x.enteral))enteral.push('Confirmar via enteral segura e tolerada.');
 if(x.conscious==='lethargic'||x.thirst==='poor')enteral.push('Rebaixamento/incapacidade de beber: reavaliar segurança da via enteral.');
 if(x.skin==='verySlow'||assessment.who==='indeterminate')enteral.push('Sinal grave isolado ou classificação inconclusiva: reavaliar antes do plano enteral automático.');
 const concurrent=other>0?['Aportes basais simultâneos: conciliar/suspender a parcela antes deste plano; não descontar automaticamente do déficit.']:[];
 const who=[...concurrent];if(!withinImciAge(a))who.push('Planos OMS/IMCI neste módulo: 2 a 59 meses. Fora dessa faixa, individualizar.');if(x.diarrhea!=='yes')who.push('OMS requer diarreia.');
 if((x.previousDeficit||0)>0||(x.priorBolus||0)>0)who.push('Já recebeu líquidos: não reiniciar alvo fixo OMS; reavaliar saldo/etapas individualmente.');
 const nice=[];if(a>=60)nice.push('NICE CG84: apenas menores de 5 anos.');if(x.cause!=='ge')nice.push('NICE CG84 requer gastroenterite.');
 if((x.previousDeficit||0)>0)nice.push('Reidratação prévia: não reiniciar 50/100 mL/kg; conciliar volume remanescente individualmente.');
 const gradual=x.conscious==='lethargic'?['Rebaixamento da consciência: reavaliar antes de programação gradual automática.']:[];
 const rch=[];if(w<4&&x.senior!=='yes')rch.push('Peso <4 kg: avaliação pediátrica sênior antes de programar.');if(deficit===null)rch.push('Informar peso anterior confiável ou déficit residual.');if(assessment.grade==='none'&&deficit>0)rch.push('Déficit positivo e parecer sem desidratação: reavaliar.');
 if(deficit===0&&assessment.grade&&assessment.grade!=='none')rch.push('Déficit nulo e desidratação clínica: reavaliar.');
 const needsIV=assessment.grade==='severe'||['failed','unsafe'].includes(x.enteral);
 const eligibility={};
 function gate(key,reasons){const all=[...common,...reasons];eligibility[key]={eligible:all.length===0,reasons:[...new Set(all)],warnings:[...result.warnings]};}
 gate('b',[...who,...enteral,...(assessment.who!=='some'?['Plano B exige alguma desidratação pelos critérios OMS.']:[])]);
 gate('c',[...who,...planCSpecific,...(assessment.who!=='severe'?['Plano C exige desidratação grave pelos critérios OMS.']:[])]);
 gate('rch',[...gradual,...rch,...rchBasal,...iv,...(!needsIV?['RCH: preferir VO/SNG quando seguras; confirmar indicação EV.']:[]),...(other>(result.rch?.maintenanceRate??m)?['Outros aportes superam a manutenção; não descontar do déficit.']:[])]);
 gate('ngFast',[...(x.sodium!=null&&(x.sodium<135||x.sodium>145)?['RCH SNG rápida: distúrbio de sódio conhecido exige avaliação individual; não programar este esquema rápido.']:[]),...enteral,...rch,...concurrent,...(x.ngRate!=null&&(x.ngRate<10||x.ngRate>25)?['RCH SNG rápida: taxa prevista 10–25 mL/kg/h.']:[]),...(result.ngFast.needsExtension&&x.ngExtensionConfirmed!==true?['Limite da bomba prolonga o esquema além de 4 h: confirmar decisão clínica no seletor da via antes de calcular o plano.']:[]),...(result.ngFast.hours>8?['Duração SNG rápida >8 h pelo limite da bomba: rever equipamento/estratégia; não programar automaticamente.']:[]),...(a<6?['SNG rápida não indicada abaixo de 6 meses.']:[]),...(assessment.grade!=='moderate'?['SNG rápida exige desidratação moderada.']:[]),...(x.enteral!=='ng'?['Selecionar SNG segura e indicada.']:[]),...(x.ngRapidConfirmed!==true?['Confirmar no seletor da via que a SNG é segura e que não há contraindicações ao esquema rápido RCH.']:[]),...(x.cause!=='ge'?['Ramo rápido limitado à gastroenterite simples neste módulo.']:[]),...(!positive(x.ngRate)||!positive(x.ngLimit)?['Informar taxa 10–25 mL/kg/h e limite real da bomba enteral.']:[])]);
 gate('ngSlow',[...(x.sodium>145?['Hipernatremia: reavaliar composição e tempo de reposição antes de usar a SNG lenta RCH.']:[]),...(a<6&&x.senior!=='yes'?['SNG em menor de 6 meses: documentar avaliação pediátrica sênior antes de programar.']:[]),...enteral,...rch,...concurrent,...(assessment.grade!=='moderate'?['SNG lenta automatizada para desidratação moderada.']:[]),...(x.enteral!=='ng'?['Selecionar SNG segura e indicada.']:[])]);
 gate('niceOral',[...nice,...basal,...enteral,...(!['mild','moderate'].includes(assessment.grade)?['Confirmar desidratação clínica sem gravidade que demande EV.']:[]),...(other>niceM?['Outros aportes superam a manutenção.']:[])]);
 gate('niceIV',[...gradual,...nice,...basal,...iv,...(!['no','yes'].includes(x.shock)?['Informar choque inicial já tratado.']:[]),...(!positive(x.hours)?['Definir prazo EV; CG84 não estabelece 24 h universal.']:[]),...(x.hours!=null&&(x.hours<4||x.hours>48)?['Prazo EV fora da faixa operacional 4–48 h; formular plano individual. Esta faixa do software não é regra universal do NICE.']:[]),...(!(x.shock==='yes'||['failed','unsafe'].includes(x.enteral))?['NICE EV: confirmar falha/contraindicação enteral, deterioração ou choque inicial.']:[]),...(!assessment.grade||assessment.grade==='none'?['Confirmar desidratação clínica.']:[]),...(x.shock==='no'&&(x.priorBolus||0)>0?['Bolus registrados com choque negado: conciliar indicação.']:[]),...(x.shock==='yes'&&!(x.priorBolus>0)?['Registrar os bolus do choque inicial.']:[]),...(other>niceM?['Outros aportes superam a manutenção.']:[])]);
 if(eligibility.c.eligible&&(!result.ivNormalNa||!positive(x.potassium)||!positive(x.glucose)))eligibility.c.warnings.push('Plano C: colher eletrólitos/glicemia e monitorizar durante o tratamento; a ausência de exames não deve atrasar reidratação indicada.');
 result.eligibility=eligibility;result.commonPending=common;result.pump=null;
 if(eligibility[x.plan]?.eligible){
  const p=x.plan;
  if(p==='c')result.pump={staged:true,stages:[{volume:result.c.first,rate:result.c.firstRate,hours:result.c.firstHours},{volume:result.c.second,rate:result.c.secondRate,hours:result.c.secondHours}],fluid:'Ringer lactato (SF 0,9% se indisponível)',review:'Reavaliar frequentemente, antes da etapa 2 e ao final de 3/6 h. Repetições exigem decisão clínica.'};
  else {let z,fluid,enteralPlan=false;
   if(p==='b'){z=result.b;fluid='SRO por VO/SNG';enteralPlan=true;}
   if(p==='rch'){z={volume:result.rch.total,rate:result.rch.rate,hours:24};fluid='NaCl 0,9% + glicose 5%, preferir bolsa pronta';}
   if(p==='niceOral'){z={...result.niceOral,hours:4};fluid=x.enteral==='ng'?'SRO por SNG':'SRO por via oral (VO)';enteralPlan=true;}
   if(p==='niceIV'){z={...result.niceIV,volume:result.niceIV.total};fluid='NaCl 0,9%, com glicose 5% se indicada';}
   if(p==='ngFast'){z=result.ngFast;fluid='SRO por SNG';enteralPlan=true;}
   if(p==='ngSlow'){z={volume:result.ngSlow.deficit,rate:result.ngSlow.rate,hours:6};fluid='SRO por SNG — somente fase de déficit';enteralPlan=true;}
   result.pump={...z,fluid,enteral:enteralPlan,review:p==='rch'?'Reavaliar em até 6 h e antes de repor o déficit restante após 24 h.':p==='ngSlow'?'Reavaliar em 6 h; manutenção nas próximas 18 h requer nova decisão.':p==='ngFast'&&z.needsExtension?'Taxa limitada pelo equipamento; prolongamento autorizado. Reavaliar tolerância e hidratação em 4 h e antes se piorar. Considerar glicemia/eletrólitos se suporte além de 4–6 h ou perdas importantes.':'Avaliar tolerância/perfusão durante administração e ao final da etapa.'};
  }
 }
 // Explicit clinician selection authorizes only an initial draft, never an operational pump.
 if(x.initialIndication===true&&Object.hasOwn(initialPlans,x.plan)){
  const p=initialPlans[x.plan],ms=x.plan.startsWith('ms'),why=[];
  const initialMaxWeight=earlyWeightMaximum(a);
  if(w<2||w>initialMaxWeight)why.push('Peso/idade fora do escopo operacional do rascunho (kg): conferir unidade e plausibilidade; avaliação individual. Não é teto clínico universal.');
  if(ms?(a<1||a>=60):!withinImciAge(a))why.push(ms?'Rascunho inicial deste módulo: 1 a 59 meses; demais idades exigem avaliação específica.':'Rascunho OMS/IMCI: 2 a 59 meses; fora dessa faixa, avaliação específica.');
  if(x.currentShock==='yes'||x.perfusion==='abnormal'||['delayed','veryDelayed'].includes(x.crt))why.push('Choque/hipoperfusão: estabilizar e reavaliar; não copiar esquema inicial.');
  if(x.special==='yes'||x.renal==='abnormal')why.push('Condição especial, sobrecarga ou disfunção renal: individualizar.');
  if(x.diarrhea==='no'||(x.cause&&!['ge'].includes(x.cause)))why.push('Etiologia informada incompatível com a indicação selecionada.');
  if(x.history==='recorded'||(x.history&&!['none'].includes(x.history))||(x.priorBolus||0)>0||(x.previousDeficit||0)>0||String(x.historyLog||'').trim()||x.residualConfirmed==='no')why.push('Aporte prévio informado/incerto: conciliar; não reiniciar alvos fixos.');
  if(other>0)why.push('Aporte basal simultâneo: conciliar antes de copiar o esquema inicial.');
  if(x.sodium!=null&&(x.sodium<135||x.sodium>145))why.push('Disnatremia conhecida: plano individualizado.');
  if(x.potassium!=null&&(x.potassium<3.5||x.potassium>5.5))why.push('Potássio alterado conhecido: avaliação específica.');
  if(x.glucose!=null&&(x.glucose<70||x.glucose>200))why.push('Glicemia alterada: corrigir/excluir CAD e reavaliar.');
  if(result.urineRate!==null&&result.urineRate<(a<12?1:0.5))why.push('Diurese reduzida: avaliação específica.');
  if(assessment.conflict||(x.grade&&estimatedGrade&&x.grade!==estimatedGrade))why.push('Dados clínicos/ponderais discordantes: conciliar.');
  if(x.lossVolume>0&&(x.lossHours<1||x.lossHours>24||x.lossVolume/x.lossHours/w>10))why.push('Perdas conhecidas fora da faixa operacional: reavaliar antes do rascunho inicial.');
  if(ms&&residualPct!=null&&((p==='c'&&residualPct<=10)||(p==='b'&&residualPct>10)))why.push('Perda ponderal e plano MS/SUS discordantes: reavaliar.');
  if(p==='c'&&((estimatedGrade&&estimatedGrade!=='severe')||(assessment.grade&&assessment.grade!=='severe')||(assessment.complete&&assessment.who&&assessment.who!=='severe')))why.push('Gravidade informada contradiz desidratação grave do Plano C.');
  if(p==='b'&&((estimatedGrade&&!['mild','moderate'].includes(estimatedGrade))||(assessment.grade&&!['mild','moderate'].includes(assessment.grade))||(assessment.who&&assessment.who!=='some')||['failed','unsafe'].includes(x.enteral)||x.conscious==='lethargic'||x.thirst==='poor'||x.skin==='verySlow'))why.push('Gravidade ou via informada incompatível com TRO inicial segura.');
  if(p==='b'&&x.enteral==='ng')why.push('Via informada: SNG. Este rascunho é VO; selecione um esquema SNG aplicável.');
  if(p==='a'&&((estimatedGrade&&estimatedGrade!=='none')||(assessment.grade&&assessment.grade!=='none')||(assessment.who&&assessment.who!=='none')||(x.enteral&&x.enteral!=='oral')||x.conscious==='lethargic'||x.thirst==='poor'||x.skin==='verySlow'))why.push('Desidratação ou via insegura informada: reclassificar, não usar Plano A.');
  result.initialDraftPending=why;
  result.pump=null;
  if(!why.length){
   const protocol=ms?'MS/SUS':'OMS';
   if(p==='a'){
    const band=a<(ms?12:24)?[50,100]:[100,200];
    result.initialDraft={plan:p,protocol,staged:false,stages:[],perStoolMin:band[0],perStoolMax:band[1],fluid:'SRO VO; nunca EV',review:'Manter aleitamento/alimentação. Retorno imediato: piora, vômitos repetidos, pouca urina, febre, sangue nas fezes ou dificuldade de beber. Reavaliar se não melhorar em '+(ms?'2':'5')+' dias.'};
   }else if(p==='b'&&ms){
    result.initialDraft={plan:p,protocol,staged:false,stages:[],range:{min:50*w,target:75*w,max:100*w,minHours:4,maxHours:6},fluid:'SRO VO; nunca EV',review:'Pequenas porções, em observação até reidratar. Se persistir, avaliar SNG; se piorar, reclassificar.'};
   }else{
    result.initialDraft={plan:p,protocol,staged:p==='c',stages:p==='c'?[{volume:result.c.first,rate:result.c.firstRate,hours:result.c.firstHours},{volume:result.c.second,rate:result.c.secondRate,hours:result.c.secondHours}]:[{volume:result.b.volume,rate:result.b.rate,hours:4}],fluid:p==='c'?(ms?'SF 0,9% OU Ringer lactato EV':'Ringer lactato EV (SF 0,9% se indisponível)')+', sem aditivos':'SRO VO; nunca EV',review:p==='c'?(ms?'Reavaliar continuamente e antes da etapa 2. Observar ≥6 h. SRO se VO segura. Não repetir automaticamente.':'Reavaliar a cada 15–30 min, antes da etapa 2 e ao final. Não repetir automaticamente.'):'Pequenas porções; manter aleitamento. Reavaliar tolerância/perfusão e reclassificar em 4 h.'};
   }
   if(p==='c'&&!ms)result.initialDraft.adjunctSroRate=5*w;
  }
 }
 result.planPending=x.initialIndication===true&&Object.hasOwn(initialPlans,x.plan)?(result.initialDraft?'Rascunho inicial; sem programação da bomba.':result.initialDraftPending.join(' ')):x.plan?(eligibility[x.plan]?eligibility[x.plan].reasons.join(' '):'Esquema não reconhecido.'):'Selecione um protocolo após comparar a aplicabilidade.';
 result.checks=[];
 const check=(name,l,r)=>result.checks.push({name,ok:Number.isFinite(l)&&Number.isFinite(r)&&Math.abs(l-r)<=1e-7*Math.max(1,Math.abs(l),Math.abs(r))});
 if(result.pump){const stages=result.pump.staged?result.pump.stages:[result.pump];for(const [i,z]of stages.entries())check('volume = taxa × tempo, etapa '+(i+1),z.volume,z.rate*z.hours);}
 if(result.initialDraft){const d=result.initialDraft;
  for(const [i,z]of d.stages.entries())check('rascunho: volume = taxa × tempo, etapa '+(i+1),z.volume,z.rate*z.hours);
  if(d.plan==='c')check('rascunho: soma C = 100 mL/kg',d.stages.reduce((sum,z)=>sum+z.volume,0),100*w);
  if(d.adjunctSroRate!=null)check('rascunho OMS C: SRO VO, mL/kg/h',d.adjunctSroRate/w,5);
  if(d.range){check('rascunho B MS: média da faixa',d.range.target,(d.range.min+d.range.max)/2);}
 }
 if(result.mix){const z=result.mix;check('soma de volumes',z.volume,z.base+z.glucose+z.sodium);check('NaCl final mg/mL',9,(z.base*9+z.sodium*x.stockNa*10)/z.volume);check('glicose final mg/mL',x.targetGlucose*10,z.glucose*x.stockGlucose*10/z.volume);}
 if(loss!==null&&x.lossVolume>0)check('perdas = taxa × prazo',x.lossVolume,loss*x.lossHours);
 if(result.pump){result.metrics=infusionMetrics(w,result.pump);result.checks.push(...result.metrics.checks);if(!result.metrics.valid)check('métricas de infusão válidas',NaN,1);}
 if(result.checks.some(z=>!z.ok)){result.pump=null;delete result.initialDraft;result.initialDraftPending=['Falha de conferência matemática.'];result.planPending='Falha de conferência matemática: não utilizar programação.';}
 return result;
}
root.Hydration={daily,hourly421,maintenance,rchMaintenance,mix,calculate,calculateForPatient,patientWeightIssue,patientInputError,assess,withinImciAge,initialPlans,maintenanceFractions,parseAge,infusionMetrics,version:'2026-12-12-conferencia-peso'};if(typeof module!=='undefined')module.exports=root.Hydration;
})(typeof window!=='undefined'?window:globalThis);
