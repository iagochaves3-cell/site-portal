// src/shims/next-headers.mjs
async function headers() {
  const atual = requisicao.getStore();
  if (!atual) throw new Error("headers() chamado fora de uma requisição");
  return atual.headers;
}

// ../src/pkg/revisao-pediatrica-continua/app/chatgpt-auth.ts
var USER_ID_HEADER = "oai-authenticated-user-id";
var USER_EMAIL_HEADER = "oai-authenticated-user-email";
var USER_FULL_NAME_HEADER = "oai-authenticated-user-full-name";
var USER_FULL_NAME_ENCODING_HEADER = "oai-authenticated-user-full-name-encoding";
var PERCENT_ENCODED_UTF8 = "percent-encoded-utf-8";
async function getChatGPTUser() {
  const requestHeaders = await headers();
  const userId = requestHeaders.get(USER_ID_HEADER);
  const email = requestHeaders.get(USER_EMAIL_HEADER);
  if (!userId || !email) return null;
  const encodedFullName = requestHeaders.get(USER_FULL_NAME_HEADER);
  const fullName = encodedFullName && requestHeaders.get(USER_FULL_NAME_ENCODING_HEADER) === PERCENT_ENCODED_UTF8 ? safeDecodeURIComponent(encodedFullName) : null;
  return {
    userId,
    displayName: fullName ?? email,
    email,
    fullName
  };
}
function safeDecodeURIComponent(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return null;
  }
}

// ../src/pkg/revisao-pediatrica-continua/lib/model.ts
var STATUSES = ["não iniciada", "em revisão", "parcial", "integral", "bloqueada", "validada"];
var PRIORITIES = ["crítica", "alta", "média", "baixa"];
var GATE_IDS = ["documental", "farmaceutico", "matematico"];
var EMPTY_CALC = { mode: "não aplicável", reason: "", amount: "", amountUnit: "mg", concentration: "", concentrationUnit: "mg/mL", weight: "", doseRate: "", doseRateUnit: "mcg/kg/min", observedResult: "", tolerancePercent: "0,1" };
function blankContent() {
  return { title: "", kind: "tema clínico", specialty: "Pediatria geral", priority: "média", project: "Revisão independente", summary: "", scope: "", population: "", setting: "", owner: "", dueDate: "", status: "não iniciada", evidence: "", recommendation: "", dose: "", conclusion: "", nextStep: "", references: [], blocks: [], issues: [], calculation: { ...EMPTY_CALC } };
}
function pendingGates(version) {
  return GATE_IDS.map((id2) => ({ id: id2, result: "pendente", reviewer: "", reason: "", at: "", version }));
}
function seedContents() {
  const rows = [
    ["Reidratação pediátrica", "protocolo", "Gastroenterologia", "alta", "Reidratação Pediátrica", "Comparar escopo, classificação e esquemas documentados nas fontes oficiais."],
    ["Antibioticoterapia nas infecções comuns", "protocolo", "Infectologia", "alta", "Prescrição Pediátrica Segura", "Revisar indicações, apresentações, limites e referências por diagnóstico."],
    ["Infusões contínuas em pediatria", "medicamento", "Terapia intensiva", "alta", "Medicações em BIC", "Documentar concentrações, unidades e conferência matemática dos esquemas."],
    ["Reanimação neonatal", "protocolo", "Neonatologia", "alta", "Neonatologia", "Organizar as fontes e delimitar as populações de cada documento."],
    ["Analgesia e antitérmicos", "medicamento", "Farmacologia", "média", "Medicações Pediátricas", "Revisar apresentações, faixas documentadas e limites por indicação."],
    ["Crise de asma", "tema clínico", "Pneumologia", "média", "Prescrição Pediátrica Segura", "Reunir evidências e recomendações para revisão por gravidade."],
    ["Escores de disfunção orgânica", "tema clínico", "Emergência", "média", "Escores Clínicos", "Conferir critérios, fontes, testes de cálculo e versões."],
    ["Orientações de alta e sinais de alarme", "tema clínico", "Pediatria geral", "média", "Orientações aos Pais", "Revisar clareza, rastreabilidade e adequação das orientações por tema."]
  ];
  return rows.map(([title, kind, specialty, priority, project, summary]) => ({ ...blankContent(), title, kind, specialty, priority, project, summary, nextStep: "Definir escopo e cadastrar as referências para iniciar a revisão." }));
}
function newId(prefix = "item") {
  return `${prefix}_${crypto.randomUUID()}`;
}

