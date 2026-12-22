let Engine;
let maintenanceResult = null;
let expansionResult = null;
let auditResult = null;
let exampleActive = false;
let toastTimer;
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const formatters = new Map();
function f(value, decimals = 2) {
  if (!Number.isFinite(value)) return '—';
  if (!formatters.has(decimals)) formatters.set(decimals, new Intl.NumberFormat('pt-BR', {maximumFractionDigits: decimals, minimumFractionDigits: 0}));
  return formatters.get(decimals).format(value);
}
function preciseTime(value) {
  return Number.isFinite(value) ? new Intl.NumberFormat('pt-BR', {maximumSignificantDigits: 21, useGrouping: false}).format(value) : '—';
}
function numeric(id, optional = false) {
  const raw = $(id).value.trim();
  if (!raw) return optional ? null : NaN;
  if (!/^-?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(raw)) return NaN;
  return Number(raw.replace(',', '.'));
}
function ageDays(prefix) {
  const value = numeric(prefix + '-age', true);
  if (value === null) return null;
  const unit = $(prefix + '-age-unit').value;
  return value * (unit === 'years' ? 365.25 : unit === 'months' ? 365.25 / 12 : 1);
}
function ageText(prefix) {
  const value = numeric(prefix + '-age', true);
  const units = {years: 'anos', months: 'meses', days: 'dias'};
  return value === null ? 'idade não informada' : f(value) + ' ' + units[$(prefix + '-age-unit').value];
}
function emptyResult(title, description) {
  return '<div class="empty-result"><span class="empty-icon" aria-hidden="true"><svg class="arrow-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><h2>' + esc(title) + '</h2><p>' + esc(description) + '</p><div class="empty-values"><span>Volume final</span><span>mL/h</span><span>Composição</span></div></div>';
}
function errorResult(errors) {
  return '<div class="error-result" role="alert"><h3>Revise os valores informados</h3>' + errors.map(e => '<p>' + esc(e) + '</p>').join('') + '</div>';
}
// Alertas de dose só na tela: linha "Alertas" do /ivac-aparencia.js (nunca entram em cópia, impressão ou receita).
const ivacAvisos=(()=>{const ativos=new Map(),pend=new Map();
 const reg=(A,id,nivel,texto,item)=>A.aviso({id,nivel,texto,item})||(nivel!=='teto'&&nivel!=='critico'&&nivel!=='offlabel'?A.aviso({id,nivel:'teto',texto,item}):null);
 const aplicar=(chave,lista,item='')=>{const A=globalThis.__ivacAparencia;if(!A?.aviso){if(lista&&lista.length)pend.set(chave,[lista,item]);else pend.delete(chave);return;}
  for(const id of ativos.get(chave)||[])A.limparAviso?.(id);ativos.delete(chave);const ids=[];
  (lista||[]).forEach((a,i)=>{const id=reg(A,chave+'#'+i,String(a.nivel||'aviso'),a.texto,item);if(id)ids.push(id);});if(ids.length)ativos.set(chave,ids);};
 aplicar.limpar=(prefixo='')=>{for(const k of new Set([...ativos.keys(),...pend.keys()]))if(k.startsWith(prefixo))aplicar(k,[]);};
 globalThis.addEventListener?.('load',()=>{for(const [k,[l,i]] of [...pend])aplicar(k,l,i);pend.clear();});
 return aplicar;})();
