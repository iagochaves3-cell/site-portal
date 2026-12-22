// Descoberta documental. Estas funções não calculam nem validam prescrições.
export function normalize(value = '') {
  return String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

export function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

export function parseWeight(raw) {
  const text = String(raw ?? '').trim();
  if (!text) return { value: null, valid: true, error: '' };
  if (!/^\d+(?:[.,]\d+)?$/.test(text)) return { value: null, valid: false, error: 'Informe um peso positivo em kg, como 8,5.' };
  const value = Number(text.replace(',', '.'));
  if (!Number.isFinite(value) || value <= 0) return { value: null, valid: false, error: 'O peso deve ser maior que zero.' };
  return { value, valid: true, error: '' };
}

export function matchFilters(item, filters = {}) {
  const unknown = [];
  const mismatches = [];
  for (const [field, key, label] of [['ageGroup','ageGroups','faixa etária'], ['route','routes','via'], ['indication','indications','indicação']]) {
    if (!filters[field]) continue;
    const known = item[key];
    if (!Array.isArray(known) || !known.length) unknown.push(label);
    else if (!known.includes(filters[field])) {
      if (item[key + 'Complete'] === false) unknown.push(label);
      else mismatches.push(label);
    }
  }
  if (filters.weightKg !== null && filters.weightKg !== undefined) {
    const w = item.weightRange;
    if (!w || (!Number.isFinite(w.min) && !Number.isFinite(w.max))) unknown.push('peso');
    else if ((Number.isFinite(w.min) && filters.weightKg < w.min) || (Number.isFinite(w.max) && filters.weightKg > w.max)) mismatches.push('peso');
    else if (!Number.isFinite(w.min) || !Number.isFinite(w.max)) unknown.push('peso');
  }
  if (filters.kind && item.kind !== filters.kind) mismatches.push('tipo');
  if (filters.moduleId && item.moduleId !== filters.moduleId) mismatches.push('módulo');
  return { matches: !mismatches.length && (filters.includeUnknown !== false || !unknown.length), unknown, mismatches, status: mismatches.length ? 'different' : unknown.length ? 'unknown' : 'match' };
}

export function searchCatalog(items, query = '', filters = {}) {
  const q = normalize(query).slice(0, 200);
  const words = q.split(' ').filter(Boolean);
  const results = [];
  for (const item of items) {
    const title = normalize(item.title);
    const full = normalize([item.title, item.description, item.moduleTitle, item.kind, ...(item.keywords || [])].join(' '));
    if (words.some(w => !full.includes(w))) continue;
    const filter = matchFilters(item, filters);
    if (!filter.matches) continue;
    let score = q ? (title === q ? 100 : title.startsWith(q) ? 80 : title.includes(q) ? 60 : 0) : 0;
    score += words.filter(w => title.includes(w)).length * 10;
    if (item.kind === 'modulo') score += q ? 5 : 20;
    if (!filter.unknown.length) score += 2;
    results.push({ item, filter, score });
  }
  return results.sort((a,b) => b.score-a.score || a.item.title.localeCompare(b.item.title,'pt-BR'));
}

export function safeExternalUrl(value) {
  try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password ? u.href : null; }
  catch { return null; }
}

export function versionLabel(project) {
  return Number.isInteger(project.publishedVersion) ? `v${project.publishedVersion} publicada` : 'Versão publicada não confirmada';
}

export function sanitizeFavorites(values, projects) {
  const ids = new Set(projects.map(p => p.id));
  return Array.isArray(values) ? [...new Set(values.filter(v => typeof v === 'string' && ids.has(v)))] : [];
}

// Cada origem conserva seus próprios limites. A finalidade comum é pesquisável,
// mas não transfere idade, vias ou limites de peso entre projetos.
export function buildIndex(data) {
  const groups = new Map(data.groups.map(g => [g.id,g]));
  const projects = new Map(data.projects.map(p => [p.id,p]));
  return [
    ...data.projects.map(p=>({
      id:'modulo--'+p.id,moduleId:p.id,moduleTitle:p.title,title:p.title,
      description:p.description,kind:'modulo',groupId:p.groupId,
      keywords:[...p.tags,...p.aliases,groups.get(p.groupId).title],
      url:p.url,ageGroups:p.ageGroups,routes:p.routes,routesComplete:p.routesComplete,
      indications:p.indications,weightRange:p.weightRange
    })),
    ...data.entries.map(e=>({...e,moduleTitle:projects.get(e.moduleId).title}))
  ];
}

// Somente a exibição é consolidada. Não juntar resultados de filtros com
// diferentes graus de certeza, nem colapsar fichas individuais.
export function groupResults(matches) {
  const result = [], visible = new Map();
  for (const row of matches) {
    if (row.item.kind!=='modulo') {result.push(row);continue;}
    const key = JSON.stringify([row.item.groupId,row.filter.unknown]);
    if (!visible.has(key)) {
      const group = {...row,members:[]};
      visible.set(key,group);
      result.push(group);
    }
    visible.get(key).members.push(row.item.moduleId);
  }
  return result;
}
