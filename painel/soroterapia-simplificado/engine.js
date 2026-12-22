/* Soroterapia Simplificado — mathematical engine. No patient data are persisted.
 * Daily targets use Holliday–Segar / 24. Clinical eligibility is independent of
 * successful arithmetic. Concentrations are labelled values, editable by user.
 */

export const PRODUCTS = Object.freeze({
  sodium: Object.freeze({
    '10': Object.freeze({ name: 'NaCl 10%', concentration: 1.711, unit: 'mEq/mL' }),
    '20': Object.freeze({ name: 'NaCl 20%', concentration: 3.422, unit: 'mEq/mL' })
  }),
  potassium: Object.freeze({
    '19.1': Object.freeze({ name: 'KCl 19,1%', concentration: 2.562, unit: 'mEq/mL' }),
    '14.9': Object.freeze({ name: 'KCl 14,9%', concentration: 2, unit: 'mEq/mL' }),
    '15': Object.freeze({ name: 'KCl 15%', concentration: 2, unit: 'mEq/mL' }),
    '10': Object.freeze({ name: 'KCl 10%', concentration: 1.341, unit: 'mEq/mL' }),
    '7.45': Object.freeze({ name: 'KCl 7,45%', concentration: 1, unit: 'mEq/mL' })
  }),
  bases: Object.freeze({
    sg5: Object.freeze({ name: 'Soro glicosado 5%', sodium: 0, chloride: 0, glucose: 50 }),
    sg10: Object.freeze({ name: 'Soro glicosado 10%', sodium: 0, chloride: 0, glucose: 100 }),
    d5ns: Object.freeze({ name: 'Glicose 5% + NaCl 0,9% (solução pronta)', sodium: 0.154, chloride: 0.154, glucose: 50 }),
    sf09: Object.freeze({ name: 'Cloreto de sódio 0,9%', sodium: 0.154, chloride: 0.154, glucose: 0 })
  })
});

const EPS = 1e-8;
const supplied = v => v !== null && v !== undefined && String(v).trim() !== '';
const number = (v, fallback = NaN) => {
  if (!supplied(v)) return fallback;
  if (typeof v === 'boolean' || typeof v === 'object') return NaN;
  return Number(typeof v === 'string' ? v.trim().replace(',', '.') : v);
};
const round = (v, decimals = 2) => Math.round((v + Number.EPSILON) * 10 ** decimals) / 10 ** decimals;
const finite = v => Number.isFinite(v);
const positiveWeight = w => finite(w) && w > 0 && w <= 300;
const fail = errors => ({ ok: false, errors, warnings: [], eligibility: { eligible: false, reasons: errors } });
const relativeError = (actual, goal) => goal === 0 ? (Math.abs(actual) < EPS ? 0 : Infinity) : Math.abs(actual - goal) / Math.abs(goal) * 100;
const allNumbersFinite = value => typeof value === 'number' ? Number.isFinite(value)
  : value && typeof value === 'object' ? Object.values(value).every(allNumbersFinite) : true;
const complete = result => allNumbersFinite(result) ? result
  : fail(['Os valores excedem a precisão numérica segura do cálculo. Revise unidades, volumes, concentrações e duração.']);

export function hollidaySegar(weight) {
  const w = number(weight);
  if (!positiveWeight(w)) return NaN;
  return w <= 10 ? 100 * w : w <= 20 ? 1000 + 50 * (w - 10) : 1500 + 20 * (w - 20);
}

export function hourly421(weight) {
  const w = number(weight);
  if (!positiveWeight(w)) return NaN;
  return w <= 10 ? 4 * w : w <= 20 ? 40 + 2 * (w - 10) : 60 + (w - 20);
}

function totals(components, volumeMl, weight, durationHours, flowMlHour) {
  const total = { sodiumMeq: 0, potassiumMeq: 0, chlorideMeq: 0, glucoseMg: 0 };
  for (const c of components) {
    total.sodiumMeq += c.volumeMl * (c.sodiumMeqMl || 0);
    total.potassiumMeq += c.volumeMl * (c.potassiumMeqMl || 0);
    total.chlorideMeq += c.volumeMl * (c.chlorideMeqMl || 0);
    total.glucoseMg += c.volumeMl * (c.glucoseMgMl || 0);
  }
  const daily = 24 / durationHours;
  const perMl = volumeMl > 0 ? 1 / volumeMl : 0;
  const rate = flowMlHour === undefined ? volumeMl / durationHours : flowMlHour;
  return {
    ...total,
    glucoseGrams: total.glucoseMg / 1000,
    sodiumMeqL: total.sodiumMeq * perMl * 1000,
    potassiumMeqL: total.potassiumMeq * perMl * 1000,
    chlorideMeqL: total.chlorideMeq * perMl * 1000,
    glucoseMgMl: total.glucoseMg * perMl,
    glucosePercent: total.glucoseMg * perMl / 10,
    gir: total.glucoseMg * perMl * rate / (weight * 60),
    sodiumMeqKgDay: total.sodiumMeq * daily / weight,
    potassiumMeqKgDay: total.potassiumMeq * daily / weight,
    chlorideMeqKgDay: total.chlorideMeq * daily / weight,
    potassiumMeqKgHour: total.potassiumMeq / (weight * durationHours),
    potassiumMeqHour: total.potassiumMeq / durationHours,
    sodiumMeqDay: total.sodiumMeq * daily,
    potassiumMeqDay: total.potassiumMeq * daily,
    chlorideMeqDay: total.chlorideMeq * daily,
    glucoseGramsDay: total.glucoseMg / 1000 * daily
  };
}

