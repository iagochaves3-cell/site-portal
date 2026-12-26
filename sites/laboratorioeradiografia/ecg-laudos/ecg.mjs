/**
 * Motor puro para apoio à descrição de ECG. Não interpreta imagens.
 * Sem React, rede, persistência ou inferência de achados ausentes.
 * Referências: SBC 2022; RCH Basic Paediatric ECG; FDA E14; AHA ALS 2025.
 */

                                                              
                                                       
                                
                           
                      
                      
                      
                       
 
                                 
                           
                      
                              
                           
                     
                                 
                      
                      
                       
                           
                               
                             
                                 
                   
                                      
                     
 
                            
                          
                          
                      
                            
                             
 
                             
                          
                          
                      
                            
                             
                      
                           
                            
                             
                             
                                 
                   
                                      
                     
 
                                                               
                       
                          
                   
                      
               
                    
                   
                  
                            
                      
                 
                         
              
                 
                      
                 
                        
                                
                           
                 
                              
                    
                              
 
                               
               
                  
                     
                    
                   
                            
 

const NUMBER_PATTERN = /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/;
const LABELS                         = {
  heartRate: 'Frequência cardíaca', rrMs: 'RR', prMs: 'PR', qrsMs: 'QRS',
  qtMs: 'QT', speedMmS: 'Velocidade', gainMmMv: 'Ganho', rrMm: 'Distância RR',
  durationMm: 'Distância temporal', amplitudeMm: 'Altura da amplitude',
};

/** Ausente retorna null; inválido retorna NaN. Não aceita texto numérico parcial. */
export function parseNumeric(value         )                {
  if (value === null || value === undefined) return null;
  if (typeof value === 'number') return Number.isFinite(value) ? value : NaN;
  if (typeof value !== 'string') return NaN;
  const normalized = value.trim().replace(/^−/, '-');
  if (!normalized) return null;
  if (!NUMBER_PATTERN.test(normalized)) return NaN;
  const number = Number(normalized.replace(',', '.'));
  return Number.isFinite(number) ? number : NaN;
}

function positive(value         , key        , errors          , fieldErrors                        )                {
  const number = parseNumeric(value);
  if (number === null) return null;
  if (!Number.isFinite(number) || number <= 0) {
    const message = `${LABELS[key] || key}: informe um número finito maior que zero, sem separador de milhar.`;
    errors.push(message);
    fieldErrors[key] = message;
    return null;
  }
  return number;
}

function finiteResult(value        , key        , errors          , fieldErrors                        )                {
  if (Number.isFinite(value) && value > 0) return value;
  const message = `${LABELS[key] || key}: resultado fora da representação numérica; confira valores e unidades.`;
  errors.push(message);
  fieldErrors[key] = message;
  return null;
}

export function formatNumber(value                           , maximumFractionDigits = 1)         {
  if (value === null || value === undefined || !Number.isFinite(value)) return 'não informado';
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits, minimumFractionDigits: 0, useGrouping: false }).format(value);
}