// Alertas (S1–S3): bloco só na tela (fora da cópia e da impressão) + linha "Alertas".
function alertBlock(key, list, item) { ivacAvisos(key, list || [], item); return list && list.length ? '<div class="alerta-dose" data-ivac-alerta role="note">' + list.map(a => '<p' + (a.nivel === 'critico' ? ' class="critico"' : '') + '>' + esc(a.texto) + '</p>').join('') + '</div>' : ''; }
function notices(warnings) {
  return warnings?.length ? '<div class="warning-list">' + warnings.map(w => '<p>' + esc(w) + '</p>').join('') + '</div>' : '';
}
function metric(label, value, unit, warn = false, decimals = 2) {
  return '<div class="mini-metric' + (warn ? ' warn' : '') + '"><span>' + esc(label) + '</span><div>' + f(value, decimals) + '</div><small>' + esc(unit) + '</small></div>';
}
function componentDescription(c) {
  if (c.id === 'sodium' || c.id === 'potassium') return f(Number(c.concentration), 3) + ' mEq/mL · ' + f(c.amount, 3) + ' mEq';
  return String((typeof c.concentration === 'number' ? f(c.concentration) + ' ' + (c.unit || '') : c.concentration) || (c.glucoseMgMl ? f(c.glucoseMgMl) + ' mg/mL de glicose' : 'Na 154 mEq/L'));
}
function compositionTable(components, volumeMl) {
  return '<table class="composition-table"><thead><tr><th scope="col">COMPONENTE / APRESENTAÇÃO</th><th scope="col">VOLUME</th></tr></thead><tbody>' + components.filter(c => c.volumeMl > 0 || c.id === 'base').map(c => '<tr><td>' + esc(c.name) + '<small>' + esc(componentDescription(c)) + '</small></td><td>' + f(c.volumeMl) + ' mL</td></tr>').join('') + '<tr class="total"><td>Volume final</td><td>' + f(volumeMl) + ' mL</td></tr></tbody></table>';
}
function maintenanceInput() {
  const preset = $('m-potassium-preset').value;
  return {
    weight: numeric('m-weight'), ageDays: ageDays('m'),
    percentage: $('m-percent').value === 'custom' ? numeric('m-custom-percent') : Number($('m-percent').value),
    volumeMl: numeric('m-manual', true), otherInputsMl: numeric('m-other'), durationHours: 24,
    base: $('m-base').value, sodiumTarget: numeric('m-na-target'), sodiumProduct: $('m-sodium-product').value,
    sodiumConcentration: numeric('m-na-concentration'),
    potassiumMode: preset === 'none' ? 'none' : preset === 'custom' ? $('m-potassium-mode').value : 'meqL',
    potassiumTarget: preset === 'none' ? 0 : preset === 'custom' ? numeric('m-potassium-target') : Number(preset),
    potassiumProduct: $('m-potassium-product').value, potassiumConcentration: numeric('m-k-concentration'),
    targetGir: numeric('m-gir', true), stages: Number($('m-stages').value), bagMaxMl: numeric('m-bag-max', true),
    clinicalReviewed: $('m-clinical').checked, labelsConfirmed: $('m-labels').checked, accessReviewed: $('m-labels').checked,
    potassiumReviewed: $('m-k-reviewed').checked, specialCondition: $('m-special').checked
  };
}
function syncMaintenanceFields() {
  $('custom-percent-wrap').hidden = $('m-percent').value !== 'custom';
  const withK = $('m-potassium-preset').value !== 'none';
  $('potassium-details').hidden = !withK;
  $('potassium-review').hidden = !withK;
  $('potassium-custom-fields').hidden = $('m-potassium-preset').value !== 'custom';
  const manual = $('m-manual').value.trim() !== '';
  $('m-percent').disabled = manual;
  $('m-custom-percent').disabled = manual;
}
function componentLine(components) {
  return components.filter(c => c.volumeMl > 0).map(c => c.name + ' ' + f(c.volumeMl) + ' mL' + ((c.id === 'sodium' || c.id === 'potassium') ? ' (' + f(Number(c.concentration), 3) + ' mEq/mL)' : '')).join(' + ');
}
function maintenanceProgrammedVolume(r) {
  return r.stages.reduce((total, stage) => total + stage.deliveredVolumeMl, 0);
}
function maintenanceProgrammedGir(r) {
  return r.stages.reduce((total, stage) => total + stage.effectiveGir * stage.durationHours, 0) / r.durationHours;
}
function maintenancePrescription(r) {
  let text = 'SOROTERAPIA DE MANUTENÇÃO\nPeso: ' + f(r.weight) + ' kg; idade: ' + ageText('m') + '.\n';
  if (r.stages.length === 1) {
    text += componentLine(r.components) + '.\nVolume final: ' + f(r.volumeMl) + ' mL. Via EV, em BIC a ' + f(r.flowMlHourRounded) + ' mL/h por 24 horas; programar volume a infundir de ' + f(r.volumeMl) + ' mL.\n';
  } else {
    text += 'Volume total: ' + f(r.volumeMl) + ' mL em 24 horas, dividido em ' + r.stages.length + ' etapas.\n';
    for (const s of r.stages) text += '\nEtapa ' + s.index + ': ' + componentLine(s.components) + '. Volume final ' + f(s.volumeMl) + ' mL. Via EV, em BIC a ' + f(s.flowMlHourRounded) + ' mL/h por ' + f(s.durationHours, 3) + ' horas; programar volume a infundir de ' + f(s.volumeMl) + ' mL. Na ' + f(s.final.sodiumMeqL, 3) + ' mEq/L; K ' + f(s.final.potassiumMeqL, 3) + ' mEq/L; glicose ' + f(s.final.glucosePercent, 3) + '%; TIG ' + f(s.effectiveGir, 3) + ' mg/kg/min nesta bolsa.\n';
  }
  text += '\nComposição final do conjunto: Na ' + f(r.final.sodiumMeqL) + ' mEq/L; K ' + f(r.final.potassiumMeqL) + ' mEq/L; Cl ' + f(r.final.chlorideMeqL) + ' mEq/L; glicose ' + f(r.final.glucosePercent, 3) + '%. TIG ' + (r.stages.length > 1 ? 'média nas etapas programadas: ' : 'na velocidade programada: ') + f(maintenanceProgrammedGir(r), 3) + ' mg/kg/min.';
  return text;
}
function maintenanceCalculation(r) {
  return 'CÁLCULO DE SOROTERAPIA — apoio à decisão\nPeso: ' + f(r.weight) + ' kg; ' + ageText('m') + '.\nHolliday–Segar: ' + f(r.basalMlDay) + ' mL/24 h. Meta escolhida: ' + f(r.targetMlDay) + ' mL/24 h (' + f(r.percentage) + '%).\nOutros aportes: ' + f(r.otherInputsMl) + ' mL/24 h. Residual IV: ' + f(r.ivMlDay) + ' mL/24 h. Vazão média de referência: ' + f(r.flowMlHourRounded) + ' mL/h. Soma de vazão × tempo das etapas programadas: ' + f(maintenanceProgrammedVolume(r), 3) + ' mL.\n' + componentLine(r.components) + '.\nNa ' + f(r.final.sodiumMeqL) + ' mEq/L; K ' + f(r.final.potassiumMeqL) + ' mEq/L; Cl ' + f(r.final.chlorideMeqL) + ' mEq/L; glicose ' + f(r.final.glucosePercent, 3) + '%; TIG média nas etapas programadas ' + f(maintenanceProgrammedGir(r), 3) + ' mg/kg/min.\nK: ' + f(r.final.potassiumMeqKgDay, 3) + ' mEq/kg/dia e ' + f(r.final.potassiumMeqKgHour, 4) + ' mEq/kg/h.\n' + (r.eligibility.eligible ? 'Revisões clínicas e de preparo declaradas pelo profissional; realizar dupla checagem humana antes da administração.' : 'Cálculo isolado. Conferências necessárias: ' + r.eligibility.reasons.join(' ')) + (r.warnings.length ? '\nObservações: ' + r.warnings.join(' ') : '');
}
function renderMaintenance() {
  syncMaintenanceFields(); ivacAvisos('soro-m', []);
  if (!$('m-weight').value.trim()) {
    maintenanceResult = null;
    $('maintenance-result').innerHTML = emptyResult('Comece pelo peso', 'Informe os dados ao lado. O preparo e a velocidade de infusão aparecem aqui, sem usar um paciente de exemplo.');
    return;
  }
  const r = Engine.calculateMaintenance(maintenanceInput()); maintenanceResult = r;
  if (!r.ok) { $('maintenance-result').innerHTML = errorResult(r.errors); return; }
  if (r.volumeMl === 0) { $('maintenance-result').innerHTML = emptyResult('Sem volume IV residual', 'Os demais aportes já completam a meta hídrica. Não há bolsa de manutenção a preparar neste cálculo.'); return; }
  const eligible = r.eligibility.eligible;
  const rx = eligible ? maintenancePrescription(r) : '';
  const componentsEquation = r.components.map(c => f(c.volumeMl)).join(' + ') + ' = ' + f(r.volumeMl) + ' mL';
  const stageContent = r.stages.length > 1 ? '<details class="result-details" id="stage-details"><summary>' + r.stages.length + ' etapas · ver preparo de cada bolsa</summary>' + r.stages.map(s => '<div class="stage-card"><h4>Etapa ' + s.index + ' · ' + f(s.volumeMl) + ' mL / ' + f(s.durationHours, 3) + ' h</h4><p>' + esc(componentLine(s.components)) + '.</p><p>BIC: ' + f(s.flowMlHourRounded) + ' mL/h. Na ' + f(s.final.sodiumMeqL, 3) + ' mEq/L; K ' + f(s.final.potassiumMeqL, 3) + ' mEq/L (' + f(s.potassiumMeqHourProgrammed, 5) + ' mEq/h na vazão programada)' + (s.final.potassiumMeqL > 40.1 || s.potassiumMeqHourProgrammed > 10.01 ? ' · acima da trava de rotina do módulo' : '') + '; glicose ' + f(s.final.glucosePercent, 3) + '%; TIG ' + f(s.effectiveGir, 3) + ' mg/kg/min.</p></div>').join('') + '<p>A última etapa absorve as diferenças de arredondamento. Conferir cada bolsa e o volume programado.</p></details>' : '';
  const statusText = eligible ? 'Cálculo e fechamento conferidos.' + (r.reviewsRegistered ? ' Revisões clínicas e de preparo registradas pelo profissional.' : '') : 'Cálculo disponível. Para gerar a prescrição: ' + r.eligibility.reasons.join(' ');
  $('maintenance-result').innerHTML = (exampleActive ? '<div class="example-flag">EXEMPLO DEMONSTRATIVO · não representa um paciente avaliado.</div>' : '') +
    '<article class="result-card"><div class="result-hero"><div class="result-topline"><span>RESULTADO / MANUTENÇÃO</span><span class="result-status">CÁLCULO MATEMÁTICO</span></div><div class="metric-main"><span class="value" id="m-rate-value">' + f(r.flowMlHourRounded) + '</span><span class="unit">mL/h</span></div><p class="metric-caption">' + (r.stages.length > 1 ? 'Velocidade média de referência; conferir BIC de cada etapa' : 'Velocidade para bomba de infusão contínua') + '</p><div class="hero-grid"><div><span>VOLUME IV / 24 H</span><div>' + f(r.ivMlDay) + ' <small>mL</small></div></div><div><span>META HÍDRICA / BASAL</span><div>' + f(r.percentage) + '<small>% de ' + f(r.basalMlDay) + ' mL</small></div></div></div></div>' +
    '<div class="result-body"><h3>Composição em 24 horas<span>' + f(r.weight) + ' kg · ' + esc(ageText('m')) + '</span></h3>' + compositionTable(r.components, r.volumeMl) +
    '<div class="metrics-grid">' + metric('SÓDIO FINAL', r.final.sodiumMeqL, 'mEq/L', r.final.sodiumMeqL < 130.5 || r.final.sodiumMeqL > 154.5) + metric('POTÁSSIO FINAL', r.final.potassiumMeqL, 'mEq/L', r.final.potassiumMeqL > 40.1) + metric(r.stages.length > 1 ? 'TIG MÉDIA DAS ETAPAS' : 'TIG EFETIVA', maintenanceProgrammedGir(r), 'mg/kg/min', false, 3) + '</div>' +
    '<p class="result-note">Glicose final: ' + f(r.final.glucosePercent, 3) + '% · Cl: ' + f(r.final.chlorideMeqL) + ' mEq/L. O sódio e a glicose já presentes na base estão incluídos. Volume dos aditivos descontado da base.</p>' +
    notices(r.warnings) + alertBlock('soro-m', r.eligibility.alerts, 'Manutenção') + '<div class="status-line' + (eligible ? '' : ' pending') + '">' + esc(statusText) + '</div>' + stageContent +
    '<details class="result-details"><summary>Cálculo aberto e checagem reversa</summary><p>Basal: ' + f(r.basalMlDay) + ' mL/24 h → meta ' + f(r.targetMlDay) + ' mL − outros aportes ' + f(r.otherInputsMl) + ' mL = ' + f(r.ivMlDay) + ' mL/24 h.<br>' + f(r.volumeMl) + ' ÷ 24 = ' + f(r.flowMlHour, 5) + ' mL/h.<br>Componentes: ' + componentsEquation + '.</p><div class="reverse-grid"><div>Na total<span>' + f(r.final.sodiumMeq, 3) + ' mEq</span></div><div>Na por peso<span>' + f(r.final.sodiumMeqKgDay, 3) + ' mEq/kg/dia</span></div><div>K total<span>' + f(r.final.potassiumMeq, 3) + ' mEq</span></div><div>K por peso<span>' + f(r.final.potassiumMeqKgDay, 3) + ' mEq/kg/dia</span></div><div>Velocidade de K<span>' + f(r.final.potassiumMeqKgHour, 4) + ' mEq/kg/h</span></div><div>Glicose total<span>' + f(r.final.glucoseGrams, 3) + ' g</span></div></div><p>TIG = ' + f(r.final.glucoseMgMl, 4) + ' mg/mL × ' + f(r.flowMlHourRounded) + ' mL/h ÷ (' + f(r.weight) + ' kg × 60) = ' + f(r.effectiveGir ?? r.final.gir, 4) + ' mg/kg/min (conferência pela vazão média global). ' + (r.stages.length > 1 ? 'A TIG individual considera a composição e a vazão próprias de cada bolsa; sua média temporal é ' + f(maintenanceProgrammedGir(r), 4) + ' mg/kg/min. ' : '') + '<br>Regra 4–2–1 aproximada: ' + f(r.hourly421) + ' mL/h. Ela não substitui o volume diário dividido por 24.</p><p>' + (r.stages.length > 1 ? 'Soma de vazão arredondada × duração de cada etapa: ' + f(maintenanceProgrammedVolume(r), 3) + ' mL (diferença ' + f(maintenanceProgrammedVolume(r) - r.volumeMl, 3) + ' mL). A vazão média global × 24 resulta em ' + f(r.deliveredVolumeMl, 3) + ' mL e não representa a soma das programações individuais.' : 'Bomba arredondada: ' + f(r.flowMlHourRounded) + ' × 24 = ' + f(r.deliveredVolumeMl, 3) + ' mL (diferença ' + f(r.deliveredVolumeMl - r.volumeMl, 3) + ' mL).') + ' Programar também o volume a infundir e ajustar à resolução do equipamento.</p><p>Consumo no fluxo exato: 6 h = ' + f(r.ivMlDay / 4) + ' mL; 12 h = ' + f(r.ivMlDay / 2) + ' mL. Equipo de 20 gotas/mL: ' + f(r.dropsMin) + ' gotas/min; de 60 microgotas/mL: ' + f(r.microdropsMinAt60) + ' microgotas/min. Gotejamento é conferência aproximada; priorizar BIC para eletrólitos.</p></details>' +
    (rx ? '<details class="result-details" open><summary>Prescrição para copiar</summary><div class="prescription-text" id="maintenance-prescription">' + esc(rx) + '</div></details>' : '') +
    '<div class="button-row"><button type="button" class="primary-button" id="copy-prescription" ' + (eligible ? '' : 'disabled') + '>Copiar prescrição</button><button type="button" class="secondary-button" id="copy-calculation">Copiar cálculo</button></div></div></article>';
  $('copy-calculation').addEventListener('click', () => copy(maintenanceCalculation(maintenanceResult)));
  $('copy-prescription').addEventListener('click', () => { const fresh = Engine.calculateMaintenance(maintenanceInput()); if (fresh.ok && fresh.eligibility.eligible && !exampleActive) copy(maintenancePrescription(fresh)); else if (exampleActive) toast('Exemplo demonstrativo: use Copiar cálculo ou informe dados reais.'); else renderMaintenance(); });
  if (exampleActive) $('copy-prescription').disabled = true;
}
function expansionInput() {
  const choice = $('e-dose').value;
  return {
    weight: numeric('e-weight'), ageDays: ageDays('e'),
    doseMlKg: choice === 'custom' ? numeric('e-custom') : choice === 'nice-sepsis' ? 10 : Number(choice),
    protocol: choice === 'nice-sepsis' ? 'nice-sepsis' : 'generic',
    minutes: numeric('e-time'), previousVolumeMl: numeric('e-previous'),
    clinicalReviewed: $('e-reviewed').checked, specialCondition: $('e-special').checked
  };
}
function expansionDoseText(r) {
  if (r.protocol === 'nice-sepsis') {
    return 'NICE NG254: 10 mL/kg, máximo 250 mL por bolus; dose efetiva ' + f(r.reverseDoseMlKg, 3) + ' mL/kg';
  }
  return f(r.doseMlKg) + ' mL/kg para ' + f(r.weight) + ' kg';
}
function expansionPrescription(r) {
  return $('e-fluid').value + ' ' + f(r.volumeMl) + ' mL (' + expansionDoseText(r) + '), EV em ' + preciseTime(r.minutes) + ' minutos. Se administrado em BIC, ajustar a ' + f(r.flowMlHourRounded) + ' mL/h e programar volume a infundir de ' + f(r.volumeMl) + ' mL. Reavaliar perfusão e sinais de sobrecarga após este bolus, antes de qualquer nova expansão.';
}
function renderExpansion() {
  ivacAvisos('soro-e', []);
  $('e-custom-wrap').hidden = $('e-dose').value !== 'custom';
  if (!$('e-weight').value.trim() || !$('e-time').value.trim()) {
    expansionResult = null;
    $('expansion-result').innerHTML = emptyResult('Volume e tempo, juntos', 'Informe peso e tempo de administração. O total acumulado será mostrado sem sugerir repetição automática.');
    return;
  }
  const r = Engine.calculateExpansion(expansionInput()); expansionResult = r;
  if (!r.ok) { $('expansion-result').innerHTML = errorResult(r.errors); return; }
  const caption = r.protocol === 'nice-sepsis'
    ? 'Menor valor entre ' + f(r.weight) + ' kg × 10 mL/kg e 250 mL · NICE NG254'
    : f(r.weight) + ' kg × ' + f(r.doseMlKg) + ' mL/kg';
  const status = r.eligibility.eligible
    ? (r.reviewsRegistered ? 'Indicação e condições de administração registradas pelo profissional.' : 'Cálculo conferido.') + (r.protocol === 'nice-sepsis' ? ' Aplicado o protocolo NICE NG254 para suspeita de sepse em menores de 16 anos.' : '')
    : r.eligibility.reasons.join(' ');
  $('expansion-result').innerHTML =
    '<article class="result-card"><div class="result-hero"><div class="result-topline"><span>RESULTADO / EXPANSÃO</span><span>DOSE ÚNICA</span></div>' +
    '<div class="metric-main"><span class="value">' + f(r.volumeMl) + '</span><span class="unit">mL</span></div>' +
    '<p class="metric-caption">' + esc(caption) + '</p><div class="hero-grid"><div><span>VELOCIDADE EM BIC</span><div>' + f(r.flowMlHourRounded) + ' <small>mL/h</small></div></div>' +
    '<div><span>TEMPO ESCOLHIDO</span><div>' + preciseTime(r.minutes) + ' <small>min</small></div></div></div></div>' +
    '<div class="result-body"><h3>Acumulado após este bolus</h3><div class="metrics-grid">' +
    metric('VOLUME ACUMULADO', r.cumulativeVolumeMl, 'mL') + metric('POR PESO', r.cumulativeMlKg, 'mL/kg', r.cumulativeMlKg >= 40) + metric('JÁ ADMINISTRADO', r.previousVolumeMl, 'mL') +
    '</div><p class="result-note">Referências matemáticas contextuais: 40 mL/kg = ' + f(r.reference40Ml) + ' mL; 60 mL/kg = ' + f(r.reference60Ml) + ' mL. Não constituem meta ou indicação de administrar esses volumes.</p>' +
    notices(r.warnings) + alertBlock('soro-e', r.eligibility.alerts, 'Expansão') + '<div class="status-line' + (r.eligibility.eligible ? '' : ' pending') + '">' + esc(status) + '</div>' +
    '<p class="result-note">' + f(r.volumeMl) + ' × 60 ÷ ' + preciseTime(r.minutes) + ' = ' + f(r.flowMlHourRounded) + ' mL/h. Checagem reversa: ' + f(r.volumeMl) + ' ÷ ' + f(r.weight) + ' = ' + f(r.reverseDoseMlKg, 3) + ' mL/kg efetivamente administrados. Bomba arredondada × tempo = ' + f(r.deliveredVolumeMl, 3) + ' mL. Confirmar capacidade e resolução do equipamento.</p>' +
    (r.eligibility.eligible ? '<div class="prescription-text">' + esc(expansionPrescription(r)) + '</div>' : '') +
    '<div class="button-row"><button type="button" class="primary-button" id="copy-expansion" ' + (r.eligibility.eligible ? '' : 'disabled') + '>Copiar administração</button><button type="button" class="secondary-button" id="copy-expansion-calculation">Copiar cálculo</button></div></div></article>';
  $('copy-expansion').addEventListener('click', () => {
    const fresh = Engine.calculateExpansion(expansionInput());
    if (fresh.ok && fresh.eligibility.eligible) copy(expansionPrescription(fresh));
    else renderExpansion();
  });
  $('copy-expansion-calculation').addEventListener('click', () => copy(
    'CÁLCULO DE EXPANSÃO — ' + f(r.weight) + ' kg; ' + ageText('e') + '.\n' +
    expansionDoseText(r) + '. Volume: ' + f(r.volumeMl) + ' mL. Tempo escolhido: ' + preciseTime(r.minutes) + ' min; BIC: ' + f(r.flowMlHourRounded) + ' mL/h.\n' +
    'Acumulado após o bolus: ' + f(r.cumulativeVolumeMl) + ' mL (' + f(r.cumulativeMlKg) + ' mL/kg).\n' +
    (r.eligibility.eligible ? 'Reavaliar após este bolus.' : r.eligibility.reasons.join(' ')) +
    (r.warnings.length ? '\nObservações: ' + r.warnings.join(' ') : '')
  ));
}
function renderAudit() {
  if (!$('a-weight').value.trim() || !$('a-base-volume').value.trim()) {auditResult=null;$('audit-result').innerHTML=emptyResult('Conferência independente', 'Informe os volumes efetivos. A calculadora soma o que está em cada componente, inclusive sódio e glicose da base.');return;}
  const base=Engine.PRODUCTS.bases[$('a-base').value];
  const naVolume=numeric('a-na-volume'), kVolume=numeric('a-k-volume');
  const na=naVolume===0?0:numeric('a-na-concentration'), k=kVolume===0?0:numeric('a-k-concentration');
  if(!Number.isFinite(naVolume)||!Number.isFinite(kVolume)||naVolume<0||kVolume<0||(naVolume>0&&(!Number.isFinite(na)||na<=0))||(kVolume>0&&(!Number.isFinite(k)||k<=0))){auditResult=null;$('audit-result').innerHTML=errorResult(['Informe volumes não negativos e, para cada eletrólito utilizado, uma concentração maior que zero conforme o rótulo.']);return;}
  const components=[{id:'base',name:base.name,volumeMl:numeric('a-base-volume'),sodiumMeqMl:base.sodium,chlorideMeqMl:base.chloride,glucoseMgMl:base.glucose,concentration:base.glucose+' mg/mL de glicose'}, {id:'sodium',name:'NaCl concentrado',volumeMl:numeric('a-na-volume'),sodiumMeqMl:na,chlorideMeqMl:na,concentration:na},{id:'potassium',name:'KCl concentrado',volumeMl:numeric('a-k-volume'),potassiumMeqMl:k,chlorideMeqMl:k,concentration:k},{id:'glucose50',name:'Glicose 50%',volumeMl:numeric('a-glucose-volume'),glucoseMgMl:500,concentration:'500 mg/mL'}];
  const r=Engine.auditMixture({weight:numeric('a-weight'),durationHours:numeric('a-hours'),expectedVolumeMl:numeric('a-expected',true),components});auditResult=r;
  if(!r.ok){$('audit-result').innerHTML=errorResult(r.errors);return;}
  const tonic=r.final.sodiumMeqL>=131 && r.final.sodiumMeqL<=154?'Faixa de sódio compatível com a manutenção isotônica de referência.':'Sódio fora da faixa isotônica de referência (131–154 mEq/L).';
  $('audit-result').innerHTML='<article class="result-card"><div class="result-hero"><div class="result-topline"><span>COMPOSIÇÃO / CONFERÊNCIA</span><span>CÁLCULO ISOLADO</span></div><div class="metric-main"><span class="value">'+f(r.volumeMl)+'</span><span class="unit">mL</span></div><p class="metric-caption">Soma de todos os componentes</p><div class="hero-grid"><div><span>FLUXO CALCULADO</span><div>'+f(r.flowMlHour)+' <small>mL/h</small></div></div><div><span>DURAÇÃO</span><div>'+f(r.durationHours)+' <small>horas</small></div></div></div></div><div class="result-body"><div class="metrics-grid">'+metric('SÓDIO',r.final.sodiumMeqL,'mEq/L')+metric('POTÁSSIO',r.final.potassiumMeqL,'mEq/L',r.final.potassiumMeqL>40.1)+metric('CLORETO',r.final.chlorideMeqL,'mEq/L')+metric('GLICOSE',r.final.glucosePercent,'%')+metric('TIG',r.final.gir,'mg/kg/min',false,3)+metric('K POR HORA',r.final.potassiumMeqKgHour,'mEq/kg/h',false,4)+'</div>'+notices(r.warnings)+'<div class="status-line pending">'+esc(tonic)+' A conferência matemática não valida a indicação ou o preparo.</div><div class="reverse-grid"><div>Na total<span>'+f(r.final.sodiumMeq,3)+' mEq</span></div><div>K total<span>'+f(r.final.potassiumMeq,3)+' mEq</span></div><div>K por dia<span>'+f(r.final.potassiumMeqKgDay,3)+' mEq/kg/dia</span></div><div>Glicose total<span>'+f(r.final.glucoseGrams,3)+' g</span></div></div><p class="result-note">TIG: '+f(r.final.glucoseMgMl,3)+' mg/mL × '+f(r.flowMlHour,3)+' mL/h ÷ ('+f(r.weight)+' × 60). Sem checagem de estabilidade ou compatibilidade.</p><div class="button-row"><button type="button" class="secondary-button" id="copy-audit">Copiar conferência</button></div></div></article>';
  $('copy-audit').addEventListener('click',()=>copy('CONFERÊNCIA MATEMÁTICA DE MISTURA\nPeso '+f(r.weight)+' kg. Volume total '+f(r.volumeMl)+' mL em '+f(r.durationHours)+' h = '+f(r.flowMlHour)+' mL/h.\nNa '+f(r.final.sodiumMeqL)+' mEq/L; K '+f(r.final.potassiumMeqL)+' mEq/L; Cl '+f(r.final.chlorideMeqL)+' mEq/L.\nGlicose '+f(r.final.glucosePercent,3)+'%; TIG '+f(r.final.gir,3)+' mg/kg/min.\nK '+f(r.final.potassiumMeqKgDay,3)+' mEq/kg/dia; '+f(r.final.potassiumMeqKgHour,4)+' mEq/kg/h.\n'+tonic+'\nCálculo isolado: indicação, rótulo, compatibilidade, estabilidade e acesso dependem de conferência profissional.'));
}
function toast(message) {clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,4200);}
async function copy(text) {
  try {await navigator.clipboard.writeText(text);toast('Texto copiado.');}
  catch {
    const area=document.createElement('textarea');area.value=text;area.style.position='fixed';area.style.opacity='0';document.body.append(area);area.select();
    const success=document.execCommand('copy');area.remove();toast(success?'Texto copiado.':'A cópia não foi permitida pelo navegador. Selecione o texto visível.');
  }
}
function route() {
  const name=location.hash.slice(1)||'manutencao';const valid=['manutencao','expansao','conferencia','referencias'].includes(name)?name:'manutencao';
  document.querySelectorAll('.view').forEach(view=>view.hidden=view.id!=='view-'+valid);
  document.querySelectorAll('[data-view]').forEach(link=>{link.classList.toggle('active',link.dataset.view===valid);if(link.dataset.view===valid)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
  document.title=(valid==='manutencao'?'Soroterapia Simplificado':({expansao:'Expansão',conferencia:'Conferir mistura',referencias:'Fontes e documentos'})[valid]+' · Soroterapia Simplificado');
}
async function loadSources() {
  try {
    const response=await fetch('sources.json?v=20261125-sites-v110');if(!response.ok)throw new Error('Fontes indisponíveis');const data=await response.json();
    $('source-documents').innerHTML=data.documents.map((doc,index)=>'<article class="document-card"><span class="file-type">'+esc(doc.type)+' / '+esc(doc.note)+'</span><h3>'+esc(doc.title)+'</h3><p>'+esc(doc.description)+'</p><div class="document-links"><a href="'+esc(doc.url)+'" target="_blank" rel="noopener noreferrer" '+(doc.type==='MD'?'download':'')+'>Abrir resumo <svg class="arrow-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a><button type="button" data-document="'+index+'">Ler conteúdo</button></div></article>').join('');
    $('official-sources').innerHTML=data.references.map(ref=>'<div class="source-item"><div><a href="'+esc(ref.url)+'" target="_blank" rel="noopener noreferrer">'+esc(ref.title)+' <svg class="arrow-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M4 4h8v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a><p>'+esc(ref.scope)+'</p></div><span>'+esc(ref.date)+'</span></div>').join('');
    document.querySelectorAll('[data-document]').forEach(button=>button.addEventListener('click',()=>{const doc=data.documents[Number(button.dataset.document)];$('document-title').textContent=doc.title;$('document-content').textContent=doc.text;$('document-dialog').showModal();}));
  } catch { const message='<p>Não foi possível carregar as fontes. Recarregue a página para tentar novamente; os dados de cálculo permanecem locais.</p>'; $('source-documents').innerHTML=message; $('official-sources').innerHTML=message; }
}
async function start() {
  Engine=await import('./engine.js?v=20261124-v110');const sentinels=Engine.runSentinels();
  if(!sentinels.ok)throw new Error('Falha na conferência interna do motor. Resultados indisponíveis.');
  window.addEventListener('hashchange',route);route();
  document.querySelectorAll('form').forEach(form=>form.addEventListener('submit',event=>event.preventDefault()));
  $('maintenance-form').addEventListener('input',event=>{
    if(!['m-clinical','m-labels','m-k-reviewed'].includes(event.target.id)){$('m-clinical').checked=false;$('m-labels').checked=false;$('m-k-reviewed').checked=false;exampleActive=false;}
    if(event.target.id==='m-sodium-product')$('m-na-concentration').value=Engine.PRODUCTS.sodium[event.target.value].concentration;
    if(event.target.id==='m-potassium-product')$('m-k-concentration').value=Engine.PRODUCTS.potassium[event.target.value].concentration;
    renderMaintenance();
  });
  $('reset-maintenance').addEventListener('click',()=>{$('maintenance-form').reset();exampleActive=false;renderMaintenance();$('m-weight').focus();});
  $('load-example').addEventListener('click',()=>{$('maintenance-form').reset();$('m-weight').value='12';$('m-age').value='2';$('m-age-unit').value='years';exampleActive=true;renderMaintenance();});
  $('expansion-form').addEventListener('input',event=>{if(event.target.id!=='e-reviewed')$('e-reviewed').checked=false;renderExpansion();});
  $('audit-form').addEventListener('input',event=>{if(event.target.id==='a-na-product')$('a-na-concentration').value=event.target.value;if(event.target.id==='a-k-product')$('a-k-concentration').value=event.target.value;renderAudit();});
  $('print-button').addEventListener('click',()=>window.print());
  $('close-document').addEventListener('click',()=>$('document-dialog').close());
  $('document-dialog').addEventListener('click',event=>{if(event.target===$('document-dialog'))$('document-dialog').close();});
  renderMaintenance();renderExpansion();renderAudit();await loadSources();
}
start().catch(error=>{for(const id of ['maintenance-result','expansion-result','audit-result'])$(id).innerHTML='<div class="js-error">O cálculo não iniciou: '+esc(error.message)+'. Recarregue a página; não utilize resultados anteriores.</div>';});