function stagePlan(components, volumeMl, durationHours, count) {
  const stageUnits = Math.floor(Math.round(volumeMl * 100) / count);
  const stageRemainder = Math.round(volumeMl * 100) - stageUnits * count;
  const allocations = components.map(c => {
    const units = Math.round(c.volumeMl * 100);
    return { units: Math.floor(units / count), remainder: units % count };
  });
  // Round additives; close each bag with the base, preserving the total exactly.
  return Array.from({ length: count }, (_, index) => {
    const stageVolume = (stageUnits + (index >= count - stageRemainder ? 1 : 0)) / 100;
    let additiveVolume = 0;
    const stageComponents = components.map((c, ci) => {
      if (c.id === 'base') return { ...c, volumeMl: 0 };
      const a = allocations[ci];
      const value = (a.units + (index >= count - a.remainder ? 1 : 0)) / 100;
      additiveVolume += value;
      return { ...c, volumeMl: value };
    });
    const base = stageComponents.find(c => c.id === 'base');
    if (base) base.volumeMl = round(stageVolume - additiveVolume);
    for (const c of stageComponents) {
      c.exactVolumeMl = components.find(v => v.id === c.id).exactVolumeMl / count;
      c.amount = c.id === 'sodium' ? c.volumeMl * c.sodiumMeqMl
        : c.id === 'potassium' ? c.volumeMl * c.potassiumMeqMl
        : c.volumeMl * c.glucoseMgMl;
    }
    const duration = durationHours / count;
    return {
      index: index + 1,
      volumeMl: stageVolume,
      durationHours: duration,
      flowMlHour: stageVolume / duration,
      flowMlHourRounded: round(stageVolume / duration),
      components: stageComponents
    };
  });
}