/** RR informado prevalece. RR inválido não recebe fallback silencioso para FC. */
export function calculateIntervals(input                = {})                 {
  const errors           = [];
  const warnings           = [];
  const fieldErrors                         = {};
  const keys = ['heartRate', 'rrMs', 'qtMs', 'prMs', 'qrsMs']         ;
  const values                                             = { heartRate: null, rrMs: null, qtMs: null, prMs: null, qrsMs: null };
  for (const key of keys) values[key] = positive(input[key], key, errors, fieldErrors);
  let rrMs = values.rrMs;
  let rrSource           = rrMs !== null ? 'measured' : null;
  if (rrMs === null && !fieldErrors.rrMs && values.heartRate !== null) {
    rrMs = finiteResult(60000 / values.heartRate, 'rrMs', errors, fieldErrors);
    if (rrMs !== null) rrSource = 'heartRate';
  }
  const rrSeconds = rrMs === null ? null : finiteResult(rrMs / 1000, 'rrMs', errors, fieldErrors);
  const heartRateFromRR = rrSeconds === null ? null : finiteResult(60 / rrSeconds, 'heartRateFromRR', errors, fieldErrors);
  let QTcBazett                = null;
  let QTcFridericia                = null;
  if (values.qtMs !== null && rrMs !== null && values.qtMs >= rrMs) {
    warnings.push('QT igual ou maior que RR: confira medidas, unidades e ciclo utilizado. A medida manual permanece no laudo; QTc não calculado.');
  } else if (values.qtMs !== null && rrSeconds !== null) {
    QTcBazett = finiteResult(values.qtMs / Math.sqrt(rrSeconds), 'QTcBazett', errors, fieldErrors);
    QTcFridericia = finiteResult(values.qtMs / Math.cbrt(rrSeconds), 'QTcFridericia', errors, fieldErrors);
  } else if (values.qtMs !== null) {
    warnings.push('QTc não calculado: informe RR medido válido ou frequência cardíaca válida.');
  }
  if (rrSource === 'measured' && values.heartRate !== null && heartRateFromRR !== null && Math.abs(values.heartRate - heartRateFromRR) > 0.5) {
    // Meia unidade da FC exibida: tolerância numérica, não limiar clínico.
    warnings.push(`FC informada: ${formatNumber(values.heartRate)} bpm; FC correspondente ao RR: ${formatNumber(heartRateFromRR)} bpm. O QTc usa o RR informado; confira se QT e RR representam o mesmo ciclo.`);
  }
  if (QTcBazett !== null || QTcFridericia !== null) {
    warnings.push('Bazett pode supercorrigir o QTc em frequências elevadas e subcorrigi-lo em frequências baixas. Interprete as fórmulas no contexto do ritmo e da medida manual.');
    const marked           = [];
    if (QTcBazett !== null && QTcBazett >= 500) marked.push(`Bazett: ${formatNumber(QTcBazett)} ms`);
    if (QTcFridericia !== null && QTcFridericia >= 500) marked.push(`Fridericia: ${formatNumber(QTcFridericia)} ms`);
    if (marked.length) warnings.push(`QTc calculado ≥500 ms (${marked.join('; ')}): atenção. Conferir medida manual, frequência/ritmo, medicamentos e eletrólitos; correlacionar com sintomas e contexto. Este aviso não estabelece diagnóstico.`);
  }
  return { heartRate: values.heartRate, rrMs, measuredRrMs: values.rrMs, rrSeconds, rrSource, heartRateFromRR, qtMs: values.qtMs, prMs: values.prMs, qrsMs: values.qrsMs, QTcBazett, QTcFridericia, qtcBazettMs: QTcBazett, qtcFridericiaMs: QTcFridericia, errors, fieldErrors, warnings };
}

/** Distâncias físicas do papel; nunca pixels ou dimensões da tela. */
export function calculateGrid(input            = {})             {
  const errors           = [];
  const warnings           = [];
  const fieldErrors                         = {};
  const keys = ['speedMmS', 'gainMmMv', 'rrMm', 'durationMm', 'amplitudeMm']         ;
  const values                                             = { speedMmS: null, gainMmMv: null, rrMm: null, durationMm: null, amplitudeMm: null };
  for (const key of keys) values[key] = positive(input[key], key, errors, fieldErrors);
  const { speedMmS, gainMmMv, rrMm, durationMm, amplitudeMm } = values;
  let rrMs                = null, heartRate                = null, durationMs                = null, amplitudeMv                = null;
  let timePerMmMs                = null, millivoltsPerMm                = null;
  if (speedMmS !== null) {
    timePerMmMs = finiteResult(1000 / speedMmS, 'timePerMmMs', errors, fieldErrors);
    if (rrMm !== null) {
      rrMs = finiteResult(rrMm / speedMmS * 1000, 'rrMs', errors, fieldErrors);
      heartRate = rrMs === null ? null : finiteResult(60000 / rrMs, 'heartRate', errors, fieldErrors);
    }
    if (durationMm !== null) durationMs = finiteResult(durationMm / speedMmS * 1000, 'durationMs', errors, fieldErrors);
  } else if (rrMm !== null || durationMm !== null) warnings.push('Selecione e confira a velocidade do traçado para converter distâncias em tempo ou frequência.');
  if (gainMmMv !== null) {
    millivoltsPerMm = finiteResult(1 / gainMmMv, 'millivoltsPerMm', errors, fieldErrors);
    if (amplitudeMm !== null) amplitudeMv = finiteResult(amplitudeMm / gainMmMv, 'amplitudeMv', errors, fieldErrors);
  } else if (amplitudeMm !== null) warnings.push('Selecione e confira o ganho do traçado para converter altura em amplitude.');
  return { ...values, rrMs, heartRate, durationMs, amplitudeMv, timePerMmMs, millivoltsPerMm, errors, fieldErrors, warnings };
}