// ../src/pkg/revisao-pediatrica-continua/lib/rules.ts
var nonempty = (value) => typeof value === "string" && value.trim().length > 0;
function decimal(value) {
  if (typeof value !== "string" || !/^\+?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(value.trim())) return null;
  const number = Number(value.trim().replace(",", "."));
  return Number.isFinite(number) ? number : null;
}
function positive(value, label, errors) {
  const number = decimal(value);
  if (number === null || number <= 0) {
    errors.push(`${label}: informe um número finito maior que zero; use vírgula ou ponto decimal, sem separador de milhar.`);
    return null;
  }
  return number;
}
function show(value) {
  return Number.isInteger(value) ? String(value) : String(Number(value.toPrecision(12))).replace(".", ",");
}
function calculate(calculation) {
  const output = {
    applicable: calculation?.mode !== "não aplicável",
    valid: false,
    errors: [],
    formula: "",
    reverseFormula: "",
    result: null,
    unit: "",
    total: null,
    reverse: null,
    expectedInput: null,
    absoluteError: null,
    relativeError: null,
    withinTolerance: null,
    steps: []
  };
  if (!calculation || !["não aplicável", "volume", "infusão"].includes(calculation.mode)) {
    output.errors.push("Selecione um modo de cálculo reconhecido.");
    return output;
  }
  if (calculation.mode === "não aplicável") {
    output.applicable = false;
    if (!nonempty(calculation.reason)) output.errors.push("Justifique explicitamente por que o cálculo não se aplica ao escopo revisado.");
    output.formula = "Não aplicável ao escopo documentado.";
    output.valid = output.errors.length === 0;
    return output;
  }
  output.unit = calculation.mode === "volume" ? "mL" : "mL/h";
  const concentration = positive(calculation.concentration, "Concentração", output.errors);
  const observed = positive(calculation.observedResult, "Resultado independente para conferência reversa", output.errors);
  const tolerance = decimal(calculation.tolerancePercent);
  if (tolerance === null || tolerance < 0 || tolerance > 1) {
    output.errors.push("A tolerância deve ser um número entre 0 e 1%, inclusive.");
  }
  const concentrationUnitValid = ["mg/mL", "mcg/mL"].includes(calculation.concentrationUnit);
  if (!concentrationUnitValid) output.errors.push("A concentração deve usar mg/mL ou mcg/mL.");
  const concentrationToMcg = calculation.concentrationUnit === "mg/mL" ? 1e3 : 1;
  const massUnit = calculation.concentrationUnit === "mg/mL" ? "mg" : "mcg";
  if (calculation.mode === "volume") {
    const amount = positive(calculation.amount, "Quantidade documentada", output.errors);
    const amountUnitValid = ["mg", "mcg"].includes(calculation.amountUnit);
    if (!amountUnitValid) output.errors.push("A quantidade deve usar mg ou mcg.");
    const amountToMcg = calculation.amountUnit === "mg" ? 1e3 : 1;
    output.formula = "Volume (mL) = quantidade (mcg) ÷ concentração (mcg/mL).";
    output.reverseFormula = `Quantidade reversa (${calculation.amountUnit}) = volume informado (mL) × concentração (mcg/mL) ÷ ${amountToMcg}.`;
    if (amount !== null && concentration !== null && concentrationUnitValid && amountUnitValid) {
      output.expectedInput = amount;
      output.total = amount * amountToMcg / concentrationToMcg;
      output.result = amount * amountToMcg / (concentration * concentrationToMcg);
      output.steps.push(
        `Quantidade: ${show(amount)} ${calculation.amountUnit} × ${amountToMcg} = ${show(amount * amountToMcg)} mcg.`,
        `Concentração: ${show(concentration)} ${calculation.concentrationUnit} × ${concentrationToMcg} = ${show(concentration * concentrationToMcg)} mcg/mL.`,
        `Volume: ${show(amount * amountToMcg)} ÷ ${show(concentration * concentrationToMcg)} = ${show(output.result)} mL.`
      );
      if (observed !== null) {
        output.reverse = observed * concentration * (concentrationToMcg / amountToMcg);
        output.steps.push(`Reverso: ${show(observed)} mL × ${show(concentration)} ${calculation.concentrationUnit} × ${show(concentrationToMcg / amountToMcg)} = ${show(output.reverse)} ${calculation.amountUnit}.`);
      }
    }
  } else {
    const weight = positive(calculation.weight, "Peso documental", output.errors);
    const doseRate = positive(calculation.doseRate, "Taxa documentada", output.errors);
    const rateUnitValid = ["mcg/kg/min", "mcg/kg/h", "mg/kg/h"].includes(calculation.doseRateUnit);
    if (!rateUnitValid) output.errors.push("A taxa deve usar mcg/kg/min, mcg/kg/h ou mg/kg/h.");
    const timeToHour = calculation.doseRateUnit === "mcg/kg/min" ? 60 : 1;
    const rateToMcg = calculation.doseRateUnit === "mg/kg/h" ? 1e3 : 1;
    output.formula = `Velocidade (mL/h) = taxa × peso (kg) × ${timeToHour} × ${rateToMcg} ÷ concentração (mcg/mL).`;
    output.reverseFormula = `Taxa reversa (${calculation.doseRateUnit}) = velocidade informada (mL/h) × concentração (mcg/mL) ÷ peso (kg) ÷ ${timeToHour} ÷ ${rateToMcg}.`;
    if (weight !== null && doseRate !== null && concentration !== null && concentrationUnitValid && rateUnitValid) {
      output.expectedInput = doseRate;
      const hourlyMcg = doseRate * weight * timeToHour * rateToMcg;
      output.total = hourlyMcg / concentrationToMcg;
      output.result = hourlyMcg / (concentration * concentrationToMcg);
      output.steps.push(
        `Taxa registrada: ${show(doseRate)} ${calculation.doseRateUnit}; peso documental: ${show(weight)} kg.`,
        `Massa por hora: ${show(doseRate)} × ${show(weight)} × ${timeToHour} × ${rateToMcg} = ${show(hourlyMcg)} mcg/h = ${show(output.total)} ${massUnit}/h.`,
        `Concentração: ${show(concentration)} ${calculation.concentrationUnit} × ${concentrationToMcg} = ${show(concentration * concentrationToMcg)} mcg/mL.`,
        `Velocidade: ${show(hourlyMcg)} ÷ ${show(concentration * concentrationToMcg)} = ${show(output.result)} mL/h.`
      );
      if (observed !== null) {
        const recoveredMassPerHour = observed * concentration;
        const recoveredMcgPerKgHour = recoveredMassPerHour * concentrationToMcg / weight;
        output.reverse = recoveredMcgPerKgHour / timeToHour / rateToMcg;
        output.steps.push(`Reverso: ${show(observed)} × ${show(concentration)} × ${concentrationToMcg} ÷ ${show(weight)} ÷ ${timeToHour} ÷ ${rateToMcg} = ${show(output.reverse)} ${calculation.doseRateUnit}.`);
      }
    }
  }
  for (const key of ["result", "total", "reverse"]) {
    if (output[key] !== null && (!Number.isFinite(output[key]) || output[key] <= 0)) {
      output.errors.push("O cálculo excede a precisão numérica disponível ou produz um valor não positivo; revise as entradas.");
      output[key] = null;
    }
  }
  if (output.reverse !== null && output.expectedInput !== null && output.result !== null) {
    output.absoluteError = Math.abs(output.reverse - output.expectedInput);
    output.relativeError = output.absoluteError / output.expectedInput * 100;
    if (tolerance !== null && tolerance >= 0 && tolerance <= 1) {
      const machineRounding = Number.EPSILON * Math.max(Math.abs(output.reverse), Math.abs(output.expectedInput)) * 8;
      output.withinTolerance = output.absoluteError <= tolerance / 100 * output.expectedInput + machineRounding;
      output.steps.push(`Diferença absoluta: ${show(output.absoluteError)}; diferença relativa: ${show(output.relativeError)}%; tolerância registrada: ${show(tolerance)}%.`);
      if (!output.withinTolerance) output.errors.push("O cálculo reverso diverge da entrada documentada acima da tolerância registrada.");
    }
  }
  output.valid = output.errors.length === 0 && output.result !== null && output.reverse !== null && output.withinTolerance === true;
  return output;
}
function safeUrl(url2) {
  if (!nonempty(url2) || /[\u0000-\u001f\u007f]/.test(url2)) return false;
  try {
    const parsed = new URL(url2.trim());
    return ["http:", "https:"].includes(parsed.protocol) && !!parsed.hostname && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}
function validDate(value) {
  if (!nonempty(value) || !/^\d{4}-\d{2}-\d{2}(?:T.*)?$/.test(value)) return false;
  const parsed = new Date(value);
  if (!Number.isFinite(parsed.getTime())) return false;
  const calendarDate = value.slice(0, 10);
  const day = /* @__PURE__ */ new Date(`${calendarDate}T00:00:00Z`);
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === calendarDate;
}
function sourceProblems(reference) {
  const problems = [];
  const label = nonempty(reference.title) ? reference.title : "sem título";
  if (!nonempty(reference.id) || !nonempty(reference.title) || !nonempty(reference.organization)) problems.push(`Referência “${label}”: informe identificador, título e instituição/autoria.`);
  if (!safeUrl(reference.url)) problems.push(`Referência “${label}”: informe URL http(s) válida e sem credenciais.`);
  if (!validDate(reference.consultedAt)) problems.push(`Referência “${label}”: registre uma data de consulta válida.`);
  if (!nonempty(reference.location)) problems.push(`Referência “${label}”: identifique página, seção ou localização da evidência.`);
  if (!["consultada", "conferida"].includes(reference.state)) problems.push(`Referência “${label}”: a fonte ainda não foi registrada como consultada ou conferida.`);
  return problems;
}
var gateIds = ["documental", "farmaceutico", "matematico"];
var gateNames = { documental: "Clínico e documental", farmaceutico: "Farmacêutico", matematico: "Matemático e reverso" };
function gateProblems(topic, id2) {
  const candidates = Array.isArray(topic.gates) ? topic.gates.filter((gate2) => gate2.id === id2) : [];
  const label = gateNames[id2];
  if (candidates.length !== 1) return [`Gate ${label}: deve existir um único registro de checagem.`];
  const gate = candidates[0];
  const problems = [];
  if (gate.result === "pendente" || !["conferido", "não aplicável"].includes(gate.result)) problems.push(`Gate ${label}: checagem pendente.`);
  if (gate.version !== topic.version) problems.push(`Gate ${label}: a checagem não pertence à versão atual.`);
  if (!nonempty(gate.reviewer) || !nonempty(gate.reason) || !validDate(gate.at)) problems.push(`Gate ${label}: informe revisor, justificativa/evidência e data válida.`);
  if (id2 === "documental" && gate.result !== "conferido") problems.push("Gate Clínico e documental: precisa estar conferido.");
  if (id2 === "farmaceutico" && gate.result === "não aplicável" && (nonempty(topic.dose) || topic.calculation.mode !== "não aplicável")) problems.push("Gate Farmacêutico: não aplicável somente quando não há dose documentada nem cálculo ativo.");
  if (id2 === "matematico") {
    if (topic.calculation.mode !== "não aplicável") {
      if (gate.result !== "conferido") problems.push("Gate Matemático e reverso: um cálculo ativo exige checagem conferida.");
      if (!calculate(topic.calculation).valid) problems.push("Gate Matemático e reverso: o cálculo direto e o reverso precisam estar completos e consistentes.");
    } else if (gate.result !== "não aplicável") {
      problems.push("Gate Matemático e reverso: registre não aplicável com justificativa, pois não há cálculo auditado nesta versão.");
    } else if (!nonempty(topic.calculation.reason)) {
      problems.push("Gate Matemático e reverso: justifique no registro de cálculo por que a operação aritmética não se aplica.");
    }
  }
  return problems;
}
function validationProblems(topic) {
  const problems = [];
  if (!["integral", "validada"].includes(topic.status)) problems.push("Conclua a revisão integral antes de solicitar validação.");
  for (const [key, label] of [["title", "título"], ["scope", "escopo"], ["population", "população"], ["setting", "cenário"], ["evidence", "evidência"], ["recommendation", "recomendação"], ["conclusion", "conclusão"]]) {
    if (!nonempty(topic[key])) problems.push(`Preencha ${label} do tema.`);
  }
  const references = Array.isArray(topic.references) ? topic.references : [];
  const ids = references.map((reference) => reference.id);
  if (new Set(ids).size !== ids.length) problems.push("Existem referências com identificadores duplicados.");
  const consulted = references.filter((reference) => ["consultada", "conferida"].includes(reference.state));
  if (consulted.length === 0) problems.push("Cadastre ao menos uma fonte consultada ou conferida, com identificação e localização da evidência.");
  for (const reference of consulted) problems.push(...sourceProblems(reference));
  const blocks = Array.isArray(topic.blocks) ? topic.blocks : [];
  if (blocks.length === 0) problems.push("Registre ao menos um bloco documental com conteúdo e referência de suporte.");
  const blockIds = blocks.map((block) => block.id);
  if (new Set(blockIds).size !== blockIds.length) problems.push("Existem blocos documentais com identificadores duplicados.");
  for (const block of blocks) {
    const label = nonempty(block.title) ? block.title : "sem título";
    if (!nonempty(block.id) || !nonempty(block.title) || !nonempty(block.text)) problems.push(`Bloco “${label}”: informe identificador, título e conteúdo.`);
    if (!Array.isArray(block.referenceIds) || block.referenceIds.length === 0) {
      problems.push(`Bloco “${label}”: vincule ao menos uma referência consultada.`);
    } else {
      for (const id2 of block.referenceIds) {
        const reference = references.find((item) => item.id === id2);
        if (!reference) problems.push(`Bloco “${label}”: a referência ${id2} não existe nesta versão.`);
        else if (sourceProblems(reference).length > 0) problems.push(`Bloco “${label}”: a referência “${reference.title || id2}” precisa estar consultada e completamente identificada.`);
      }
    }
  }
  for (const issue of Array.isArray(topic.issues) ? topic.issues : []) {
    if (!nonempty(issue.description)) problems.push("Há uma lacuna ou risco sem descrição.");
    if (issue.state === "aberta" && ["crítica", "alta"].includes(issue.severity)) problems.push(`${issue.kind === "risco" ? "Risco" : "Lacuna"} ${issue.severity} em aberto: ${issue.description || "sem descrição"}.`);
    if (issue.state === "resolvida" && !nonempty(issue.resolution)) problems.push(`Registre a resolução de: ${issue.description || "lacuna/risco sem descrição"}.`);
  }
  const calculation = calculate(topic.calculation);
  problems.push(...calculation.errors);
  if (nonempty(topic.dose) && topic.calculation.mode === "não aplicável" && !nonempty(topic.calculation.reason)) problems.push("Há dose documentada: justifique explicitamente a ausência de cálculo neste escopo, sem atribuir conferência aritmética.");
  for (const id2 of gateIds) problems.push(...gateProblems(topic, id2));
  return [...new Set(problems)];
}

// ../src/pkg/revisao-pediatrica-continua/lib/server.ts
var ApiError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
var short = external_exports.string().trim().max(300);
var prose = external_exports.string().trim().max(2e4);
var id = external_exports.string().min(1).max(100).regex(/^[A-Za-z0-9_-]+$/);
var date = external_exports.string().trim().refine((value) => {
  if (!value) return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = /* @__PURE__ */ new Date(`${value}T00:00:00Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}, "Data inválida. Use AAAA-MM-DD.");
var url = external_exports.string().trim().max(3e3).refine((value) => {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return ["http:", "https:"].includes(parsed.protocol) && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}, "Informe um link HTTP ou HTTPS válido, sem credenciais.");
var numberText = external_exports.string().trim().max(50).refine((value) => !value || /^\+?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(value) && Number.isFinite(Number(value.replace(",", "."))), "Use um número decimal finito, com vírgula ou ponto, sem separador de milhar.");
var contentSchema = external_exports.object({
  title: short.min(1, "Informe o título do tema."),
  kind: external_exports.enum(["protocolo", "medicamento", "tema clínico"]),
  specialty: short.min(1),
  priority: external_exports.enum(PRIORITIES),
  project: short.min(1),
  summary: prose,
  scope: prose,
  population: prose,
  setting: prose,
  owner: short,
  dueDate: date,
  status: external_exports.enum(STATUSES),
  evidence: prose,
  recommendation: prose,
  dose: prose,
  conclusion: prose,
  nextStep: prose,
  references: external_exports.array(external_exports.object({
    id,
    title: short,
    organization: short,
    url,
    publicationDate: short,
    consultedAt: date,
    location: external_exports.string().trim().max(2e3),
    state: external_exports.enum(["cadastrada", "consultada", "conferida"])
  }).strict()).max(100),
  blocks: external_exports.array(external_exports.object({ id, title: short, text: prose, referenceIds: external_exports.array(id).max(100) }).strict()).max(100),
  issues: external_exports.array(external_exports.object({
    id,
    kind: external_exports.enum(["lacuna", "risco"]),
    severity: external_exports.enum(PRIORITIES),
    description: prose.min(1),
    state: external_exports.enum(["aberta", "resolvida"]),
    resolution: prose
  }).strict()).max(100),
  calculation: external_exports.object({
    mode: external_exports.enum(["não aplicável", "volume", "infusão"]),
    reason: prose,
    amount: numberText,
    amountUnit: external_exports.enum(["mg", "mcg"]),
    concentration: numberText,
    concentrationUnit: external_exports.enum(["mg/mL", "mcg/mL"]),
    weight: numberText,
    doseRate: numberText,
    doseRateUnit: external_exports.enum(["mcg/kg/min", "mcg/kg/h", "mg/kg/h"]),
    observedResult: numberText,
    tolerancePercent: numberText
  }).strict()
}).strict().superRefine((content, ctx) => {
  for (const key of ["references", "blocks", "issues"]) {
    const ids = content[key].map((item) => item.id);
    if (new Set(ids).size !== ids.length) ctx.addIssue({ code: "custom", path: [key], message: "Identificadores duplicados." });
  }
  const refs = new Set(content.references.map((ref) => ref.id));
  content.blocks.forEach((block, index) => {
    if (new Set(block.referenceIds).size !== block.referenceIds.length || block.referenceIds.some((ref) => !refs.has(ref))) {
      ctx.addIssue({ code: "custom", path: ["blocks", index, "referenceIds"], message: "O bloco contém referências duplicadas ou inexistentes." });
    }
  });
  content.issues.forEach((issue, index) => {
    if (issue.state === "resolvida" && !issue.resolution) ctx.addIssue({ code: "custom", path: ["issues", index, "resolution"], message: "Documente a resolução da pendência." });
  });
  if (content.status === "bloqueada" && (!content.nextStep || !content.conclusion && !content.issues.some((issue) => issue.state === "aberta"))) {
    ctx.addIssue({ code: "custom", path: ["status"], message: "Tema bloqueado exige motivo em conclusão ou pendência aberta, e próximo passo." });
  }
});
var identityFields = { reviewer: short.min(1, "Identifique o revisor declarado."), reason: prose.min(1, "Documente a justificativa e evidência da decisão.") };
var lockFields = { topicId: id, etag: external_exports.number().int().positive() };
var commandSchema = external_exports.discriminatedUnion("action", [
  external_exports.object({ action: external_exports.literal("create"), content: contentSchema, summary: short.min(1) }).strict(),
  external_exports.object({ action: external_exports.literal("update"), ...lockFields, content: contentSchema, summary: short.min(1) }).strict(),
  external_exports.object({ action: external_exports.literal("gate"), ...lockFields, gate: external_exports.object({ id: external_exports.enum(GATE_IDS), result: external_exports.enum(["pendente", "conferido", "não aplicável"]), ...identityFields }).strict() }).strict(),
  external_exports.object({ action: external_exports.literal("validate"), ...lockFields, ...identityFields }).strict(),
  external_exports.object({ action: external_exports.literal("proposal"), ...lockFields, proposal: external_exports.object({ targetProject: short.min(1), targetUrl: url, blockIds: external_exports.array(id).min(1).max(100), diff: prose.min(1), ...identityFields }).strict() }).strict(),
  external_exports.object({ action: external_exports.literal("approveProposal"), ...lockFields, proposalId: id, ...identityFields }).strict()
]);
async function hashContent(content) {
  const normalized = { ...content, status: content.status === "validada" ? "integral" : content.status };
  const bytes = new TextEncoder().encode(JSON.stringify(normalized));
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
async function makeTopic(content, actor, topicId = newId("tema"), now = (/* @__PURE__ */ new Date()).toISOString()) {
  return {
    ...content,
    id: topicId,
    version: 1,
    etag: 1,
    createdAt: now,
    updatedAt: now,
    updatedBy: actor,
    hash: await hashContent(content),
    gates: pendingGates(1),
    validation: null,
    proposals: []
  };
}
function eventFor(topic, actor, action, summary) {
  return { id: newId("evento"), topicId: topic.id, version: topic.version, at: topic.updatedAt, actor, action, summary, snapshot: topic };
}
function insertEvent(db, owner, event) {
  return db.prepare("INSERT INTO review_events (event_id, owner_id, topic_id, version, at, actor, action, summary, snapshot) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").bind(event.id, owner, event.topicId, event.version, event.at, event.actor, event.action, event.summary, JSON.stringify(event.snapshot));
}
async function initializeWorkspace(db, owner, actor) {
  const initialized = await db.prepare("SELECT owner_id FROM review_workspaces WHERE owner_id = ?").bind(owner).first();
  if (initialized) return;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const topics = await Promise.all(seedContents().map((content, index) => makeTopic(content, actor, `inicial_${index + 1}`, now)));
  const statements = [];
  for (const topic of topics) {
    statements.push(db.prepare("INSERT OR IGNORE INTO review_topics (owner_id, id, data, etag, updated_at) VALUES (?, ?, ?, ?, ?)").bind(owner, topic.id, JSON.stringify(topic), topic.etag, now));
    const event = eventFor(topic, actor, "criação", "Fila inicial de planejamento. Sem revisão clínica ou dose preenchida.");
    statements.push(db.prepare("INSERT INTO review_events (event_id, owner_id, topic_id, version, at, actor, action, summary, snapshot) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM review_events WHERE owner_id = ? AND topic_id = ?)").bind(event.id, owner, topic.id, 1, now, actor, "criação", event.summary, JSON.stringify(topic), owner, topic.id));
  }
  statements.push(db.prepare("INSERT OR IGNORE INTO review_workspaces (owner_id, initialized_at) VALUES (?, ?)").bind(owner, now));
  await db.batch(statements);
}
async function getTopics(db, owner) {
  const rows = await db.prepare("SELECT data FROM review_topics WHERE owner_id = ? ORDER BY updated_at DESC, id ASC").bind(owner).all();
  return rows.results.map((row) => JSON.parse(row.data));
}
async function getTopic(db, owner, topicId) {
  const row = await db.prepare("SELECT data FROM review_topics WHERE owner_id = ? AND id = ?").bind(owner, topicId).first();
  if (!row) throw new ApiError(404, "Tema não encontrado nesta conta.");
  return JSON.parse(row.data);
}
async function getHistory(db, owner, topicId, cursor) {
  await getTopic(db, owner, topicId);
  const rows = await db.prepare(`SELECT sequence, event_id, topic_id, version, at, actor, action, summary, snapshot FROM review_events WHERE owner_id = ? AND topic_id = ? ${cursor ? "AND sequence < ?" : ""} ORDER BY sequence DESC LIMIT 101`).bind(...cursor ? [owner, topicId, cursor] : [owner, topicId]).all();
  const page = rows.results.slice(0, 100);
  return { history: page.map((row) => ({ id: row.event_id, topicId: row.topic_id, version: row.version, at: row.at, actor: row.actor, action: row.action, summary: row.summary, snapshot: JSON.parse(row.snapshot) })), nextCursor: rows.results.length > 100 ? page.at(-1).sequence : null };
}
async function commitChange(db, owner, before, after, event) {
  const results = await db.batch([
    db.prepare("INSERT INTO review_events (event_id, owner_id, topic_id, version, at, actor, action, summary, snapshot) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ? FROM review_topics WHERE owner_id = ? AND id = ? AND etag = ?").bind(event.id, owner, after.id, after.version, event.at, event.actor, event.action, event.summary, JSON.stringify(after), owner, before.id, before.etag),
    db.prepare("UPDATE review_topics SET data = ?, etag = ?, updated_at = ? WHERE owner_id = ? AND id = ? AND etag = ?").bind(JSON.stringify(after), after.etag, after.updatedAt, owner, before.id, before.etag)
  ]);
  if (results[0].meta.changes !== 1 || results[1].meta.changes !== 1) throw new ApiError(409, "Este tema foi alterado em outra janela. Recarregue a versão atual e compare antes de salvar novamente.");
  return after;
}
function requireCurrentValidation(topic) {
  if (topic.status !== "validada" || !topic.validation || topic.validation.version !== topic.version || topic.validation.hash !== topic.hash || validationProblems(topic).length) {
    throw new ApiError(422, "A proposta exige um tema validado na versão atual, com todas as checagens pertinentes.");
  }
}
async function executeCommand(db, owner, actor, command) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (command.action === "create") {
    if (command.content.status === "validada") throw new ApiError(422, "A validação exige revisão explícita dos gates após salvar o tema.");
    const topic = await makeTopic(command.content, actor, newId("tema"), now);
    const event = eventFor(topic, actor, "criação", command.summary);
    await db.batch([
      db.prepare("INSERT INTO review_topics (owner_id, id, data, etag, updated_at) VALUES (?, ?, ?, ?, ?)").bind(owner, topic.id, JSON.stringify(topic), 1, now),
      insertEvent(db, owner, event)
    ]);
    return topic;
  }
  const before = await getTopic(db, owner, command.topicId);
  if (before.etag !== command.etag) throw new ApiError(409, "Versão desatualizada. Recarregue e compare antes de salvar; seus dados não foram sobrescritos.");
  let after = { ...before, etag: before.etag + 1, updatedAt: now, updatedBy: actor };
  let action;
  let summary;
  if (command.action === "update") {
    if (command.content.status === "validada") throw new ApiError(422, "Selecione integral para salvar a revisão. Validada só é aplicada pela revisão final explícita.");
    const version = before.version + 1;
    after = { ...after, ...command.content, version, hash: await hashContent(command.content), gates: pendingGates(version), validation: null };
    action = "edição";
    summary = command.summary;
  } else if (command.action === "gate") {
    const gate = { ...command.gate, at: now, version: before.version };
    after = {
      ...after,
      gates: before.gates.map((existing) => existing.id === gate.id ? gate : existing),
      validation: null,
      status: before.status === "validada" ? "integral" : before.status
    };
    action = "checagem";
    summary = `Checagem ${gate.id}: ${gate.result}. Revisor declarado: ${gate.reviewer}. ${gate.reason}`;
  } else if (command.action === "validate") {
    const problems = validationProblems(before);
    if (problems.length) throw new ApiError(422, problems.join("\n"));
    if (before.issues.some((issue) => issue.state === "aberta") && command.reason.length < 20) {
      throw new ApiError(422, "Há pendências residuais abertas. Delimite seu impacto e justifique expressamente por que a validação permanece adequada.");
    }
    after = { ...after, status: "validada", validation: { reviewer: command.reviewer, reason: command.reason, at: now, version: before.version, hash: before.hash } };
    action = "validação";
    summary = `Validação explícita da versão ${before.version}. Revisor declarado: ${command.reviewer}. ${command.reason}`;
  } else if (command.action === "proposal") {
    requireCurrentValidation(before);
    if (new Set(command.proposal.blockIds).size !== command.proposal.blockIds.length || command.proposal.blockIds.some((block) => !before.blocks.some((existing) => existing.id === block))) {
      throw new ApiError(422, "Selecione blocos existentes, sem duplicações.");
    }
    if (before.proposals.length >= 100) throw new ApiError(422, "O tema atingiu 100 propostas. Exporte o histórico e organize o escopo antes de adicionar outra.");
    const proposal = { ...command.proposal, id: newId("proposta"), at: now, version: before.version, hash: before.hash, state: "preparada", approvedAt: "" };
    after = { ...after, proposals: [...before.proposals, proposal] };
    action = "proposta";
    summary = `Proposta preparada para ${proposal.targetProject}, versão ${proposal.version}. Sem envio ou alteração externa.`;
  } else {
    requireCurrentValidation(before);
    const proposal = before.proposals.find((existing) => existing.id === command.proposalId);
    if (!proposal) throw new ApiError(404, "Proposta não encontrada.");
    if (proposal.version !== before.version || proposal.hash !== before.hash) throw new ApiError(409, "Esta proposta pertence a uma versão anterior. Prepare uma nova proposta com o conteúdo atual.");
    if (proposal.state !== "preparada") throw new ApiError(409, "Esta proposta já foi aprovada para incorporação. Nenhuma alteração foi repetida.");
    after = { ...after, proposals: before.proposals.map((existing) => existing.id === proposal.id ? { ...existing, state: "aprovada para incorporação", approvedAt: now } : existing) };
    action = "aprovação";
    summary = `Proposta para ${proposal.targetProject} aprovada documentalmente por ${command.reviewer}: ${command.reason}. Nenhum conteúdo foi aplicado ou publicado no destino.`;
  }
  return commitChange(db, owner, before, after, eventFor(after, actor, action, summary));
}

// ../src/pkg/revisao-pediatrica-continua/app/api/workspace/route.ts
var dynamic = "force-dynamic";
function reply(data, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
}
function failure(error) {
  if (error instanceof ApiError) return reply({ error: error.message }, error.status);
  if (error instanceof ZodError) return reply({ error: error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("\n") }, 422);
  if (error instanceof SyntaxError) return reply({ error: "O conteúdo enviado não é um JSON válido." }, 400);
  console.error("Review workspace request failed", error instanceof Error ? error.message : "Unknown failure");
  return reply({ error: "Não foi possível confirmar a operação no servidor. Seus campos continuam disponíveis para revisão; tente novamente." }, 503);
}
async function context() {
  const user = await getChatGPTUser();
  if (!user) throw new ApiError(401, "Entre com sua conta ChatGPT para acessar sua fila persistente.");
  if (!env2.DB) throw new ApiError(503, "O armazenamento do painel ainda não está disponível.");
  return { db: env2.DB, user };
}
async function GET(request) {
  try {
    const { db, user } = await context();
    const url2 = new URL(request.url);
    if (url2.searchParams.get("history") === "1") {
      const topicId = url2.searchParams.get("topicId");
      if (!topicId || !/^[A-Za-z0-9_-]{1,100}$/.test(topicId)) throw new ApiError(400, "Informe um identificador de tema válido.");
      const rawCursor = url2.searchParams.get("cursor");
      const cursor = rawCursor === null ? void 0 : Number(rawCursor);
      if (cursor !== void 0 && (!Number.isSafeInteger(cursor) || cursor <= 0)) throw new ApiError(400, "Cursor de histórico inválido.");
      return reply(await getHistory(db, user.userId, topicId, cursor));
    }
    await initializeWorkspace(db, user.userId, user.displayName);
    return reply({ topics: await getTopics(db, user.userId), user: { name: user.displayName, id: user.userId }, persistent: true });
  } catch (error) {
    return failure(error);
  }
}
async function POST(request) {
  try {
    const { db, user } = await context();
    if (request.headers.get("x-review-edit") !== "explicit") throw new ApiError(403, "Ative explicitamente o modo de edição antes de salvar.");
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) throw new ApiError(403, "A gravação deve ser iniciada pelo próprio painel.");
    if (!request.headers.get("content-type")?.includes("application/json")) throw new ApiError(415, "Envie conteúdo no formato JSON.");
    if (Number(request.headers.get("content-length") || 0) > 512e3) throw new ApiError(413, "O registro excede 500 KB. Divida o conteúdo em temas menores.");
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > 512e3) throw new ApiError(413, "O registro excede 500 KB. Divida o conteúdo em temas menores.");
    const command = commandSchema.parse(JSON.parse(text));
    const topic = await executeCommand(db, user.userId, user.displayName, command);
    return reply({ topic }, command.action === "create" ? 201 : 200);
  } catch (error) {
    return failure(error);
  }
}