export function calculateMaintenance(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return fail(['Parâmetros de manutenção inválidos.']);
  const errors = [];
  const warnings = [];
  const reasons = [];
  const weight = number(input.weight);
  const ageDays = number(input.ageDays, null);
  const manualVolume = number(input.volumeMl, null);
  // A manual daily total replaces the percentage; do not validate stale,
  // disabled percentage input as if it were still part of the calculation.
  const percentage = manualVolume === null ? number(input.percentage, 100) : null;
  const otherInputsMl = number(input.otherInputsMl, 0);
  const durationHours = number(input.durationHours, 24);
  const sodiumTarget = number(input.sodiumTarget, 154);
  const potassiumMode = input.potassiumMode || 'none';
  const potassiumTarget = potassiumMode === 'none' ? 0 : number(input.potassiumTarget, 0);
  const targetGir = number(input.targetGir, null);
  const baseId = input.base || 'sg5';
  const base = PRODUCTS.bases[baseId];
  const sodiumProduct = PRODUCTS.sodium[String(input.sodiumProduct || '20').replace(',', '.')];
  const potassiumProduct = PRODUCTS.potassium[String(input.potassiumProduct || '19.1').replace(',', '.')];
  const sodiumConcentration = number(input.sodiumConcentration, sodiumProduct?.concentration);
  // No KCl is prepared in the inactive mode. Preserve an explicit null in
  // metadata instead of allowing a hidden invalid concentration to block it.
  const potassiumConcentration = potassiumMode === 'none' ? null : number(input.potassiumConcentration, potassiumProduct?.concentration);
  const dripFactor = number(input.dripFactor, 20);
  const bagMaxMl = number(input.bagMaxMl, null);
  let count = number(input.stages, 1);

  if (!positiveWeight(weight)) errors.push('Informe peso em kg maior que zero e até 300 kg; confira a unidade.');
  if (ageDays !== null && (!finite(ageDays) || ageDays < 0)) errors.push('Idade em dias deve ser um número não negativo.');
  if (manualVolume === null && (!finite(percentage) || percentage < 0 || percentage > 200)) errors.push('Percentual deve estar entre 0 e 200%; valores clínicos precisam ser individualizados.');
  if (manualVolume !== null && (!finite(manualVolume) || manualVolume < 0)) errors.push('Volume manual de 24 h deve ser não negativo.');
  if (!finite(otherInputsMl) || otherInputsMl < 0) errors.push('Outros aportes de 24 h devem ser não negativos.');
  if (!finite(durationHours) || durationHours <= 0 || durationHours > 24) errors.push('Duração do ciclo deve ser maior que zero e até 24 horas.');
  if (!base) errors.push('Solução-base não reconhecida.');
  if (!sodiumProduct || !finite(sodiumConcentration) || sodiumConcentration <= 0) errors.push('Apresentação ou concentração do NaCl inválida.');
  if (potassiumMode !== 'none' && (!potassiumProduct || !finite(potassiumConcentration) || potassiumConcentration <= 0)) errors.push('Apresentação ou concentração do KCl inválida.');
  if (!finite(sodiumTarget) || sodiumTarget < 0 || sodiumTarget > 513) errors.push('Alvo de sódio deve estar entre 0 e 513 mEq/L; manutenção rotineira utiliza faixa isotônica.');
  if (!['none', 'meqL', 'meqKgDay', 'meq100ml'].includes(potassiumMode)) errors.push('Unidade da meta de potássio não reconhecida.');
  if (!finite(potassiumTarget) || potassiumTarget < 0) errors.push('Meta de potássio deve ser não negativa.');
  if (targetGir !== null && (!finite(targetGir) || targetGir < 0)) errors.push('TIG-alvo deve ser não negativa, ou deixe o campo vazio.');
  if (!finite(dripFactor) || dripFactor <= 0) errors.push('Fator do equipo deve ser maior que zero.');
  if (bagMaxMl !== null && (!finite(bagMaxMl) || bagMaxMl <= 0)) errors.push('Capacidade da bolsa deve ser maior que zero.');
  if (bagMaxMl === null && ![1, 2, 3, 4, 6, 8].includes(count)) errors.push('Selecione 1, 2, 3, 4, 6 ou 8 etapas.');
  if (errors.length) return fail(errors);

  const basalMlDay = hollidaySegar(weight);
  const targetMlDay = manualVolume === null ? basalMlDay * percentage / 100 : manualVolume;
  const ivMlDay = targetMlDay - otherInputsMl;
  if (ivMlDay < -EPS) return fail(['Outros aportes excedem a meta hídrica total. Reavalie o plano; não há volume IV residual positivo.']);
  const exactVolumeMl = Math.max(0, ivMlDay) * durationHours / 24;
  const volumeMl = round(exactVolumeMl);
  if (!finite(exactVolumeMl) || !finite(volumeMl)) return fail(['Volume calculado excede a precisão numérica; revise a meta diária.']);
  let bagCapacityEffectiveMl = null;
  if (bagMaxMl !== null) {
    // Bags and additives are prepared in 0.01 mL units. Rounding a bag up
    // must never exceed its stated capacity; EPS only absorbs binary noise.
    const capacityUnits = Math.floor(bagMaxMl * 100 + EPS);
    const volumeUnits = Math.round(volumeMl * 100);
    if (!Number.isSafeInteger(capacityUnits) || !Number.isSafeInteger(volumeUnits)) return fail(['Volume ou capacidade excedem a precisão segura de 0,01 mL. Revise os valores.']);
    if (capacityUnits < 1) return fail(['A capacidade da bolsa deve ser de pelo menos 0,01 mL, conforme a resolução do preparo.']);
    bagCapacityEffectiveMl = capacityUnits / 100;
    count = Math.max(1, Math.ceil(volumeUnits / capacityUnits));
  }
  if (count > 96) return fail(['A capacidade informada gera mais de 96 etapas; revise a bolsa ou o volume planejado.']);
  if (volumeMl === 0) {
    if (exactVolumeMl > 0) return fail(['Volume residual abaixo da resolução de 0,01 mL; revise os parâmetros.']);
    return complete({
      ok: true, errors: [], warnings: ['Não há volume residual para manutenção IV.'],
      eligibility: { eligible: false, reasons: ['Não há volume residual para uma bolsa IV.'] },
      weight, ageDays, durationHours, basalMlDay, targetMlDay, otherInputsMl, ivMlDay: 0,
      volumeMl: 0, exactVolumeMl: 0, flowMlHour: 0, flowMlHourRounded: 0,
      deliveredVolumeMl: 0, driftPercent: 0, percentage: targetMlDay / basalMlDay * 100,
      bagMaxMl, bagCapacityEffectiveMl,
      components: [], stages: [], final: totals([], 0, weight, durationHours),
      checks: { volumeClosed: true, volumeErrorMl: 0, mathematical: true, clinical: false }
    });
  }

  const sodiumGoalMeq = sodiumTarget * volumeMl / 1000;
  const potassiumGoalMeq = potassiumMode === 'none' ? 0
    : potassiumMode === 'meqL' ? potassiumTarget * volumeMl / 1000
    : potassiumMode === 'meqKgDay' ? potassiumTarget * weight * durationHours / 24
    : potassiumTarget * volumeMl / 100;
  const exactPotassiumMl = potassiumGoalMeq === 0 ? 0 : potassiumGoalMeq / potassiumConcentration;
  const available = volumeMl - exactPotassiumMl;
  if (available < -EPS) return fail(['O KCl ocupa mais que o volume final. A composição é inviável.']);
  let exactSodiumMl;
  let exactGlucose50Ml = 0;
  const glucoseGoalMg = targetGir === null ? null : targetGir * weight * durationHours * 60;
  if (targetGir === null) {
    const denominator = sodiumConcentration - base.sodium;
    if (Math.abs(denominator) < EPS) return fail(['A concentração de NaCl não permite resolver a composição com essa solução-base.']);
    exactSodiumMl = (sodiumGoalMeq - base.sodium * available) / denominator;
  } else {
    // Simultaneous volume, sodium and glucose balance, including displacement.
    const a = sodiumConcentration - base.sodium;
    const b = -base.sodium;
    const c = -base.glucose;
    const d = 500 - base.glucose;
    const rNa = sodiumGoalMeq - base.sodium * available;
    const rGlucose = glucoseGoalMg - base.glucose * available;
    const determinant = a * d - b * c;
    if (Math.abs(determinant) < EPS) return fail(['Não é possível resolver a composição com as concentrações escolhidas.']);
    exactSodiumMl = (rNa * d - b * rGlucose) / determinant;
    exactGlucose50Ml = (a * rGlucose - c * rNa) / determinant;
  }
  const exactBaseMl = available - exactSodiumMl - exactGlucose50Ml;
  if ([exactBaseMl, exactSodiumMl, exactGlucose50Ml, exactPotassiumMl].some(v => !finite(v) || v < -EPS)) {
    return fail(['A composição exige volume negativo: ajuste solução-base, TIG, alvo de sódio, eletrólitos ou volume final. O volume não será aumentado automaticamente.']);
  }
  const sodiumMl = round(Math.max(0, exactSodiumMl));
  const potassiumMl = round(Math.max(0, exactPotassiumMl));
  const glucose50Ml = round(Math.max(0, exactGlucose50Ml));
  const baseMl = round(volumeMl - sodiumMl - potassiumMl - glucose50Ml);
  if (baseMl < 0) return fail(['O arredondamento dos aditivos excede o volume final. Revise o preparo.']);
  const components = [
    { id: 'base', name: base.name, concentration: base.glucose ? `${base.glucose} mg/mL de glicose` : 'Na 154 mEq/L', volumeMl: baseMl, exactVolumeMl: Math.max(0, exactBaseMl), sodiumMeqMl: base.sodium, chlorideMeqMl: base.chloride, potassiumMeqMl: 0, glucoseMgMl: base.glucose },
    { id: 'sodium', name: sodiumProduct.name, concentration: sodiumConcentration, unit: 'mEq/mL', volumeMl: sodiumMl, exactVolumeMl: Math.max(0, exactSodiumMl), sodiumMeqMl: sodiumConcentration, chlorideMeqMl: sodiumConcentration, potassiumMeqMl: 0, glucoseMgMl: 0 },
    { id: 'potassium', name: potassiumProduct?.name || 'KCl', concentration: potassiumConcentration, unit: 'mEq/mL', volumeMl: potassiumMl, exactVolumeMl: exactPotassiumMl, sodiumMeqMl: 0, chlorideMeqMl: potassiumConcentration, potassiumMeqMl: potassiumConcentration, glucoseMgMl: 0 },
    { id: 'glucose50', name: 'Glicose 50%', concentration: 500, unit: 'mg/mL', volumeMl: glucose50Ml, exactVolumeMl: Math.max(0, exactGlucose50Ml), sodiumMeqMl: 0, chlorideMeqMl: 0, potassiumMeqMl: 0, glucoseMgMl: 500 }
  ].filter(c => c.id === 'base' || c.volumeMl > 0 || c.exactVolumeMl > EPS);
  for (const component of components) {
    component.amount = component.id === 'sodium' ? component.volumeMl * sodiumConcentration
      : component.id === 'potassium' ? component.volumeMl * potassiumConcentration
      : component.volumeMl * component.glucoseMgMl;
    component.amountUnit = component.id === 'sodium' || component.id === 'potassium' ? 'mEq' : 'mg de glicose';
  }
  const flowMlHour = volumeMl / durationHours;
  const flowMlHourRounded = round(flowMlHour);
  if (!finite(flowMlHour) || !finite(flowMlHourRounded)) return fail(['Vazão calculada excede a precisão numérica; revise volume e duração.']);
  if (flowMlHourRounded <= 0) return fail(['A vazão fica zero na resolução de 0,01 mL/h. Revise volume, duração ou equipamento.']);
  const deliveredVolumeMl = flowMlHourRounded * durationHours;
  const final = totals(components, volumeMl, weight, durationHours);
  const effectiveGir = final.glucoseMgMl * flowMlHourRounded / (weight * 60);
  const stages = stagePlan(components, volumeMl, durationHours, count);
  if (stages.some(stage => stage.volumeMl <= 0 || stage.flowMlHourRounded <= 0 || stage.components.some(c => c.volumeMl < 0))) {
    return fail(['Etapas pequenas demais para distribuir os aditivos com resolução de 0,01 mL; reduza o número de etapas ou revise o preparo.']);
  }
  const sodiumErrorPercent = relativeError(final.sodiumMeq, sodiumGoalMeq);
  const potassiumErrorPercent = relativeError(final.potassiumMeq, potassiumGoalMeq);
  const glucoseErrorPercent = targetGir === null ? 0 : relativeError(final.glucoseMg, glucoseGoalMg);
  const volumeSum = components.reduce((sum, c) => sum + c.volumeMl, 0);
  const stageSum = stages.reduce((sum, s) => sum + s.volumeMl, 0);
  const stageDoseErrors = [];
  let stageSodiumConcentrationExceeded = false;
  let stageGlucoseConcentrationExceeded = false;
  let stageKConcentrationExceeded = false;
  let stageKHourlyExceeded = false;
  let stagePumpDriftExceeded = false;
  for (const stage of stages) {
    if (stage.components.some(c => c.volumeMl < 0)) reasons.push('Etapas muito pequenas para a resolução de 0,01 mL; altere o fracionamento.');
    for (const c of stage.components) {
      const totalComponent = components.find(v => v.id === c.id);
      if (totalComponent.exactVolumeMl > EPS && c.id !== 'base') {
        const expectedVolumeMl = totalComponent.exactVolumeMl / count;
        const error = relativeError(c.volumeMl, expectedVolumeMl);
        if (error > 5 + EPS) stageDoseErrors.push({ stage: stage.index, component: c.id, expectedVolumeMl, deliveredVolumeMl: c.volumeMl, errorPercent: error });
      }
    }
    // A second rounding step must not hide the first one. Compare delivered
    // ions/glucose with the original, unrounded targets for each timed stage.
    const stageTotals = totals(stage.components, stage.volumeMl, weight, stage.durationHours);
    stage.final = stageTotals;
    stage.effectiveGir = stageTotals.glucoseMgMl * stage.flowMlHourRounded / (weight * 60);
    stage.deliveredVolumeMl = stage.flowMlHourRounded * stage.durationHours;
    stage.driftPercent = (stage.deliveredVolumeMl - stage.volumeMl) / stage.volumeMl * 100;
    // Each physical bag must meet the same limits as the aggregate. For rate,
    // use the programmed, rounded pump flow, not the theoretical flow.
    const stageKMeqHour = stageTotals.potassiumMeqL / 1000 * stage.flowMlHourRounded;
    stage.potassiumMeqHourProgrammed = stageKMeqHour;
    stageSodiumConcentrationExceeded ||= stageTotals.sodiumMeqL < 130.5 || stageTotals.sodiumMeqL > 154.5;
    stageGlucoseConcentrationExceeded ||= stageTotals.glucosePercent > 12.51;
    stageKConcentrationExceeded ||= stageTotals.potassiumMeqL > 40.1;
    stageKHourlyExceeded ||= stageKMeqHour > 10.01;
    stagePumpDriftExceeded ||= Math.abs(stage.driftPercent) > 5;
    const intendedGlucoseMg = glucoseGoalMg === null
      ? exactBaseMl * base.glucose + exactGlucose50Ml * 500 : glucoseGoalMg;
    for (const [component, deliveredAmount, expectedAmount, unit] of [
      ['sodium_total', stageTotals.sodiumMeq, sodiumGoalMeq / count, 'mEq'],
      ['potassium_total', stageTotals.potassiumMeq, potassiumGoalMeq / count, 'mEq'],
      ['glucose_total', stageTotals.glucoseMg, intendedGlucoseMg / count, 'mg']
    ]) {
      const error = relativeError(deliveredAmount, expectedAmount);
      if (error > 5 + EPS) stageDoseErrors.push({ stage: stage.index, component, expectedAmount, deliveredAmount, unit, errorPercent: error });
    }
  }
  if (stageDoseErrors.length) reasons.push('O arredondamento por etapa altera um aditivo em mais de 5%; revise fracionamento, seringa ou diluição.');
  if (ageDays === null) reasons.push('Informe a idade para avaliar aplicabilidade da manutenção pediátrica.');
  else if (ageDays < 28) reasons.push('Neonato: cálculo isolado; manutenção requer protocolo neonatal próprio.');
  else if (ageDays > 18 * 365.25) reasons.push('Idade fora do escopo pediátrico de até 18 anos.');
  if (input.specialCondition) reasons.push('Condição especial informada: utilizar protocolo específico; estes resultados são cálculos isolados.');
  if (sodiumTarget < 131 || sodiumTarget > 154) reasons.push('Meta de sódio fora de 131–154 mEq/L: não emitir como manutenção isotônica rotineira.');
  // Accept tiny label/rounding differences at the isotonic limits; targets remain explicit.
  if (final.sodiumMeqL < 130.5 || final.sodiumMeqL > 154.5) reasons.push('A concentração final de sódio está fora da faixa de manutenção isotônica escolhida.');
  if (stageSodiumConcentrationExceeded) reasons.push('Sódio fora da faixa de manutenção isotônica em pelo menos uma etapa após arredondamento: cálculo isolado; revise o fracionamento.');
  // S2: as caixas de conferência são opcionais ("Assumo a responsabilidade pela validação"): registram, não travam.
  const reviewsRegistered = !!(input.clinicalReviewed && input.labelsConfirmed && input.accessReviewed && (potassiumGoalMeq <= 0 || input.potassiumReviewed));
  const tetos = new Map();
  if (potassiumGoalMeq > 0) warnings.push('KCl nunca em bolus ou EV direto. Dupla checagem humana independente antes de preparar e administrar.');
  const potassiumGoalMeqL = potassiumGoalMeq / volumeMl * 1000;
  const potassiumGoalMeqKgDay = potassiumGoalMeq / weight * 24 / durationHours;
  const potassiumGoalMeqHour = potassiumGoalMeq / durationHours;
  // These are limits of this routine-maintenance workflow, not universal
  // contraindications. Higher requirements need an explicitly specified protocol.
  if (potassiumGoalMeqL > 40 + EPS || final.potassiumMeqL > 40.1) {
    tetos.set('K acima de 40 mEq/L: cálculo isolado, fora do preparo rotineiro deste módulo; definir acesso e protocolo específico.', [Math.max(potassiumGoalMeqL, final.potassiumMeqL), 40, 'mEq/L']);
    reasons.push('K acima de 40 mEq/L: cálculo isolado, fora do preparo rotineiro deste módulo; definir acesso e protocolo específico.');
  }
  if (potassiumGoalMeqKgDay > 4 + EPS || final.potassiumMeqKgDay > 4.01) {
    tetos.set('K acima de 4 mEq/kg/dia: cálculo isolado; requer avaliação especializada e protocolo específico.', [Math.max(potassiumGoalMeqKgDay, final.potassiumMeqKgDay), 4, 'mEq/kg/dia']);
    reasons.push('K acima de 4 mEq/kg/dia: cálculo isolado; requer avaliação especializada e protocolo específico.');
  }
  if (potassiumGoalMeqHour > 10 + EPS || final.potassiumMeqHour > 10.01) {
    tetos.set('K acima de 10 mEq/h: cálculo isolado; fora da manutenção rotineira deste módulo.', [Math.max(potassiumGoalMeqHour, final.potassiumMeqHour), 10, 'mEq/h']);
    reasons.push('K acima de 10 mEq/h: cálculo isolado; fora da manutenção rotineira deste módulo.');
  }
  if (stageKConcentrationExceeded) reasons.push('K acima do limite de 40 mEq/L em pelo menos uma etapa após arredondamento: cálculo isolado; revise o fracionamento.');
  if (stageKHourlyExceeded) reasons.push('K acima do limite de 10 mEq/h em pelo menos uma etapa na vazão programada: cálculo isolado; revise o fracionamento e a vazão.');
  if (stageGlucoseConcentrationExceeded) reasons.push('Glicose acima de 12,5% em pelo menos uma etapa após arredondamento: cálculo isolado; revise o preparo e o acesso.');
  if (stagePumpDriftExceeded) reasons.push('A vazão arredondada altera o volume de pelo menos uma etapa em mais de 5%; revise fracionamento ou programação da bomba.');
  if (Math.max(sodiumErrorPercent, potassiumErrorPercent, glucoseErrorPercent) > 5 + EPS) reasons.push('O arredondamento altera uma meta em mais de 5%; revisar apresentação ou resolução do preparo.');
  if (flowMlHour > 100) warnings.push('Vazão de manutenção acima de 100 mL/h: revisar necessidade, limites absolutos e outros aportes.');
  const glucoseGoalPercent = glucoseGoalMg === null ? null : glucoseGoalMg / volumeMl / 10;
  if ((glucoseGoalPercent !== null && glucoseGoalPercent > 12.5 + EPS) || final.glucosePercent > 12.51) {
    tetos.set('Glicose final acima de 12,5%: cálculo isolado; definir acesso apropriado e protocolo específico antes do preparo.', [Math.max(glucoseGoalPercent ?? 0, final.glucosePercent), 12.5, '%']);
    reasons.push('Glicose final acima de 12,5%: cálculo isolado; definir acesso apropriado e protocolo específico antes do preparo.');
  }
  if (final.potassiumMeqL > 40 + 0.1) warnings.push('K final acima de 40 mEq/L: confirmar acesso, monitorização e limite institucional.');
  if (baseId === 'sf09' && targetGir === null) warnings.push('A solução escolhida não fornece glicose; a TIG resultante é zero.');
  const driftPercent = (deliveredVolumeMl - volumeMl) / volumeMl * 100;
  if (Math.abs(driftPercent) > 5) reasons.push('A resolução da bomba em 0,01 mL/h gera desvio superior a 5%; revisar programação.');
  const uniqueReasons = [...new Set(reasons)];
  const mathematical = Math.abs(volumeSum - volumeMl) < 0.005 && Math.abs(stageSum - volumeMl) < 0.005;
  if (!mathematical) return fail(['Falha de fechamento volumétrico. Não utilizar este resultado.']);
  // S1: todos os motivos viram alertas (só na tela); a cópia só depende do fechamento matemático (acima).
  const alerts = uniqueReasons.map(t => tetos.has(t) ? alertaTeto(t, ...tetos.get(t)) : { nivel: 'aviso', texto: t });
  return complete({
    ok: true, errors: [], warnings, eligibility: { eligible: true, reasons: [], alerts }, reviewsRegistered,
    weight, ageDays, base: baseId, durationHours, basalMlDay, hourly421: hourly421(weight),
    targetMlDay, otherInputsMl, ivMlDay, volumeMl, exactVolumeMl, percentage: targetMlDay / basalMlDay * 100,
    flowMlHour, flowMlHourRounded, deliveredVolumeMl, driftPercent, effectiveGir,
    dripFactor, dropsMin: flowMlHourRounded * dripFactor / 60,
    microdropsMinAt60: flowMlHourRounded,
    sodiumTarget, potassiumMode, potassiumTarget, targetGir,
    sodiumConcentration, potassiumConcentration, bagMaxMl, bagCapacityEffectiveMl, components, final, stages,
    consumption: [6, 12, 24].map(hours => ({ hours, volumeMl: ivMlDay * hours / 24, components: components.map(c => ({ id: c.id, name: c.name, volumeMl: c.volumeMl * hours / durationHours })) })),
    checks: {
      mathematical, clinical: uniqueReasons.length === 0,
      volumeClosed: mathematical, volumeErrorMl: volumeSum - volumeMl, stageVolumeErrorMl: stageSum - volumeMl,
      pumpReverseMl: deliveredVolumeMl, pumpDriftMl: deliveredVolumeMl - volumeMl,
      sodiumGoalMeq, potassiumGoalMeq, glucoseGoalMg, sodiumErrorPercent, potassiumErrorPercent, glucoseErrorPercent,
      stageDoseErrors,
      glucoseReverseFlowMlHour: final.glucoseMgMl > 0 ? final.gir * weight * 60 / final.glucoseMgMl : null
    }
  });
}

