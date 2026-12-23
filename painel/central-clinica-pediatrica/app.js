import {escapeHtml as esc, buildIndex, groupResults, parseWeight, searchCatalog, safeExternalUrl, versionLabel, sanitizeFavorites} from './search.js';

const $ = selector => document.querySelector(selector);
const main = $('#main');
const searchInput = $('#global-search');
const state = {data:null, query:'', filters:{ageGroup:'',weightKg:null,route:'',indication:'',kind:'',moduleId:'',includeUnknown:true}, rawWeight:'', weightError:'', favorites:[], limit:30, browsing:false};
const kindNames = {modulo:'Módulo', medicamento:'Medicamento', diagnostico:'Diagnóstico', procedimento:'Procedimento', tema:'Tema'};
const ageNames = {neonato:'Recém-nascido (<28 dias)',lactente:'Lactente (28 dias a <2 anos)',preescolar:'Pré-escolar (2 a <6 anos)',escolar:'Escolar (6 a <12 anos)',adolescente:'Adolescente (12 a <18 anos)'};
const routeNames = {VO:'Oral (VO)',IV:'Intravenosa (IV)',IO:'Intraóssea (IO)',IM:'Intramuscular (IM)',IN:'Intranasal (IN)',INAL:'Inalatória',TOP:'Tópica',RETAL:'Retal'};
const indicationNames = {emergencia:'Emergência e reanimação',prescricao:'Prescrição por diagnóstico',hidratacao:'Hidratação e eletrólitos',ventilacao:'Suporte respiratório',farmacologia:'Consulta farmacológica',neonatal:'Cuidado neonatal',avaliacao:'Avaliação e escores',documentacao:'Documentação clínica',protocolos:'Protocolos e condutas',familia:'Orientações à família',estudo:'Estudo e atualização',revisao:'Revisão farmacológica'};
const BASE = (location.pathname.match(/^\/central-clinica-pediatrica(?=\/|$)/) || [''])[0]; // aberto dentro do painel unificado
const path = location.pathname.slice(BASE.length).replace(/\/+$/, '') || '/';
const icons = {
  pulse:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  rx:'<path d="M6 20V4h6a4 4 0 0 1 0 8H6m5 0 9 8m0-8-8 8"/>',
  drop:'<path d="M12 3S5 10 5 15a7 7 0 0 0 14 0c0-5-7-12-7-12Z"/><path d="M8 15a4 4 0 0 0 4 4"/>',
  fluid:'<rect x="6" y="5" width="12" height="14" rx="3"/><path d="M9 5V3h6v2m-3 14v3M6 12h12m-9-3h3"/>',
  lungs:'<path d="M12 3v8m0-3-3 3m3-3 3 3M9 6C5 7 3 12 3 17c0 4 6 3 6 0V6Zm6 0c4 1 6 6 6 11 0 4-6 3-6 0V6Z"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/><path d="m5 12 3-1 2 4 3-7 2 4h4"/>',
  pill:'<path d="m9 4-5 5a7 7 0 0 0 10 10l5-5A7 7 0 0 0 9 4Z"/><path d="m7 7 10 10"/>',
  book:'<path d="M12 6C9 3 5 3 3 4v15c3-1 6-1 9 2 3-3 6-3 9-2V4c-2-1-6-1-9 2Zm0 0v15"/>',
  shield:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',
  baby:'<circle cx="12" cy="13" r="8"/><path d="M12 5c-3 0-3-4 0-3 2 0 2 3 0 3M8 12h.01M16 12h.01M9 16c2 2 4 2 6 0"/>',
  score:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M8 9h8M8 13h4M8 17h7"/>',
  star:'<path d="m12 3 2.8 5.7 6.3.9-4.6 4.4 1.1 6.3-5.6-3-5.6 3 1.1-6.3L2.9 9.6l6.3-.9L12 3Z"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
};
function icon(name, cls='') {return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.book}</svg>`;}
function date(value, withTime=false) {if(!value) return 'Não confirmada'; return new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',...(withTime?{timeStyle:'short'}:{}),timeZone:'America/Sao_Paulo'}).format(new Date(value));}
function external(url, label, cls='') {const safe=safeExternalUrl(url);return safe ? `<a href="${esc(safe)}" target="_blank" rel="noopener noreferrer" class="${cls}" aria-label="${esc(label)} — abre em nova aba">${esc(label)}</a>` : '';}
function weightLabel(range) { return Number.isFinite(range.min) ? `${range.min} a ${range.max} kg` : `até ${range.max} kg`; }
function syncSearchClear() { const el=$('#clear-search'); if(el) el.hidden=!state.query; }
function modulePath(id) {return `${BASE}/projetos/${encodeURIComponent(id)}/`;}
function project(id) {return state.data.projects.find(p=>p.id===id);}
function heading(title,subtitle='',eyebrow='CENTRAL CLÍNICA PEDIÁTRICA') {return `<header class="page-heading"><div><p class="eyebrow">${esc(eyebrow)}</p><h1>${esc(title)}</h1>${subtitle?`<p class="subtitle">${esc(subtitle)}</p>`:''}</div></header>`;}
function favoriteButton(p) {const on=state.favorites.includes(p.id);return `<button type="button" class="favorite-btn ${on?'is-favorite':''}" data-favorite="${esc(p.id)}" aria-pressed="${on}" aria-label="${on?'Remover':'Adicionar'} ${esc(p.title)} ${on?'dos':'aos'} favoritos" title="${on?'Remover dos':'Adicionar aos'} favoritos">${icon('star')}</button>`;}
function groupFor(p) {return state.data.groups.find(g=>g.id===p.groupId);}
function destination(p) {
  const label=p.title+(p.restricted?' · acesso restrito':'');
  return `<div class="destination">${external(p.url,label,'site-link')}${favoriteButton(p)}</div>`;
}
function card(group,members=group.members) {
  return `<article class="module-card" style="--accent:${group.color}">
    <div class="card-head"><span class="icon-box">${icon(group.icon)}</span>
      <h3><a href="${modulePath(members[0])}">${esc(group.title)}</a></h3>
    </div>
    <p class="card-description">${esc(group.description)}</p>
    <div class="destinations">${members.map(id=>destination(project(id))).join('')}</div>
    <a class="detail-link" href="${modulePath(members[0])}" aria-label="Detalhes e referências de ${esc(group.title)}">Detalhes e referências ${icon('info')}</a>
  </article>`;
}
function favoriteCards(limit=Infinity) {
  return state.data.groups.map(g=>[g,g.members.filter(id=>state.favorites.includes(id))])
    .filter(([,members])=>members.length).slice(0,limit).map(([g,ids])=>card(g,ids)).join('');
}
function directory() {
  const {sections,groups,stats}=state.data;
  return `<section aria-labelledby="modules-title" class="directory">
    <div class="section-heading"><h2 id="modules-title">Projetos por finalidade</h2>
    <span>${stats.projects} SiteGPTs · ${stats.groups} grupos</span></div>
    <nav class="directory-nav" aria-label="Ir para uma área da Central">${sections.map(s=>`<a href="#area-${s.id}">${esc(s.title)}</a>`).join('')}</nav>
    ${sections.map(s=>`<section class="directory-section" aria-labelledby="area-${s.id}">
      <h2 id="area-${s.id}">${esc(s.title)}</h2>
      <div class="modules-grid">${groups.filter(g=>g.section===s.id).map(g=>card(g)).join('')}</div>
    </section>`).join('')}
  </section>`;
}
function groupNav(p) {
  const g=groupFor(p);
  if(g.members.length===1)return '';
  return `<nav aria-label="Projetos de ${esc(g.title)}" class="member-nav"><h2>${esc(g.title)}</h2>
    <div>${g.members.map(id=>{
      const target=project(id);
      return `<a href="${modulePath(id)}"${p.id===id?' aria-current="page"':''}>${esc(target.title)}${target.restricted?' · acesso restrito':''}</a>`;
    }).join('')}</div></nav>`;
}
function disclaimer() {return `<div class="safety-note">${icon('shield')}<p>Este portal localiza recursos. A indicação, a apresentação e a validação de cada cálculo devem ser conferidas no projeto de origem. <a href="${BASE}/seguranca/">Critérios de uso</a></p></div>`;}
function home() {
  const {stats}=state.data;
  main.innerHTML=`<section class="overview-hero"><div><p class="eyebrow">URGÊNCIA · EMERGÊNCIA · TERAPIA INTENSIVA</p><h1>Central Clínica <span>Pediátrica</span></h1><p>Encontre a ferramenta pelo nome ou pela finalidade. A estrela salva seus acessos mais usados neste navegador.</p><div class="hero-actions"><a class="button primary" href="#modules-title">${icon('grid')}Ver os ${stats.projects} SiteGPTs</a><a class="button secondary" href="${BASE}/modulos/">Busca com filtros</a></div></div><div class="hero-art" aria-hidden="true"><div class="hero-orbit"><span class="orbit-icon one">${icon('heart')}</span><span class="orbit-icon two">${icon('drop')}</span><span class="orbit-icon three">${icon('book')}</span><span class="orbit-center">${icon('baby')}</span></div><div class="hero-art-caption">Referências conectadas<br>Cuidado individualizado</div></div></section>
  <div class="stats-row"><div class="stat"><span>${stats.projects}</span><p>SiteGPTs reunidos</p></div><div class="stat"><span>${stats.groups}</span><p>grupos por finalidade</p></div><div class="stat"><span>${stats.entries}</span><p>entradas documentais</p></div><div class="stat"><span>${date(state.data.checkedAt)}</span><p>consulta do catálogo</p></div></div>
  <section aria-labelledby="quick-title"><div class="section-heading"><h2 id="quick-title">Acesso rápido no plantão</h2><span>Abra diretamente a ferramenta</span></div><div class="quick-actions">${['folha-de-parada','emergencia-uti','prescricao-pediatrica-segura'].map(id=>{const p=project(id);return `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="quick-link" style="--accent:${p.color}" aria-label="Abrir ${esc(p.title)} em nova aba">${icon(p.icon)}<span>${esc(p.title)}<small>${esc(p.quickLabel)}</small></span></a>`}).join('')}</div></section>
  ${state.favorites.length?`<section><div class="section-heading"><h2>Seus favoritos</h2><a href="${BASE}/favoritos/">Ver favoritos</a></div><div class="modules-grid">${favoriteCards(3)}</div></section>`:''}
  ${directory()}
  <div class="two-column"><section class="panel"><div class="section-heading"><h2>Referências de confiança</h2>${icon('book')}</div><p>ANVISA, SBP, Ministério da Saúde, SES-MG, OMS, RCH e NICE. Acesse a fonte e confira a recomendação aplicável.</p><div class="pills">${['ANVISA','SBP','Ministério da Saúde','SES-MG','OMS','RCH','NICE'].map(n=>`<span>${n}</span>`).join('')}</div><a class="detail-link" href="${BASE}/fontes/">Consultar fontes oficiais</a></section><section class="panel"><div class="section-heading"><h2>Uma central em evolução</h2>${icon('clock')}</div><p>Consulte versões observadas, avisos documentais e o histórico de atualizações. Cada projeto mantém seu próprio conteúdo.</p><div class="list-row"><span>Versão do portal</span><span>${esc(state.data.portalVersion)}</span></div><div class="list-row"><span>Inventário</span><span>${date(state.data.checkedAt)}</span></div><a class="detail-link" href="${BASE}/atualizacoes/">Acompanhar versões e pendências</a></section></div>${disclaimer()}`;
}
function options(values,current,first) {return `<option value="">${esc(first)}</option>`+Object.entries(values).map(([v,label])=>`<option value="${esc(v)}"${current===v?' selected':''}>${esc(label)}</option>`).join('');}
function activeFilters() {return Boolean(state.query || state.filters.ageGroup || state.rawWeight || state.filters.route || state.filters.indication || state.filters.kind || state.filters.moduleId);}
function catalog() {
 main.innerHTML=heading('Todos os módulos','Pesquise um projeto, tema, medicamento, diagnóstico ou procedimento. Os filtros abaixo são opcionais.','BUSCA GLOBAL')+
 `<section class="filter-panel" aria-label="Filtros de descoberta"><div class="filter-grid"><div class="field"><label for="filter-age">Faixa etária</label><select id="filter-age" data-filter="ageGroup">${options(ageNames,state.filters.ageGroup,'Todas as faixas')}</select></div><div class="field"><label for="filter-weight">Peso (kg)</label><input id="filter-weight" type="text" inputmode="decimal" autocomplete="off" placeholder="Ex.: 8,5" value="${esc(state.rawWeight)}" aria-describedby="weight-help weight-error" aria-invalid="${Boolean(state.weightError)}"><small id="weight-help">Compara faixas declaradas; não calcula doses.</small></div><div class="field"><label for="filter-route">Via</label><select id="filter-route" data-filter="route">${options(routeNames,state.filters.route,'Todas as vias')}</select></div><div class="field"><label for="filter-indication">Indicação / finalidade</label><select id="filter-indication" data-filter="indication">${options(state.data.sections.some(s=>s.id==='gestao')?{...indicationNames,gestao:'Gestão privada'}:indicationNames,state.filters.indication,'Todas as finalidades')}</select></div></div><div class="filter-grid secondary-filters"><div class="field"><label for="filter-kind">Tipo de resultado</label><select id="filter-kind" data-filter="kind">${options(kindNames,state.filters.kind,'Todos os tipos')}</select></div><div class="field"><label for="filter-module">Projeto</label><select id="filter-module" data-filter="moduleId">${options(Object.fromEntries(state.data.projects.map(p=>[p.id,p.title])),state.filters.moduleId,'Todos os projetos')}</select></div><div class="filter-actions"><label class="checkbox-field"><input id="include-unknown" type="checkbox" ${state.filters.includeUnknown?'checked':''}>Incluir dados não informados</label><button type="button" class="button ghost" data-action="reset">Limpar filtros</button></div></div><p id="weight-error" class="field-error" role="alert">${esc(state.weightError)}</p><p class="filter-note">Filtros de descoberta, sem validação terapêutica. Faixas etárias representam o escopo do material. Peso compara somente limites declarados da interface. Dados ausentes ficam sinalizados, nunca presumidos como compatíveis.</p></section>
 <section id="catalog-results" aria-live="polite" aria-atomic="false"></section>`;
 updateResults();
}
function updateResults() {
 const container=$('#catalog-results'); if(!container) return;
 if(state.weightError){container.innerHTML=`<div class="empty-state">${icon('info')}<h2>Revise o peso informado</h2><p>${esc(state.weightError)} Os resultados filtrados serão exibidos após a correção.</p></div>`;return;}
 if(!activeFilters()) {container.innerHTML=`${directory()}<p class="filter-note">Índice com ${state.data.entries.length} temas e menções documentais, além dos módulos. Não representa busca integral em todas as bases. Digite um termo na busca para explorar.</p>${disclaimer()}`;return;}
 const allResults=groupResults(searchCatalog(state.data.index,state.query,{...state.filters,includeUnknown:true}));const results=state.filters.includeUnknown?allResults:allResults.filter(r=>!r.filter.unknown.length);const known=results.filter(r=>!r.filter.unknown.length),unknown=results.filter(r=>r.filter.unknown.length);const omitted=allResults.length-results.length;const contextual=Boolean(state.filters.ageGroup||state.filters.weightKg!==null||state.filters.route||state.filters.indication);const shown=[...known,...unknown].slice(0,state.limit);
 container.innerHTML=`<div class="section-heading"><div><h2>${results.length} ${results.length===1?'resultado':'resultados'}${state.query?` para “${esc(state.query)}”`:''}</h2><p class="subtitle">${contextual?`${known.length} com os campos selecionados informados · ${unknown.length} com dados insuficientes${omitted?` · ${omitted} omitidos por falta de dados`:``}`:`Nomes e termos encontrados no índice documental`}</p></div>${activeFilters()?'<button type="button" class="button ghost" data-action="reset">Limpar busca</button>':''}</div>
 <p class="filter-note">A busca reúne nomes dos projetos, finalidades e termos documentais. O inventário dos sites foi conferido em ${date(state.data.checkedAt)}. A correspondência de um filtro não autoriza uso clínico. ${state.rawWeight?'O peso permanece somente nesta tela e será apagado ao recarregar.':''}</p>
 ${shown.length?`<div class="results-list">${shown.map(resultCard).join('')}</div>${results.length>state.limit?`<div class="load-more"><button type="button" class="button secondary" data-action="more">Mostrar mais resultados (${results.length-state.limit} restantes)</button></div>`:''}`:`<div class="empty-state">${icon('search')}<h3>Nenhum resultado neste recorte</h3><p>Tente um nome mais curto ou amplie os filtros. A ausência no índice não significa contraindicação nem ausência no projeto de origem.</p>${!state.filters.includeUnknown?'<button type="button" class="button secondary" data-action="include-unknown">Incluir registros com dados não informados</button>':''}<button type="button" class="button ghost" data-action="reset">Limpar busca e filtros</button></div>`}${disclaimer()}`;
}
function resultCard({item,filter,members}) {
 const p=project(item.moduleId);
 if(members){
  const g=groupFor(p);
  return `<article class="result-card">
    <div class="result-main">
      <div class="result-meta"><span class="result-kind">Módulo</span><a href="${modulePath(p.id)}">Detalhes e referências</a></div>
      <h3>${esc(g.title)}</h3>
      <div class="destinations">${members.map(id=>destination(project(id))).join('')}</div>
      ${filter.unknown.length?`<p class="result-caution">Dados não informados para estes projetos · ${filter.unknown.map(esc).join(', ')}. Correspondência clínica não avaliada.</p>`:state.filters.weightKg!==null?'<p class="result-caution">Peso dentro da faixa de entrada documentada. Confira a elegibilidade na origem.</p>':''}
    </div>
  </article>`;
 }
 return `<article class="result-card"><div class="result-main"><div class="result-meta"><span class="result-kind">${kindNames[item.kind]}</span><a href="${modulePath(p.id)}">${esc(p.title)}</a></div><h3>${esc(item.title)}</h3><p>${esc(item.description || (item.kind==='medicamento'?'Nome observado na referência de origem. Confira indicação, apresentação e regime na ferramenta.':'Assunto observado no material do projeto. Abra a origem para consultar o conteúdo.'))}</p>${filter.unknown.length?`<p class="result-caution">Dados não informados: ${filter.unknown.map(esc).join(', ')}. Correspondência clínica não avaliada.</p>`:activeFilters()&&state.filters.weightKg!==null?'<p class="result-caution">Peso dentro da faixa de entrada documentada. A elegibilidade de cada regime permanece na origem.</p>':''}</div><div class="result-actions">${external(item.url || p.url,'Consultar na origem','button secondary')}<a class="detail-link" href="${modulePath(p.id)}">Ver projeto</a></div></article>`;}
function projectPage(p) {
 if(p.indications.includes('gestao')){
   main.innerHTML=`<nav class="breadcrumb" aria-label="Navegação estrutural"><a href="${BASE}/">Central</a><span>/</span><a href="${BASE}/modulos/">Projetos</a><span>/</span><span>Gestão privada</span></nav>
   <section class="project-hero" style="--accent:${p.color}"><div class="project-icon">${icon(p.icon)}</div>
   <div><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p><div class="hero-actions">${external(p.url,'Abrir '+p.title,'button primary')}${favoriteButton(p)}</div></div></section>`;
   return;
 }
 const terms=state.data.entries.filter(e=>e.moduleId===p.id); const suggestions=terms.filter(e=>e.kind!=='medicamento').slice(0,12);const pub=p.restricted?"Acesso restrito":versionLabel(p);
 main.innerHTML=`<nav class="breadcrumb" aria-label="Navegação estrutural"><a href="${BASE}/">Central</a><span>/</span><a href="${BASE}/modulos/">Projetos</a><span>/</span><span>${esc(p.title)}</span></nav>${groupNav(p)}<section class="project-hero" style="--accent:${p.color}"><div class="project-icon">${icon(p.icon)}</div><div><p class="eyebrow">${esc(p.category)}</p><h1>${esc(p.title)}</h1><p>${esc(p.description)}</p><div class="hero-actions">${external(p.url,'Abrir '+p.title,'button primary')}${favoriteButton(p)}<button type="button" class="button secondary" data-copy="${modulePath(p.id)}">${icon('copy')}Copiar link desta página</button></div></div></section>
 <div class="project-meta"><div class="meta-item"><span>Acesso</span><p>${p.restricted?'Restrito':'Público'}</p></div><div class="meta-item"><span>${p.embedded?'Versão da Medicina WB':'Versão observada'}</span><p>${esc(pub)}</p></div><div class="meta-item"><span>Consulta do catálogo</span><p>${date(p.checkedAt,true)} BRT</p></div><div class="meta-item"><span>Uso nesta central</span><p>Consulta e navegação</p></div></div>
 <div class="two-column"><section class="panel"><h2>Temas e escopo</h2><div class="card-tags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div><h3>População e contexto</h3><p>${esc(p.ageScope)}</p>${p.weightRange?`<p>Faixa de entrada informada pela interface: ${esc(weightLabel(p.weightRange))}. Esse intervalo não define a indicação de medicamentos.</p>`:''}${terms.length?`<h3>Temas indexados</h3><div class="pills">${(suggestions.length?suggestions.map(e=>e.title):p.tags).map(t=>`<button type="button" data-term="${esc(t)}" data-module="${p.id}">${esc(t)}</button>`).join('')}</div><button type="button" class="button secondary" data-module-search="${p.id}">Explorar ${terms.length} entradas deste projeto</button>`:''}</section><section class="panel"><h2>Antes de utilizar</h2><div class="warning-note">${icon('info')}<p>${esc(p.warning)}</p></div><p>A Central não executa os cálculos deste projeto. Cada resultado deve ser conferido no contexto clínico, na faixa etária, na apresentação e na via correspondentes.</p>${p.units.length?`<h3>Unidades e cálculos</h3><div class="pills">${p.units.map(u=>`<span>${esc(u)}</span>`).join('')}</div><p class="filter-note">Unidades de referência para apresentação de cálculos quando aplicáveis. A presença de uma unidade não comprova validação do cálculo.</p>`:""}<a href="${BASE}/seguranca/" class="detail-link">Critérios para cálculo automático</a></section></div>
 ${p.shortcuts.length?`<section class="panel"><div class="section-heading"><h2>Acessos dentro do projeto</h2><span>Links observados na origem</span></div><div class="pills">${p.shortcuts.map(s=>external(s.url,s.label,'button secondary')).join('')}</div></section>`:''}
 <div class="two-column"><section class="panel"><h2>${p.embedded?"Versões da Medicina WB":"Versões e observações"}</h2>${p.restricted?"<p>Somente usuários autorizados têm acesso a este projeto.</p>":`<div class="list-row"><span>Versão publicada confirmada</span><span>${p.publishedVersion?'v'+p.publishedVersion:'Não confirmada'}</span></div><div class="list-row"><span>Última versão salva observada</span><span>v${p.savedVersion}</span></div><div class="list-row"><span>Publicação dessa versão</span><span>${p.publishedAt?date(p.publishedAt,true)+' BRT':'Não identificada'}</span></div><p class="filter-note">O registro descreve o estado consultado em ${date(state.data.checkedAt)}. O projeto pode receber atualizações depois desta consulta.</p>`}<a href="${BASE}/atualizacoes/" class="detail-link">Ver painel de atualizações</a></section><section class="panel"><h2>Fontes prioritárias para conferência</h2><p>Confira as fontes pertinentes ao assunto, à população e à apresentação.</p><div class="pills">${state.data.sources.filter(s=>p.sourceIds.includes(s.id)).map(s=>external(s.url,s.shortName||s.institution,'button secondary')).join('')}</div><a href="${BASE}/fontes/" class="detail-link">Todas as fontes oficiais</a></section></div>${disclaimer()}`;
}
function favorites() {const p=state.data.projects.filter(p=>state.favorites.includes(p.id));main.innerHTML=heading('Seus atalhos de plantão','Marque a estrela ao lado de um projeto para manter seus acessos frequentes juntos.','FAVORITOS')+(p.length?`<div class="modules-grid">${favoriteCards()}</div>`:`<div class="empty-state">${icon('star')}<h2>Comece pelos recursos que você mais usa</h2><p>Seus favoritos ficam apenas neste navegador. Nenhuma informação de paciente é armazenada.</p><a href="${BASE}/modulos/" class="button primary">Escolher módulos</a></div>`)+`<p class="filter-note">Preferências locais deste navegador. Elas não são sincronizadas entre dispositivos.</p>`;}
function sources() {main.innerHTML=heading('Fontes oficiais, sempre à mão','Referências institucionais para conferir documentos, produtos, recomendações e atualizações.','FONTES E REFERÊNCIAS')+`<div class="source-grid">${state.data.sources.map(s=>`<article class="source-card"><p class="eyebrow">${esc(s.shortName||s.institution)}</p><h2>${esc(s.title)}</h2><p>${esc(s.scope)}</p>${external(s.url,'Acessar fonte oficial','button secondary')}<p class="filter-note">${esc(s.verificationLabel)}</p></article>`).join('')}</div><section class="panel"><h2>Como conferir uma referência</h2><ol><li>Verifique entidade, título, versão e população do documento original.</li><li>Confira se o trecho sustenta a indicação, a apresentação e a via específicas.</li><li>Em doses e infusões, confira unidades, concentração, volume final, limites e cálculo reverso.</li><li>Resolva divergências antes de automatizar uma recomendação.</li></ol><p>Portal independente. As instituições citadas são fontes de referência e não endossam este portal.</p></section>`;}
function updates() {const pending=state.data.pending;main.innerHTML=heading('Versões, pendências e atualizações','Um registro verificável do portal e dos projetos consultados. Horários em Brasília.','ACOMPANHAMENTO')+`<div class="stats-row"><div class="stat"><span>${esc(state.data.portalVersion)}</span><p>versão do portal</p></div><div class="stat"><span>${state.data.stats.confirmedPublishedVersions}/${state.data.stats.projects}</span><p>versões de origem confirmadas</p></div><div class="stat"><span>${pending.length}</span><p>observações a acompanhar</p></div><div class="stat"><span>${date(state.data.checkedAt)}</span><p>última consulta do catálogo</p></div></div><section class="panel"><h2>Versões dos projetos</h2><p class="filter-note">Disponibilidade pública e versão publicada são verificações diferentes. “Não confirmada” não significa indisponibilidade. A tabela registra os projetos na data da consulta. As versões restritas ficam ocultas e as duas bibliotecas da Medicina WB usam a versão desse site.</p><div class="table-wrap" tabindex="0" role="region" aria-label="Tabela de versões, role horizontalmente em telas estreitas"><table class="version-table"><thead><tr><th scope="col">Projeto</th><th scope="col">Publicada confirmada</th><th scope="col">Última salva</th><th scope="col">Publicação observada</th><th scope="col">Acesso</th></tr></thead><tbody>${state.data.projects.filter(p=>!p.embedded).map(p=>`<tr><th scope="row"><a href="${modulePath(p.id)}">${esc(p.title)}</a></th><td>${p.restricted?"—":p.publishedVersion?'v'+p.publishedVersion:'Não confirmada'}</td><td>${p.restricted?"—":"v"+p.savedVersion}</td><td>${p.restricted?"—":p.publishedAt?date(p.publishedAt,true):"Não identificada"}</td><td>${p.restricted?"Restrito":"Público"}</td></tr>`).join('')}</tbody></table></div></section><section class="panel"><div class="section-heading"><h2>Pendências e limites registrados</h2><span>Sem equivalência a validação clínica</span></div><div class="timeline">${pending.map(p=>`<article class="timeline-item"><span class="status-pill warning">${esc(p.status)}</span><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>${p.moduleId?`<a href="${modulePath(p.moduleId)}">Consultar projeto</a>`:''}<p class="filter-note">Próximo passo: ${esc(p.nextStep)}</p></article>`).join('')}</div></section><section class="panel changelog"><h2>Histórico da Central</h2>${state.data.changelog.map(c=>`<article class="timeline-item"><p class="eyebrow">${esc(c.version)} · ${date(c.date)}</p><h3>${esc(c.title)}</h3><ul>${c.changes.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></article>`).join('')}<p>As próximas edições devem registrar as fontes consultadas, os testes realizados e as diferenças publicadas. O histórico acompanha a Central; os sites especializados mantêm suas próprias versões.</p></section>`;}
function safety() {main.innerHTML=heading('Consulta rápida, contexto preservado','Critérios de uso da Central Clínica Pediátrica.','USO E SEGURANÇA')+`<div class="info-grid"><section class="info-card"><span class="icon-box">${icon('search')}</span><h2>Busca com cobertura declarada</h2><p>O índice reúne nomes, títulos, descrições e termos observados. Uma menção a um medicamento não significa recomendação, indicação ou dose validada.</p><p>Para consultar o texto completo, abra o projeto de origem.</p></section><section class="info-card"><span class="icon-box">${icon('shield')}</span><h2>Cálculo exige validação específica</h2><p>Nenhuma dose é calculada por esta Central. Para liberar um cálculo automático na ferramenta especializada, é necessário conferir evidência clínica e documental, apresentação e unidades, matemática direta e reversa.</p><p>Sem evidência suficiente, o conteúdo permanece consultivo e o cálculo deve estar identificado como não validado.</p></section><section class="info-card"><span class="icon-box">${icon('baby')}</span><h2>Filtros não são critérios de prescrição</h2><p>Idade, peso, via e finalidade ajudam a encontrar materiais. Os limites devem corresponder ao item consultado. Campos ausentes aparecem como não informados.</p><p>Os grupos etários são categorias de navegação. Não definem sozinhos uma conduta ou uma contraindicação.</p></section><section class="info-card"><span class="icon-box">${icon('book')}</span><h2>Fontes e regras de origem</h2><p>Priorize ANVISA, SBP, Ministério da Saúde, SES-MG, OMS, RCH e NICE conforme o tema. Confira documentos integrais, datas, apresentação e população antes do uso.</p><p>Os projetos existentes preservam suas regras clínicas, restrições de acesso e histórico.</p></section></div><section class="panel"><h2>Dados e preferências</h2><p>O peso e a faixa etária são usados apenas na memória desta página e zeram ao recarregar. Eles não são enviados aos projetos externos, incluídos em links ou salvos no navegador.</p><p>O navegador guarda os identificadores dos favoritos e as preferências de tema e contraste. A Central não solicita identificação de pacientes.</p><h3>Unidades de apresentação</h3><div class="pills"><span>mL/h</span><span>mcg/kg/min</span><span>mcg/kg/h</span><span>mg/kg/h</span><span>U/kg/h</span></div><p>Nas ferramentas de origem, concentração, apresentação, volume final e velocidade devem acompanhar o cálculo quando aplicáveis.</p></section><section class="panel"><h2>Atualização do catálogo</h2><p>Consulta registrada em ${date(state.data.checkedAt,true)} BRT. As versões foram conferidas nos registros de publicação. Cada site mantém suas próprias permissões de acesso. Essa verificação técnica não substitui revisão clínica integral.</p><p>O portal não afirma monitoramento automático em tempo real. A cada nova publicação, o catálogo e o histórico devem ser revisados.</p><a href="${BASE}/atualizacoes/">Ver versões e pendências</a></section>`;}
function setActiveNav(target) {document.querySelectorAll('#sidebar a').forEach(a=>{const on=a.getAttribute('href')===BASE+target;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
function render() {
 syncSearchClear();
 if(state.query || state.browsing || path==='/modulos'){catalog();setActiveNav('/modulos/');return;}
 if(path==='/favoritos'){favorites();setActiveNav('/favoritos/');return;}
 if(path==='/atualizacoes'){updates();setActiveNav('/atualizacoes/');return;}
 if(path==='/fontes'){sources();setActiveNav('/fontes/');return;}
 if(path==='/seguranca'){safety();setActiveNav('/seguranca/');return;}
 if(path.startsWith('/projetos/')){const p=project(decodeURIComponent(path.split('/')[2]||''));if(p){projectPage(p);setActiveNav('/modulos/');return;}}
 if(path==='/' || path==='/index.html'){home();setActiveNav('/');return;}
 main.innerHTML=heading('Página não encontrada','Escolha um dos módulos da Central para continuar.')+'<a href="'+BASE+'/modulos/" class="button primary">Ver módulos</a>';
}
let toastTimer;
function toast(message) {const el=$('#toast');if(!el)return;el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.classList.remove('visible');el.textContent='';},4500);}
function reset() {state.query='';searchInput.value='';state.filters={ageGroup:'',weightKg:null,route:'',indication:'',kind:'',moduleId:'',includeUnknown:true};state.rawWeight='';state.weightError='';state.limit=30;state.browsing=true;render();}
function searchWithin(term='',moduleId='') {reset();state.query=term;searchInput.value=term;state.filters.moduleId=moduleId;render();main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'auto'});}
const mobileMenu = window.matchMedia('(max-width: 850px)');
function syncMenuAccessibility() { const closed=mobileMenu.matches && !document.body.classList.contains('menu-open'); const sidebar=$('#sidebar'); sidebar.inert=closed; if(closed) sidebar.setAttribute('aria-hidden','true'); else sidebar.removeAttribute('aria-hidden'); }
function toggleMenu(open) {document.body.classList.toggle('menu-open',open);$('#menu-toggle')?.setAttribute('aria-expanded',String(open));syncMenuAccessibility();if(open)$('#menu-close')?.focus();else $('#menu-toggle')?.focus();}
mobileMenu.addEventListener('change',()=>{if(!mobileMenu.matches)document.body.classList.remove('menu-open');$('#menu-toggle')?.setAttribute('aria-expanded',String(document.body.classList.contains('menu-open')));syncMenuAccessibility();});
syncMenuAccessibility();
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-favorite],[data-action],[data-copy],[data-term],[data-module-search]');if(!b)return;
 if(b.dataset.favorite){const id=b.dataset.favorite;if(!project(id))return;const added=!state.favorites.includes(id);state.favorites=added?[...state.favorites,id]:state.favorites.filter(v=>v!==id);let persisted=true;try{localStorage.setItem('ccp:favorites:v1',JSON.stringify(state.favorites));}catch{persisted=false;}render();const replacement=Array.from(document.querySelectorAll('[data-favorite]')).find(el=>el.dataset.favorite===id);replacement?.focus({preventScroll:true});toast(persisted?(added?'Projeto adicionado aos favoritos.':'Projeto removido dos favoritos.'):'Preferência mantida apenas nesta sessão: armazenamento local indisponível.');return;}
 if(b.dataset.copy){const url=new URL(b.dataset.copy,location.origin).href;try{await navigator.clipboard.writeText(url);toast('Link da página copiado.');}catch{toast('Não foi possível copiar automaticamente. Copie o endereço da barra do navegador.');}return;}
 if(b.hasAttribute('data-term')){searchWithin(b.dataset.term,b.dataset.module);return;}
 if(b.dataset.moduleSearch){searchWithin('',b.dataset.moduleSearch);return;}
 if(b.dataset.action==='reset')reset();
 if(b.dataset.action==='include-unknown'){state.filters.includeUnknown=true;render();}
 if(b.dataset.action==='more'){state.limit+=30;updateResults();}
});
document.addEventListener('change',e=>{if(e.target.dataset.filter){state.filters[e.target.dataset.filter]=e.target.value;state.limit=30;updateResults();}if(e.target.id==='include-unknown'){state.filters.includeUnknown=e.target.checked;state.limit=30;updateResults();}});
document.addEventListener('input',e=>{if(e.target.id==='filter-weight'){state.rawWeight=e.target.value;const p=parseWeight(e.target.value);state.filters.weightKg=p.value;state.weightError=p.error;state.limit=30;e.target.setAttribute('aria-invalid',String(!p.valid));$('#weight-error').textContent=p.error;updateResults();}});
searchInput?.addEventListener('input',()=>{state.query=searchInput.value.slice(0,160);state.limit=30;state.browsing=true;syncSearchClear();if($('#catalog-results'))updateResults();else render();
 if(window.scrollY>0)window.scrollTo({top:0,behavior:'instant'});});
$('#clear-search')?.addEventListener('click',()=>{state.query='';searchInput.value='';syncSearchClear();if($('#catalog-results'))updateResults();else render();searchInput.focus();});
$('#menu-toggle')?.addEventListener('click',()=>toggleMenu(!document.body.classList.contains('menu-open')));
$('#nav-overlay')?.addEventListener('click',()=>toggleMenu(false));
$('#menu-close')?.addEventListener('click',()=>toggleMenu(false));
$('#contrast-toggle')?.addEventListener('click',()=>{const high=document.documentElement.dataset.contrast!=='high';document.documentElement.dataset.contrast=high?'high':'standard';$('#contrast-toggle').setAttribute('aria-pressed',String(high));try{localStorage.setItem('ccp:contrast',high?'high':'standard');}catch{}toast(high?'Alto contraste ativado.':'Contraste padrão ativado.');});
document.addEventListener('keydown',e=>{
 if(!state.data)return;
 if((e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){e.preventDefault();searchInput.focus();searchInput.select();}
 if(e.key==='Escape'&&document.body.classList.contains('menu-open'))toggleMenu(false);
 if(e.key==='Tab'&&document.body.classList.contains('menu-open')){const nodes=[...document.querySelectorAll('#sidebar a,#sidebar button')].filter(n=>n.offsetParent!==null);const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}
});

async function boot(){try{const response=await fetch(BASE+'/data/portal.json',{cache:'no-cache'});if(!response.ok)throw new Error('catalog');state.data=await response.json();state.data.index=buildIndex(state.data);try{state.favorites=sanitizeFavorites(JSON.parse(localStorage.getItem('ccp:favorites:v1')||'[]'),state.data.projects);const contrast=localStorage.getItem('ccp:contrast');if(contrast==='high')document.documentElement.dataset.contrast='high';}catch{}$('#contrast-toggle')?.setAttribute('aria-pressed',String(document.documentElement.dataset.contrast==='high'));render();document.documentElement.dataset.ready='true';
 if(/^#(?:modules-title|area-[a-z]+)$/.test(location.hash))document.querySelector(location.hash)?.scrollIntoView();}catch{main.innerHTML=heading('Não foi possível carregar o catálogo','Recarregue a página para tentar novamente.')+'<button type="button" id="reload-page" class="button primary">Recarregar</button>';$('#reload-page').onclick=()=>location.reload();}}
boot();
