(function (global) {
  'use strict';
  const SOURCE = '#leitura/projeto-ventilacao-mecanica-prompt-mestre-v1-0/10';
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = (n, digits=4) => Number(n).toLocaleString('pt-BR',Math.abs(n)>0&&Math.abs(n)<0.01?{maximumSignificantDigits:6}:{maximumFractionDigits:digits});
  function positive(x,name,allowZero=false) {
    if (!Number.isFinite(x) || (allowZero ? x<0 : x<=0)) throw new Error(name+' deve ser '+(allowZero?'zero ou maior.':'maior que zero.'));
    return x;
  }
  function finiteResult(x) { if (!Number.isFinite(x)) throw new Error('Valores excedem o intervalo calculável. Confira as entradas.'); return x; }
  function volume(v) {
    positive(v.weight,'Peso');positive(v.target,'Alvo em mL/kg');positive(v.rr,'Frequência respiratória');
    const vt=finiteResult(v.weight*v.target), ve=finiteResult(vt*v.rr/1000);
    return {vt,ve,reverseTarget:vt/v.weight};
  }
  function timing(v) {
    positive(v.rr,'Frequência respiratória');positive(v.ti,'Tempo inspiratório');
    const total=finiteResult(60/v.rr),te=finiteResult(total-v.ti);
    if(te<=0)throw new Error('O tempo inspiratório deve ser menor que o tempo total do ciclo (60 ÷ FR).');
    return {total,te,ie:finiteResult(te/v.ti),reverseRR:finiteResult(60/(v.ti+te))};
  }
  function mechanics(v) {
    positive(v.vt,'Volume corrente');positive(v.plateau,'Pressão de platô');positive(v.peep,'PEEP total',true);positive(v.pip,'Pressão de pico');positive(v.flow,'Fluxo');
    if(v.plateau<=v.peep)throw new Error('A pressão de platô deve ser maior que a PEEP total para calcular a complacência.');
    if(v.pip<v.plateau)throw new Error('A pressão de pico não pode ser menor que a pressão de platô neste cálculo. Confira as medidas.');
    const dp=v.plateau-v.peep,c=finiteResult(v.vt/dp),flow=v.flow/60,r=finiteResult((v.pip-v.plateau)/flow),tau=finiteResult(r*c/1000);
    return {dp,c,r,tau,flow,reverseVt:c*dp,reversePip:r*flow+v.plateau};
  }
  function oxygen(v) {
    positive(v.fio2,'FiO₂');positive(v.paw,'Pressão média de vias aéreas');
    if(v.pao2!=null)positive(v.pao2,'PaO₂');
    if(v.fio2<21||v.fio2>100)throw new Error('Informe FiO₂ entre 21 e 100%, como porcentagem. Exemplo: 60 para FiO₂ 0,60.');
    if(v.spo2!=null && (!Number.isFinite(v.spo2)||v.spo2<=0||v.spo2>100))throw new Error('SpO₂ deve estar entre 0 e 100%, excluindo zero.');
    if(v.pao2==null&&v.spo2==null)throw new Error('Informe PaO₂ arterial ou SpO₂ para calcular o índice correspondente.');
    if(v.pao2==null&&v.spo2>97)throw new Error('SpO₂ acima de 97% não permite interpretação adequada de OSI. Informe PaO₂ para OI e PaO₂/FiO₂.');
    const fraction=v.fio2/100,oi=v.pao2!=null?finiteResult(fraction*v.paw*100/v.pao2):null,pf=v.pao2!=null?finiteResult(v.pao2/fraction):null;
    const osi=v.spo2!=null && v.spo2<=97 ? finiteResult(fraction*v.paw*100/v.spo2) : null;
    return {fraction,oi,pf,osi,reversePaO2:oi!=null?finiteResult(fraction*v.paw*100/oi):null,reverseSpO2:osi!=null?finiteResult(fraction*v.paw*100/osi):null};
  }
  function leak(v) {
    positive(v.vti,'Volume inspirado');positive(v.vte,'Volume expirado',true);
    if(v.vte>v.vti)throw new Error('Vte maior que Vti produziria vazamento negativo. Confira medidas, sensores e calibração.');
    const percent=100*((v.vti-v.vte)/v.vti);
    return {percent,difference:v.vti-v.vte,reverseVte:v.vti*(1-percent/100)};
  }
  const DOSE_UNITS=Object.freeze(Object.fromEntries([
    ['mcg/kg/min','mcg',60,'mass',true],
    ['mcg/kg/h','mcg',1,'mass',true],
    ['mg/kg/min','mg',60,'mass',true],
    ['mg/kg/h','mg',1,'mass',true],
    ['U/kg/h','U',1,'units',true],
    ['mU/kg/min','mU',60,'units',true],
    ['mU/kg/h','mU',1,'units',true],
    ['U/kg/min','U',60,'units',true],
    ['mg/h','mg',1,'mass',false],
    ['mcg/h','mcg',1,'mass',false],
    ['U/h','U',1,'units',false]
  ].map(([key,base,perHour,family,perKg])=>[key,Object.freeze({base,perHour,family,perKg})])));
  const FACTORS={mg:{family:'mass',factor:1000},mcg:{family:'mass',factor:1},U:{family:'units',factor:1000},mU:{family:'units',factor:1}};
  function infusion(v) {
    if(!v||!['direct','reverse'].includes(v.mode))throw new Error('Selecione o sentido do cálculo.');
    const unit=Object.hasOwn(DOSE_UNITS,v.unit)?DOSE_UNITS[v.unit]:null,stock=Object.hasOwn(FACTORS,v.stockUnit)?FACTORS[v.stockUnit]:null;
    if(!unit||!stock||unit.family!==stock.family)throw new Error('Unidades incompatíveis. Massa (mg/mcg) não pode ser convertida em atividade (UI/mUI).');
    const weight=unit.perKg?positive(v.weight,'Peso'):1;
    const concentration=positive(v.stock,'Concentração da apresentação');
    const volume=positive(v.drugVolume,'Volume aspirado');
    const final=positive(v.finalVolume,'Volume final');
    const value=positive(v.value,v.mode==='reverse'?'Vazão':'Dose');
    if(final<volume)throw new Error('O volume final não pode ser menor que o volume aspirado.');
    const factor=stock.factor/FACTORS[unit.base].factor;
    const amount=positive(concentration*volume,'Quantidade total');
    const cStock=positive(amount/final,'Concentração em unidade de origem');
    const c=positive(cStock*factor,'Concentração final');
    const rate=v.mode==='direct'?positive(value*weight*unit.perHour/c,'Velocidade resultante'):value;
    const dose=v.mode==='reverse'?positive(value*c/(weight*unit.perHour),'Dose resultante'):value;
    const reverseDose=positive((rate/weight)*(c/unit.perHour),'Dose recalculada');
    const reverseRate=positive((dose*unit.perHour)*(weight/c),'Vazão recalculada');
    const totalHour=positive(rate*c,'Quantidade por hora');
    const equiv=unit.family==='mass'
      ? unit.perKg
        ? {mcgkgmin:totalHour*FACTORS[unit.base].factor/(weight*60),mcgkgh:totalHour*FACTORS[unit.base].factor/weight,mgkgh:totalHour*FACTORS[unit.base].factor/(weight*1000)}
        : {mgH:totalHour*(FACTORS[unit.base].factor/1000),mcgH:totalHour*FACTORS[unit.base].factor}
      : unit.perKg
        ? {UkgH:totalHour*FACTORS[unit.base].factor/(weight*1000),mUkgMin:totalHour*FACTORS[unit.base].factor/(weight*60)}
        : {UH:totalHour*(FACTORS[unit.base].factor/1000),mUH:totalHour*FACTORS[unit.base].factor};
    for(const x of Object.values(equiv))positive(x,'Dose em unidade equivalente');
    return {rate,dose,amount,cStock,c,base:unit.base,stockUnit:v.stockUnit,diluent:final-volume,reverseDose,reverseRate,totalHour,equiv};
  }
  const API={volume,timing,mechanics,oxygen,leak,infusion,DOSE_UNITS};
  if(typeof module!=='undefined'&&module.exports)module.exports=API;
  if(!global.document)return;

  const nfield=(name,label,unit,help='',optional=false)=>`<label class="calc-field"><span>${esc(label)}${optional?' <small>opcional</small>':''}</span><span class="calc-input-wrap"><input name="${esc(name)}" type="text" inputmode="decimal" autocomplete="off" aria-label="${esc(label)}" ${optional?'':'required'}><span class="calc-unit">${esc(unit)}</span></span>${help?`<small>${esc(help)}</small>`:''}</label>`;
  const displayDoseUnit = unit => String(unit).replace(/^mU(?=\/|$)/,'mUI').replace(/^U(?=\/|$)/,'UI');
  const infusionFields=()=>`<label class="calc-field"><span>Sentido do cálculo</span><select name="mode"><option value="direct">Dose → mL/h</option><option value="reverse">mL/h → dose</option></select></label><label class="calc-field"><span>Unidade da dose</span><select name="unit">${Object.keys(DOSE_UNITS).map(u=>`<option value="${esc(u)}">${esc(displayDoseUnit(u))}</option>`).join('')}</select></label><label class="calc-field calc-field-full"><span>Fármaco / apresentação <small>opcional</small></span><input name="drug" type="text" maxlength="120" autocomplete="off" placeholder="Nome e apresentação conferidos no rótulo"></label>${nfield('weight','Peso de cálculo','kg')}<label class="calc-field"><span>Unidade da apresentação</span><select name="stockUnit"><option value="mg">mg/mL</option><option value="mcg">mcg/mL</option></select></label>${nfield('stock','Concentração da apresentação','mg/mL')}${nfield('drugVolume','Volume de fármaco aspirado','mL')}${nfield('finalVolume','Volume final da solução','mL','Fármaco + diluente; não é o volume de diluente adicionado.')}${nfield('value','Dose já definida','mcg/kg/min')}`;
  function infusionView(r,v){
    const u=DOSE_UNITS[v.unit], label=displayDoseUnit(v.unit);
    const stock=displayDoseUnit(v.stockUnit), base=displayDoseUnit(r.base);
    const weightSymbol=u.perKg?' × peso':'', weightValue=u.perKg?' × '+fmt(v.weight)+' kg':'';
    const factors=u.perKg?fmt(v.weight)+' × '+u.perHour:String(u.perHour);
    let extra;
    if(u.family==='mass') extra=u.perKg
      ? `${fmt(r.equiv.mcgkgmin)} mcg/kg/min · ${fmt(r.equiv.mcgkgh)} mcg/kg/h · ${fmt(r.equiv.mgkgh)} mg/kg/h`
      : `${fmt(r.equiv.mcgH)} mcg/h · ${fmt(r.equiv.mgH)} mg/h`;
    else extra=u.perKg
      ? `${fmt(r.equiv.UkgH)} UI/kg/h · ${fmt(r.equiv.mUkgMin)} mUI/kg/min`
      : `${fmt(r.equiv.UH)} UI/h · ${fmt(r.equiv.mUH)} mUI/h`;
    return {
      cards:[['Velocidade da bomba',r.rate,'mL/h'],[u.perKg?'Dose ponderal':'Dose absoluta',r.dose,label],['Concentração final',r.c,base+'/mL'],['Volume de diluente',r.diluent,'mL']],
      formula:`${v.drug?String(v.drug)+'\n':''}Quantidade total = ${fmt(v.stock)} ${stock}/mL × ${fmt(v.drugVolume)} mL = ${fmt(r.amount)} ${stock}\nVolume final = ${fmt(v.finalVolume)} mL (inclui ${fmt(v.drugVolume)} mL do fármaco)\nConcentração final = ${fmt(r.amount)} ÷ ${fmt(v.finalVolume)} = ${fmt(r.cStock)} ${stock}/mL = ${fmt(r.c)} ${base}/mL\nVazão = dose${weightSymbol} × fator de tempo ÷ concentração\n${fmt(r.dose)} ${label}${weightValue} × ${u.perHour} ÷ ${fmt(r.c)} = ${fmt(r.rate)} mL/h\nDose = vazão × concentração ÷ (${u.perKg?'peso × ':''}fator de tempo)\n${fmt(r.rate)} × ${fmt(r.c)} ÷ (${factors}) = ${fmt(r.dose)} ${label}`,
      reverse:`Via independente: ${fmt(r.reverseDose)} ${label}; vazão reconstruída: ${fmt(r.reverseRate)} mL/h.`,
      extra:'Equivalências: '+extra+'.'
    };
  }
  const definitions={
    volume:{title:'Volume corrente',sub:'Vt-alvo absoluto e projeção de ventilação-minuto',desc:'Use o peso de cálculo e o alvo de volume definidos para o paciente.',fields:()=>nfield('weight','Peso de cálculo','kg','Identifique clinicamente se o peso deve ser atual, seco ou previsto.')+nfield('target','Alvo de volume corrente','mL/kg','Informe o alvo selecionado para a situação clínica.')+nfield('rr','Frequência respiratória','irpm'),note:'Para ventilação-minuto medida, utilize o Vte efetivamente obtido. O resultado abaixo usa o Vt calculado.',fn:volume,result:(r,v)=>({cards:[['Volume corrente alvo',r.vt,'mL'],['Ventilação-minuto projetada (não medida)',r.ve,'L/min']],formula:`Vt = ${fmt(v.weight)} kg × ${fmt(v.target)} mL/kg = ${fmt(r.vt)} mL\nVE projetada = ${fmt(r.vt)} mL × ${fmt(v.rr)}/min ÷ 1.000 = ${fmt(r.ve)} L/min`,reverse:`${fmt(r.vt)} mL ÷ ${fmt(v.weight)} kg = ${fmt(r.reverseTarget)} mL/kg.`})},
    timing:{title:'Tempos respiratórios',sub:'Ciclo, Te e relação I:E',desc:'Calcule o tempo disponível para a expiração a partir da FR e do Ti.',fields:()=>nfield('rr','Frequência respiratória','irpm')+nfield('ti','Tempo inspiratório','s'),note:'Em obstrução, a adequação do tempo expiratório depende também das curvas, da mecânica e do retorno do fluxo à linha de base.',fn:timing,result:(r,v)=>({cards:[['Ciclo total',r.total,'s'],['Tempo expiratório',r.te,'s'],['Relação I:E','1 : '+fmt(r.ie,2),'']],formula:`Ttotal = 60 ÷ ${fmt(v.rr)} = ${fmt(r.total)} s\nTe = ${fmt(r.total)} − ${fmt(v.ti)} = ${fmt(r.te)} s\nI:E = 1 : (${fmt(r.te)} ÷ ${fmt(v.ti)})`,reverse:`60 ÷ (${fmt(v.ti)} + ${fmt(r.te)}) = ${fmt(r.reverseRR)} irpm.`})},
    mechanics:{title:'Mecânica respiratória',sub:'ΔP, complacência, resistência e τ',desc:'Use medidas compatíveis obtidas durante avaliação da mecânica estática.',fields:()=>nfield('vt','Volume corrente expirado','mL')+nfield('plateau','Pressão de platô','cmH₂O')+nfield('peep','PEEP total','cmH₂O','Inclua auto-PEEP quando presente e medida.')+nfield('pip','Pressão de pico','cmH₂O')+nfield('flow','Fluxo inspiratório constante','L/min','O cálculo converte automaticamente para L/s.'),note:'Pplat e PEEP total exigem medidas apropriadas; a resistência usa fluxo constante e ausência de esforço significativo. PIP − PEEP não substitui a driving pressure estática.',fn:mechanics,result:(r,v)=>({cards:[['Driving pressure',r.dp,'cmH₂O'],['Complacência',r.c,'mL/cmH₂O'],['Resistência',r.r,'cmH₂O/(L/s)'],['Constante de tempo teórica',r.tau,'s']],formula:`ΔP = ${fmt(v.plateau)} − ${fmt(v.peep)} = ${fmt(r.dp)} cmH₂O\nCrs = ${fmt(v.vt)} ÷ ${fmt(r.dp)} = ${fmt(r.c)} mL/cmH₂O\nFluxo = ${fmt(v.flow)} ÷ 60 = ${fmt(r.flow)} L/s\nR = (${fmt(v.pip)} − ${fmt(v.plateau)}) ÷ ${fmt(r.flow)} = ${fmt(r.r)} cmH₂O/(L/s)\nτ = R × Crs ÷ 1.000 = ${fmt(r.tau)} s`,reverse:`Crs × ΔP = ${fmt(r.reverseVt)} mL; R × fluxo + Pplat = ${fmt(r.reversePip)} cmH₂O.`})},
    oxygen:{title:'Oxigenação',sub:'OI, OSI e relação PaO₂/FiO₂',desc:'Informe FiO₂ em porcentagem e medidas simultâneas de oxigenação e suporte.',fields:()=>nfield('fio2','FiO₂','%','Exemplo de unidade: 60 corresponde a FiO₂ 0,60.')+nfield('paw','Pressão média de vias aéreas','cmH₂O','Use a pressão média, não a pressão de pico.')+nfield('pao2','PaO₂ arterial','mmHg','Necessária para OI e relação PaO₂/FiO₂.',true)+nfield('spo2','SpO₂','%','OSI é exibido apenas para SpO₂ ≤ 97%.',true),note:'Os índices exigem contexto clínico. Não equivalem, isoladamente, a diagnóstico ou classificação de gravidade. PaO₂ deve ser arterial.',fn:oxygen,result:(r,v)=>({cards:[...(r.oi===null?[]:[['Índice de oxigenação',r.oi,'OI'],['PaO₂/FiO₂',r.pf,'mmHg']]),...(r.osi===null?[]:[['Índice por saturação',r.osi,'OSI']])],formula:`FiO₂ = ${fmt(v.fio2)} ÷ 100 = ${fmt(r.fraction)}${r.oi===null?'':`\nOI = FiO₂ × mPaw × 100 ÷ PaO₂ = ${fmt(r.oi)}\nPaO₂/FiO₂ = ${fmt(v.pao2)} ÷ ${fmt(r.fraction)} = ${fmt(r.pf)}`}${r.osi===null?'':`\nOSI = FiO₂ × mPaw × 100 ÷ SpO₂ (%) = ${fmt(r.osi)}`}`,reverse:r.oi===null?`FiO₂ × mPaw × 100 ÷ OSI = ${fmt(r.reverseSpO2)}% de SpO₂.`:`FiO₂ × mPaw × 100 ÷ OI = ${fmt(r.reversePaO2)} mmHg de PaO₂.`,extra:v.spo2>97?'SpO₂ acima de 97%: a saturação está na porção de platô da curva; OSI não é apresentado para interpretação clínica.':v.spo2!=null&&v.spo2<88?'SpO₂ abaixo de 88%: o OSI exibido é apenas aritmético; esta faixa não se aplica à classificação PALICC-2. Avalie e trate a hipoxemia.':''})},
    leak:{title:'Vazamento',sub:'Diferença entre Vti e Vte',desc:'Compare volumes inspirado e expirado obtidos no mesmo ciclo e sensor.',fields:()=>nfield('vti','Volume corrente inspirado','mL')+nfield('vte','Volume corrente expirado','mL'),note:'O resultado é uma estimativa volumétrica; verifique o local do sensor, o circuito e os algoritmos de compensação do ventilador.',fn:leak,result:(r,v)=>({cards:[['Vazamento estimado',r.percent,'%'],['Diferença de volumes',r.difference,'mL']],formula:`Vazamento = (Vti − Vte) ÷ Vti × 100\n(${fmt(v.vti)} − ${fmt(v.vte)}) ÷ ${fmt(v.vti)} × 100 = ${fmt(r.percent)}%`,reverse:`Vti × (1 − vazamento/100) = ${fmt(r.reverseVte)} mL de Vte.`})},
    infusion:{source:'#leitura/dva-ped-1/23',sourceLabel:'Referência documental do método · acervo privado ↗',title:'Infusão contínua',sub:'Preparo, dose e velocidade da bomba',desc:'Informe a apresentação real, o volume aspirado e o volume final. O peso só é usado para doses por kg.',fields:infusionFields,note:'Conversão matemática de dose já definida. Não determina indicação, compatibilidade, estabilidade ou limites terapêuticos. 1 UI = 1.000 mUI. UI e mUI não são unidades de massa.',fn:infusion,result:infusionView}
  };
  function readNumber(field) {
    const str=field.value.trim();
    if(!str){if(!field.required)return null;throw new Error('Preencha '+field.getAttribute('aria-label')+'.');}
    if(!/^(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(str))throw new Error('Use um número válido em '+field.getAttribute('aria-label')+', com vírgula ou ponto decimal e sem separador de milhar.');
    const n=Number(str.replace(',','.'));if(!Number.isFinite(n))throw new Error('Valor inválido em '+field.getAttribute('aria-label')+'.');return n;
  }
  function mount(root) {
    if(!root)return;
    root.innerHTML=`<div class="calc-navigation" role="group" aria-label="Escolha a calculadora">${Object.entries(definitions).map(([id,d])=>`<button type="button" data-calc="${id}" class="calc-choice"><span>${esc(d.title)}</span><small>${esc(d.sub)}</small></button>`).join('')}</div><div id="calc-workspace"></div>`;
    let current='volume',copyText='';
    const render=()=>{
      copyText='';
      root.querySelectorAll('[data-calc]').forEach(b=>{b.classList.toggle('selected',b.dataset.calc===current);b.setAttribute('aria-pressed',String(b.dataset.calc===current));});
      const d=definitions[current], workspace=root.querySelector('#calc-workspace');
      workspace.innerHTML=`<div class="calc-layout"><section class="calc-panel"><div class="calc-panel-heading"><span class="calc-kicker">CÁLCULO À BEIRA-LEITO</span><h2>${esc(d.title)}</h2><p>${esc(d.desc)}</p></div><form id="vm-calc-form" novalidate><div class="calc-fields">${d.fields()}</div><p class="calc-context">${esc(d.note)}</p><div id="calc-error" class="calc-error" role="alert" hidden></div><div class="calc-actions"><button class="calc-primary" type="submit">Calcular</button><button class="calc-secondary" type="button" id="calc-clear">Limpar</button></div></form><a href="${d.source||SOURCE}" class="calc-source">${d.sourceLabel||'Fórmulas e método de cálculo · fonte, páginas 10–11 ↗'}</a></section><section class="calc-results" id="calc-results" aria-live="polite"><div class="calc-empty"><span class="calc-empty-symbol" aria-hidden="true">∑</span><h3>Resultado com memória de cálculo</h3><p>Preencha os campos e calcule. A fórmula, as unidades e a conferência reversa aparecem aqui.</p></div></section></div>`;
      const form=workspace.querySelector('form'),error=workspace.querySelector('#calc-error'),results=workspace.querySelector('#calc-results');
      const invalidate=()=>{copyText='';error.hidden=true;results.innerHTML='<div class="calc-empty"><span class="calc-empty-symbol" aria-hidden="true">∑</span><h3>Pronto para calcular</h3><p>Confira os valores informados e selecione Calcular.</p></div>';};
      const infusionUnits=()=>{
        if(current!=='infusion')return;
        const f=form.elements, doseUnit=DOSE_UNITS[f.unit.value], stockOptions=doseUnit.family==='mass'?['mg','mcg']:['U','mU'];
        const needsWeight=doseUnit.perKg;
        f.weight.disabled=!needsWeight;
        f.weight.required=needsWeight;
        const weightField=f.weight.closest('label');
        weightField.hidden=!needsWeight;
        weightField.style.display=needsWeight?'':'none';
        if(!needsWeight)f.weight.value='';
        if(!stockOptions.includes(f.stockUnit.value)){f.stockUnit.innerHTML=stockOptions.map(x=>`<option value="${x}">${displayDoseUnit(x)}/mL</option>`).join('');f.stock.value='';}
        const valueField=f.value.closest('label'),unitField=f.stock.closest('label');
        valueField.querySelector('span').textContent=f.mode.value==='direct'?'Dose já definida':'Velocidade da bomba';
        f.value.setAttribute('aria-label',f.mode.value==='direct'?'Dose já definida':'Velocidade da bomba');
        valueField.querySelector('.calc-unit').textContent=f.mode.value==='direct'?displayDoseUnit(f.unit.value):'mL/h';
        unitField.querySelector('.calc-unit').textContent=displayDoseUnit(f.stockUnit.value)+'/mL';
      };
      infusionUnits();
      form.addEventListener('input',invalidate);
      form.addEventListener('change',ev=>{if(current==='infusion'&&['mode','unit','stockUnit'].includes(ev.target.name)){if(ev.target.name==='mode'||ev.target.name==='unit')form.elements.value.value='';if(ev.target.name==='stockUnit')form.elements.stock.value='';infusionUnits();}invalidate();});
      workspace.querySelector('#calc-clear').addEventListener('click',()=>{form.reset();infusionUnits();invalidate();form.querySelector('input').focus();});
      form.addEventListener('submit',ev=>{
        ev.preventDefault();invalidate();
        try{
          const values={};for(const field of form.elements){if(!field.name||(current==='infusion'&&field.disabled))continue;values[field.name]=field.tagName==='INPUT'&&field.inputMode==='decimal'?readNumber(field):field.value;}
          const output=d.fn(values),view=d.result(output,values);
          copyText=d.title+'\n'+view.cards.map(([label,value,unit])=>label+': '+(typeof value==='number'?fmt(value):value)+' '+unit).join('\n')+'\n\n'+view.formula+'\n\nConferência reversa: '+view.reverse+(view.extra?'\n'+view.extra:'');
          results.innerHTML=`<div class="calc-results-heading"><span class="calc-kicker">RESULTADO</span><button type="button" class="calc-copy" id="calc-copy">Copiar cálculo</button></div><div class="calc-result-grid">${view.cards.map(([label,value,unit])=>`<div class="calc-result-card"><span>${esc(label)}</span><strong>${esc(typeof value==='number'?fmt(value):value)}</strong><small>${esc(unit)}</small></div>`).join('')}</div><details class="calc-math" open><summary>Memória de cálculo</summary><pre>${esc(view.formula)}</pre></details><div class="calc-reverse"><span>Conferência reversa</span><p>${esc(view.reverse)}</p></div>${view.extra?`<p class="calc-extra">${esc(view.extra)}</p>`:''}<p class="calc-rounding">Exibição arredondada; o cálculo usa a precisão completa.${current==='infusion'?' Ajuste a resolução da bomba e confira o preparo antes de administrar.':''}</p>`;
          results.querySelector('#calc-copy').addEventListener('click',async ev=>{if(current==='infusion'&&!copyText)return;try{await navigator.clipboard.writeText(copyText);ev.target.textContent='Copiado';}catch{ev.target.textContent='Selecione o texto para copiar';}});
        }catch(e){error.textContent=e.message;error.hidden=false;results.innerHTML='<div class="calc-empty"><h3>Confira as entradas</h3><p>O resultado anterior foi removido. Corrija os campos indicados para recalcular.</p></div>';}
      });
    };
    root.querySelectorAll('[data-calc]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.calc;render();}));
    render();
  }
  global.VMCalculators={...API,mount};
})(typeof window!=='undefined'?window:globalThis);