function text(value         )         { return typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : ''; }
function compact(value         )         { return text(value).replace(/\s+/g, ' '); }
function formatDate(value         )                                             {
  const raw = compact(value);
  if (!raw) return { value: null, invalid: false };
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  const br = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(raw);
  let year        , month        , day        ;
  if (iso) { year = Number(iso[1]); month = Number(iso[2]); day = Number(iso[3]); }
  else if (br) { day = Number(br[1]); month = Number(br[2]); year = Number(br[3]); }
  else return { value: null, invalid: true };
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const maxDay = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  if (year < 1 || !maxDay || day < 1 || day > maxDay) return { value: null, invalid: true };
  return { value: `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${String(year).padStart(4, '0')}`, invalid: false };
}

function ageInfo(data             , errors          )                                                       {
  const age = parseNumeric(data.ageValue);
  if (age === null) return { label: 'não informada', adult: data.population === 'adult', neonatal: data.population === 'neonatal' };
  const units                                   = { days: ['dia', 'dias'], months: ['mês', 'meses'], years: ['ano', 'anos'] };
  const unit = data.ageUnit || '';
  if (!Number.isFinite(age) || age < 0 || !units[unit]) {
    errors.push('Idade: informe número não negativo e unidade (dias, meses ou anos).');
    return { label: 'não informada (valor inválido)', adult: false, neonatal: false };
  }
  const adultByAge = (unit === 'years' && age >= 18) || (unit === 'months' && age >= 216) || (unit === 'days' && age >= 6575);
  const pediatricByAge = (unit === 'years' && age < 18) || (unit === 'months' && age < 216) || (unit === 'days' && age < 6573);
  if (unit === 'days' && age >= 6573 && age < 6575 && !data.population) {
    // A leap-day count can move the 18th birthday across this two-day band.
    return { label: `${formatNumber(age, 2)} dias`, adult: false, neonatal: false };
  }
  const neonatalByAge = unit === 'days' && age < 28;
  const neonatalConflict = data.population === 'neonatal' && ((unit === 'years' || unit === 'months') ? age >= 1 : age >= 28);
  const conflict = (data.population === 'adult' && pediatricByAge) || (data.population === 'pediatric' && adultByAge) || neonatalConflict;
  if (conflict) errors.push('Faixa etária selecionada e idade informada divergem; confirme o contexto antes de aplicar referências etárias.');
  const adult = !conflict && data.population !== 'pediatric' && data.population !== 'neonatal' && !pediatricByAge && (adultByAge || data.population === 'adult');
  return { label: `${formatNumber(age, 2)} ${units[unit][age === 1 ? 0 : 1]}`, adult, neonatal: !conflict && (neonatalByAge || data.population === 'neonatal') };
}

function axisLabel(value         , errors          )         {
  const raw = typeof value === 'number' ? String(value) : compact(value);
  if (!raw) return 'não informado';
  const number = parseNumeric(raw.replace(/°$/, '').trim());
  if (number !== null && Number.isFinite(number)) {
    if (number < -180 || number > 180) { errors.push('Eixo QRS: use graus entre −180° e +180°, ou uma descrição textual explícita.'); return 'não informado (valor inválido)'; }
    return `${formatNumber(number)}°`;
  }
  if (/^[\d.,+−\-\s°]+$/.test(raw)) { errors.push('Eixo QRS: formato numérico inválido.'); return 'não informado (valor inválido)'; }
  return raw;
}