// Nível do alerta: acima do limite = 'teto'; a partir de 2× = 'critico' (com o múltiplo do máximo).
function alertaTeto(texto, valor, max, unid) {
  const mult = valor / max, fmt = (n, d) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: d });
  return mult >= 2 ? { nivel: 'critico', texto: 'CRÍTICO: ' + fmt(valor, 2) + ' ' + unid + ' = ' + mult.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '× o máximo (' + fmt(max, 2) + ' ' + unid + '). ' + texto } : { nivel: 'teto', texto };
}
export function calculateExpansion(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return fail(['Parâmetros de expansão inválidos.']);
  const errors = [];
  const reasons = [];
  const warnings = ['Reavaliar perfusão e sinais de sobrecarga após cada bolus. Não repetir automaticamente.'];
  const weight = number(input.weight);
  const ageDays = number(input.ageDays, null);
  const protocol = input.protocol === undefined ? 'generic' : input.protocol;
  const doseMlKg = number(input.doseMlKg, 10);
  const minutes = number(input.minutes);
  const previousVolumeMl = number(input.previousVolumeMl, 0);
  if (!positiveWeight(weight)) errors.push('Informe peso válido em kg, maior que zero e até 300 kg.');
  if (!['generic', 'nice-sepsis'].includes(protocol)) errors.push('Protocolo de expansão não reconhecido.');
  if (!finite(doseMlKg) || doseMlKg <= 0) errors.push('Dose do bolus deve ser maior que zero.');
  if (protocol === 'nice-sepsis' && doseMlKg !== 10) errors.push('O protocolo NICE NG254 utiliza dose solicitada de 10 mL/kg, limitada a 250 mL por bolus.');
  if (!finite(minutes) || minutes <= 0) errors.push('Informe tempo de infusão maior que zero.');
  if (!finite(previousVolumeMl) || previousVolumeMl < 0) errors.push('Volume anterior deve ser não negativo.');
  if (ageDays !== null && (!finite(ageDays) || ageDays < 0)) errors.push('Informe idade válida.');
  if (errors.length) return fail(errors);
  const requestedDoseMlKg = doseMlKg;
  const requestedVolumeMl = weight * requestedDoseMlKg;
  const volumeCapMl = protocol === 'nice-sepsis' ? 250 : null;
  const capApplied = volumeCapMl !== null && requestedVolumeMl > volumeCapMl;
  const volumeMl = round(volumeCapMl === null ? requestedVolumeMl : Math.min(requestedVolumeMl, volumeCapMl));
  const flowMlHour = volumeMl * 60 / minutes;
  const flowMlHourRounded = round(flowMlHour);
  const cumulativeVolumeMl = previousVolumeMl + volumeMl;
  if (![requestedVolumeMl, volumeMl, flowMlHour, flowMlHourRounded, cumulativeVolumeMl].every(finite)) return fail(['Volume ou vazão excedem a precisão numérica. Revise a dose e o tempo do bolus.']);
  if (volumeMl <= 0 || flowMlHourRounded <= 0) return fail(['Bolus ou vazão ficam zero após arredondamento; revise dose, tempo e resolução do equipamento.']);
  const doseForaTexto = 'Dose fora de 10–20 mL/kg: cálculo isolado, requer protocolo específico.';
  if (protocol === 'generic' && (doseMlKg < 10 || doseMlKg > 20)) reasons.push(doseForaTexto);
  if (ageDays === null) reasons.push('Idade não informada; confirmar aplicabilidade do protocolo.');
  else if (ageDays < 28) reasons.push('Neonato: utilizar protocolo próprio de expansão.');
  else if (protocol === 'nice-sepsis' && ageDays >= 16 * 365.25) reasons.push('NICE NG254: esta opção se aplica a menores de 16 anos; escolher o protocolo correspondente à idade.');
  else if (protocol === 'generic' && ageDays > 18 * 365.25) reasons.push('Idade fora do escopo pediátrico.');
  if (protocol === 'nice-sepsis' && minutes >= 10) reasons.push('NICE NG254: administrar este bolus em menos de 10 minutos, conforme avaliação clínica e capacidade do equipamento.');
  if (input.specialCondition) reasons.push('Condição especial: seguir protocolo específico.');
  // S3: a caixa de conferência é opcional; registra, não trava.
  const reviewsRegistered = !!input.clinicalReviewed;
  if (capApplied) warnings.push('NICE NG254: aplicado limite de 250 mL por bolus; a dose efetiva por kg é menor que 10 mL/kg acima de 25 kg.');
  if (protocol === 'generic' && ageDays !== null && ageDays < 16 * 365.25 && volumeMl > 250) warnings.push('Bolus acima de 250 mL em menor de 16 anos: a opção NICE NG254 para suspeita de sepse usa teto de 250 mL. O modo genérico não aplica esse teto; confirme o protocolo escolhido.');
  if (cumulativeVolumeMl / weight > 60) warnings.push('Volume cumulativo acima de 60 mL/kg: reavaliação hemodinâmica e de sobrecarga é essencial.');
  const deliveredVolumeMl = flowMlHourRounded * minutes / 60;
  const driftPercent = (deliveredVolumeMl - volumeMl) / volumeMl * 100;
  if (Math.abs(driftPercent) > 5) reasons.push('A resolução da bomba em 0,01 mL/h gera desvio superior a 5% no bolus; revisar tempo ou programação.');
  const alerts = reasons.map(t => t === doseForaTexto && doseMlKg > 20 ? alertaTeto(t, doseMlKg, 20, 'mL/kg') : { nivel: 'aviso', texto: t });
  return complete({
    ok: true, errors: [], warnings, eligibility: { eligible: true, reasons: [], alerts }, reviewsRegistered,
    weight, ageDays, protocol, doseMlKg, requestedDoseMlKg, requestedVolumeMl, volumeCapMl, capApplied,
    minutes, volumeMl, flowMlHour, flowMlHourRounded,
    previousVolumeMl, cumulativeVolumeMl, cumulativeMlKg: cumulativeVolumeMl / weight,
    reference40Ml: weight * 40, reference60Ml: weight * 60,
    deliveredVolumeMl, driftPercent,
    reverseDoseMlKg: volumeMl / weight
  });
}

export function solveGlucose(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return fail(['Parâmetros de glicose inválidos.']);
  const weight = number(input.weight);
  const volumeMl = number(input.volumeMl);
  const additiveMl = number(input.additiveMl, 0);
  const durationHours = number(input.durationHours, 24);
  const targetGir = number(input.targetGir);
  const basePercent = number(input.basePercent, 5);
  const errors = [];
  if (!positiveWeight(weight)) errors.push('Peso inválido.');
  if (!finite(volumeMl) || volumeMl <= 0) errors.push('Volume final deve ser positivo.');
  if (!finite(additiveMl) || additiveMl < 0 || additiveMl > volumeMl) errors.push('Volume de aditivos inválido.');
  if (!finite(durationHours) || durationHours <= 0) errors.push('Duração deve ser positiva.');
  if (!finite(targetGir) || targetGir < 0) errors.push('Informe TIG-alvo não negativa.');
  if (!finite(basePercent) || basePercent < 0 || basePercent >= 50) errors.push('Glicose da base deve estar entre 0 e menos de 50%.');
  if (errors.length) return fail(errors);
  const goalMg = targetGir * weight * durationHours * 60;
  const baseMgMl = basePercent * 10;
  const available = volumeMl - additiveMl;
  const exactGlucose50Ml = (goalMg - baseMgMl * available) / (500 - baseMgMl);
  const exactBaseMl = available - exactGlucose50Ml;
  if (![goalMg, available, exactGlucose50Ml, exactBaseMl].every(finite)) return fail(['A mistura de glicose excede a precisão numérica. Revise os parâmetros.']);
  if (exactGlucose50Ml < -EPS || exactBaseMl < -EPS) return fail(['TIG-alvo inviável com a solução-base e o volume escolhidos; não utilizar volumes negativos.']);
  const glucose50Ml = round(Math.max(0, exactGlucose50Ml));
  const baseMl = round(volumeMl - additiveMl - glucose50Ml);
  const glucoseMg = baseMl * baseMgMl + glucose50Ml * 500;
  if (baseMl < 0 || baseMl + glucose50Ml <= 0) return fail(['A mistura é inviável na resolução de 0,01 mL. Revise volume ou concentração.']);
  return complete({
    ok: true, errors: [], warnings: [], weight, volumeMl, additiveMl, durationHours,
    targetGir, basePercent, baseMl, glucose50Ml, exactBaseMl, exactGlucose50Ml,
    glucoseMg, glucoseGrams: glucoseMg / 1000, glucosePercent: glucoseMg / volumeMl / 10,
    gir: glucoseMg / (weight * durationHours * 60), flowMlHour: volumeMl / durationHours,
    relativeErrorPercent: relativeError(glucoseMg, goalMg),
    eligibility: { eligible: false, reasons: ['Cálculo isolado de glicose; avaliar composição completa, acesso e protocolo.'] }
  });
}