/** Descrição fiel às entradas, sem escolher diagnóstico, conclusão ou responsável. */
export function generateReport(data              = {})               {
  const intervals = calculateIntervals(data);
  const errors = [...intervals.errors];
  const warnings = [...intervals.warnings];
  const missing           = [];
  const fieldErrors = { ...intervals.fieldErrors };
  const speed = positive(data.speedMmS, 'speedMmS', errors, fieldErrors);
  const gain = positive(data.gainMmMv, 'gainMmMv', errors, fieldErrors);
  const age = ageInfo(data, errors);
  const date = formatDate(data.examDate);
  if (date.invalid) errors.push('Data do exame inválida. Use uma data real em DD/MM/AAAA ou AAAA-MM-DD.');
  const supplied = (key                   , absent = 'não informado')         => {
    const value = compact(data[key]);
    if (!value) missing.push(key);
    return value || absent;
  };
  const measure = (key        , value               , unit        )         => {
    if (value === null) { missing.push(key); return fieldErrors[key] ? 'não informado (valor inválido)' : 'não informado'; }
    return `${formatNumber(value)} ${unit}`;
  };
  const patient = supplied('patientName');
  const quality = supplied('quality', 'não informada');
  const rhythm = supplied('rhythm');
  const pWave = supplied('pWave', 'não informada');
  const qrsMorphology = supplied('qrsMorphology', 'não informada');
  const st = supplied('st');
  const tWave = supplied('tWave', 'não informada');
  const conclusion = supplied('conclusion', 'não informada');
  const axis = axisLabel(data.axis, errors);
  if (axis.startsWith('não informado')) missing.push('axis');
  if (parseNumeric(data.ageValue) === null) missing.push('ageValue');
  if (!date.value) missing.push('examDate');
  const sexValues                         = { F: 'feminino', M: 'masculino', female: 'feminino', male: 'masculino', feminino: 'feminino', masculino: 'masculino', other: 'outro', outro: 'outro' };
  const sex = sexValues[data.sex || ''] || compact(data.sex) || 'não informado';
  const hr = measure('heartRate', intervals.heartRate, 'bpm');
  const pr = measure('prMs', intervals.prMs, 'ms');
  const qrs = measure('qrsMs', intervals.qrsMs, 'ms');
  const qt = measure('qtMs', intervals.qtMs, 'ms');
  const speedLabel = measure('speedMmS', speed, 'mm/s');
  const gainLabel = measure('gainMmMv', gain, 'mm/mV');
  const rrLabel = intervals.rrMs === null ? 'não informado' : `${formatNumber(intervals.rrMs)} ms (${intervals.rrSource === 'measured' ? 'informado' : 'estimado a partir da FC'})`;
  const qtcLabel = intervals.QTcBazett !== null && intervals.QTcFridericia !== null
    ? `Bazett: ${formatNumber(intervals.QTcBazett)} ms; Fridericia: ${formatNumber(intervals.QTcFridericia)} ms; base RR: ${rrLabel}`
    : 'não calculado por ausência ou inconsistência de QT e/ou RR/FC';
  const regularity = compact(data.rhythmRegularity);
  const irregular = regularity === 'irregular' || /\birregular\b|^fibrila[çc][aã]o atrial$/i.test(rhythm);
  const qtcLimitations           = [];
  if (intervals.QTcBazett !== null || intervals.QTcFridericia !== null) {
    if (irregular) qtcLimitations.push('Ritmo irregular: um único RR pode não representar o exame. Conferir QT/RR em vários ciclos; não usar QTc isolado para conclusão.');
    else if (!regularity) qtcLimitations.push('Regularidade não informada: o QTc é uma estimativa a partir dos valores fornecidos; confirme o ritmo e os ciclos medidos.');
    const adultWide = age.adult && intervals.qrsMs !== null && intervals.qrsMs >= 120;
    if (data.wideQrs === true || data.ventricularPacing === true || adultWide) qtcLimitations.push('QRS largo/estimulação ventricular pode prolongar QT pela despolarização. As fórmulas QTc isoladas não distinguem esse efeito de alteração da repolarização; requer interpretação específica.');
    warnings.push(...qtcLimitations);
  }
  if (age.adult && intervals.heartRate !== null && (intervals.heartRate < 50 || intervals.heartRate >= 100)) warnings.push('FC fora da faixa referencial de ritmo sinusal adulto em vigília (SBC: 50–99 bpm); correlacionar com ritmo e contexto.');
  if (age.neonatal) warnings.push('Contexto neonatal: interpretar FC, intervalos, eixo, voltagens e repolarização conforme idade pós-natal, maturidade e técnica; não aplicar valores de adultos.');
  const essentialMissing = missing.filter(key => ['quality', 'rhythm', 'pWave', 'qrsMorphology', 'st', 'tWave', 'conclusion', 'heartRate', 'prMs', 'qrsMs', 'qtMs', 'axis'].includes(key));
  if (essentialMissing.length) warnings.push('Descrição incompleta: há medidas ou achados não informados. A ausência de informação não significa normalidade.');
  const lines = [
    'LAUDO DE ELETROCARDIOGRAMA', '', `Paciente/exame: ${patient}.`, `Idade: ${age.label}. Sexo: ${sex}.${age.neonatal ? ' Contexto neonatal.' : ''}`,
    `Data do exame: ${date.value || (date.invalid ? 'não informada (valor inválido)' : 'não informada')}.`,
    `Contexto clínico: ${compact(data.clinicalContext) || 'não informado'}.`, '', 'DESCRIÇÃO',
    `Qualidade técnica: ${quality}.`, `Calibração informada: velocidade ${speedLabel}; ganho ${gainLabel}.`,
  ];
  if (compact(data.leads)) lines.push(`Derivações disponíveis: ${compact(data.leads)}.`);
  lines.push(`Ritmo: ${rhythm}${regularity ? `; regularidade: ${regularity}` : ''}.`, `Frequência cardíaca informada: ${hr}.`, `Onda P: ${pWave}.`, `Intervalo PR: ${pr}.`, `Eixo QRS: ${axis}.`, `Complexo QRS: duração ${qrs}; morfologia ${qrsMorphology}.`);
  if (data.wideQrs === true) lines.push('QRS largo identificado pelo profissional.');
  if (data.ventricularPacing === true) lines.push('Estimulação ventricular informada pelo profissional.');
  lines.push(`Segmento ST: ${st}.`, `Onda T: ${tWave}.`, `Intervalo QT informado: ${qt}. RR: ${rrLabel}.`, `QTc calculado: ${qtcLabel}.`);
  if (qtcLimitations.length) lines.push(`Limitações da avaliação do QTc: ${qtcLimitations.join(' ')}`);
  if (intervals.rrSource === 'measured' && intervals.heartRateFromRR !== null) lines.push(`Frequência correspondente ao RR informado: ${formatNumber(intervals.heartRateFromRR)} bpm.`);
  if (compact(data.notes)) lines.push(`Observações: ${compact(data.notes)}.`);
  if (compact(data.previousComparison)) lines.push(`Comparação fornecida: ${compact(data.previousComparison)}.`);
  lines.push('', 'CONCLUSÃO', conclusion === 'não informada' ? 'Conclusão não informada.' : conclusion);
  const reviewerName = compact(data.reviewerName);
  const registration = compact(data.reviewerRegistration);
  if (reviewerName || registration) lines.push('', `Responsável informado: ${reviewerName || 'nome não informado'}${registration ? ` — ${registration}` : ''}.`);
  const full = lines.join('\n');
  return { full, oneLine: full.replace(/\s+/g, ' ').trim(), warnings: [...new Set(warnings)], missing: [...new Set(missing)], errors: [...new Set(errors)], intervals };
}