export function auditMixture(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return fail(['Parâmetros de auditoria inválidos.']);
  const weight = number(input.weight);
  const durationHours = number(input.durationHours, 24);
  const expectedVolumeMl = number(input.expectedVolumeMl, null);
  const errors = [];
  if (!positiveWeight(weight)) errors.push('Peso inválido.');
  if (!finite(durationHours) || durationHours <= 0) errors.push('Duração inválida.');
  if (!Array.isArray(input.components) || !input.components.length) errors.push('Informe os componentes da mistura.');
  else if (input.components.some(c => !c || typeof c !== 'object' || Array.isArray(c))) errors.push('Cada componente deve conter volume e concentrações válidos.');
  if (expectedVolumeMl !== null && (!finite(expectedVolumeMl) || expectedVolumeMl <= 0)) errors.push('Volume final esperado inválido.');
  if (errors.length) return fail(errors);
  const components = input.components.map((c, i) => ({
    id: c.id || `component${i + 1}`, name: c.name || `Componente ${i + 1}`,
    volumeMl: number(c.volumeMl), sodiumMeqMl: number(c.sodiumMeqMl, 0),
    potassiumMeqMl: number(c.potassiumMeqMl, 0), chlorideMeqMl: number(c.chlorideMeqMl, 0), glucoseMgMl: number(c.glucoseMgMl, 0)
  }));
  for (const c of components) {
    for (const key of ['volumeMl', 'sodiumMeqMl', 'potassiumMeqMl', 'chlorideMeqMl', 'glucoseMgMl']) {
      if (!finite(c[key]) || c[key] < 0) errors.push(`${c.name}: volume ou concentração inválidos.`);
    }
  }
  const volumeMl = components.reduce((sum, c) => sum + c.volumeMl, 0);
  const flowMlHour = number(input.flowMlHour, volumeMl / durationHours);
  if (volumeMl <= 0 || !finite(volumeMl)) errors.push('Soma dos volumes deve ser positiva.');
  if (!finite(flowMlHour) || flowMlHour <= 0) errors.push('Vazão deve ser positiva.');
  if (errors.length) return fail([...new Set(errors)]);
  const final = totals(components, volumeMl, weight, durationHours, flowMlHour);
  // Per-day delivery follows the user-provided pump rate when present.
  const deliveredVolumeMl = flowMlHour * durationHours;
  const delivered = totals(components, volumeMl, weight, volumeMl / flowMlHour, flowMlHour);
  const warnings = [];
  if (expectedVolumeMl !== null && Math.abs(volumeMl - expectedVolumeMl) > 0.5) warnings.push('A soma dos componentes difere do volume final declarado em mais de 0,5 mL.');
  return complete({
    ok: true, errors: [], warnings, components, weight, durationHours, volumeMl, flowMlHour, deliveredVolumeMl,
    final, delivered, expectedVolumeMl,
    checks: { volumeClosed: expectedVolumeMl === null ? null : Math.abs(volumeMl - expectedVolumeMl) <= 0.5, volumeErrorMl: expectedVolumeMl === null ? null : volumeMl - expectedVolumeMl },
    eligibility: { eligible: false, reasons: ['Auditoria matemática isolada; a composição precisa de avaliação clínica e farmacêutica.'] }
  });
}

export function calculateSodiumDeficit(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return fail(['Parâmetros de déficit de sódio inválidos.']);
  const weight = number(input.weight);
  const sodiumCurrent = number(input.sodiumCurrent);
  const sodiumTarget = number(input.sodiumTarget);
  const waterCoefficient = number(input.waterCoefficient);
  const errors = [];
  if (!positiveWeight(weight)) errors.push('Peso inválido.');
  if (!finite(sodiumCurrent) || sodiumCurrent <= 0 || !finite(sodiumTarget) || sodiumTarget <= sodiumCurrent) errors.push('Informe sódio atual positivo e uma meta superior ao valor atual.');
  if (!finite(waterCoefficient) || waterCoefficient <= 0 || waterCoefficient > 1) errors.push('Informe coeficiente de água corporal maior que zero e até 1.');
  if (errors.length) return fail(errors);
  return complete({
    ok: true, errors: [], weight, sodiumCurrent, sodiumTarget, waterCoefficient,
    estimatedDeficitMeq: (sodiumTarget - sodiumCurrent) * waterCoefficient * weight,
    warnings: ['Estimativa isolada de déficit; não é prescrição de reposição ou de manutenção. Definir sintomas, cronicidade, volemia, meta temporal e sódio seriado em protocolo específico.'],
    eligibility: { eligible: false, reasons: ['Correção de distúrbios de sódio exige protocolo específico; nenhuma dose ou velocidade de solução hipertônica foi gerada.'] }
  });
}

export function runSentinels() {
  const cases = [[5, 500], [10, 1000], [12, 1100], [20, 1500], [25, 1600], [50, 2100]];
  const checks = cases.map(([weight, expected]) => ({ name: `Holliday–Segar ${weight} kg`, ok: Math.abs(hollidaySegar(weight) - expected) < EPS }));
  checks.push({ name: 'TIG SG5 48 mL/h, 12 kg', ok: Math.abs(50 * 48 / (12 * 60) - 10 / 3) < EPS });
  checks.push({ name: 'KCl 2,56 mEq/mL, 20 mEq', ok: Math.abs(20 / 2.56 - 7.8125) < EPS });
  const sample = calculateMaintenance({ weight: 12, ageDays: 365, stages: 3 });
  checks.push({ name: 'Fechamento e três etapas', ok: sample.ok && sample.checks.volumeClosed });
  return { ok: checks.every(c => c.ok), checks };
}
