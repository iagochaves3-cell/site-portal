/* VM ped e neo — biblioteca estática, sem coleta de dados de pacientes. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const number = n => Number(n).toLocaleString('pt-BR');
  const icon = n => {
    const paths = ['<path d="M9 3v7l-5 3v6c0 2 5 2 6-2l2-5 2 5c1 4 6 4 6 2v-6l-5-3V3M9 6h6"/>','<path d="M12 3v4m-3-2h6M5 11c0-5 14-5 14 0v5c0 7-14 7-14 0v-5Zm0 3h14M9 18h6"/>','<path d="M4 3h8v6H4zm4 6v5c0 4 9 4 9 0v-4m-3 0h6m-3-5v5M8 21v-3"/>','<path d="M3 13h5l3-7 4 12 3-8 3 3"/>','<path d="M3 18h18M5 15V8m5 7V4m5 11v-5m5 5V6"/>','<path d="M4 5h16v14H4zM8 9h8M8 13h5"/>'];
    return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[n % paths.length]}</svg>`;
  };
  const S = {docs: [], modules: [], notes: [], refs: [], query: '', docFilter: '', resultPage: 1, results: [], route: 'inicio', previousRoute: '#inicio', reader: null, readToken: 0, searchToken: 0, bookmarks: [], ready: false};
  const BOOKMARK_KEY = 'vm-ped-neo:bookmarks:v1';
  try { const saved = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]'); if (Array.isArray(saved)) S.bookmarks = saved.filter(x => x && typeof x.slug === 'string' && Number.isInteger(x.page)); } catch (_) {}
  const main = $('#main');
  const dialog = $('#reader-dialog');
  let searchTimer, toastTimer;

  async function getJSON(path) {
    const response = await fetch(path === 'data/clinical.json' ? path + '?v=20261125-noradrenalina-dexmed' : path);
    if (!response.ok) throw new Error(`Não foi possível carregar ${path}.`);
    return response.json();
  }
  function showToast(text) {
    const el = $('#toast'); el.textContent = text; el.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 3300);
  }
  function closeMenu() { $('#sidebar').classList.remove('open'); $('#menu-toggle').setAttribute('aria-expanded','false'); $('#sidebar-scrim').hidden = true; }
  function navigate(hash) { if (location.hash === hash) renderRoute(); else location.hash = hash; }
  function loading(message = 'Carregando conteúdo…') { return `<div class="initial-loading"><span class="loading-ring" aria-hidden="true"></span><p>${esc(message)}</p></div>`; }
  function docBySlug(slug) { return S.docs.find(d => d.slug === slug); }
  function pageURL(slug, page) { return `#leitura/${encodeURIComponent(slug)}/${page}`; }
  const GUIA='guia-clinico-ventilacao-mecanica-pediatrica-neonatal-edicao-profissional-2';
  const GUIA_REVISAO='Este guia está em revisão. O PDF antigo tem erros e saiu do painel; volta quando a versão corrigida for aprovada.';
  const DRIVE={'guia-tecnico-ventilacao-pediatrica-neonatal-sem-data-1':'1KOIIVRihvKGbgoPOVoL2HLNpT11ArImA'};
  const GVOLS=[['I','Fundamentos',3],['II','Farmacologia',955],['III','Curvas e alças',1263],['IV','Referências',1585],['V','Casos clínicos',1617],['VI','Troubleshooting',1636],['VII','Cardiopatias',1753],['VIII','Neurointensivismo',1757],['IX','Algoritmos',1761]];
  function driveURL(slug){return DRIVE[slug]?`https://drive.google.com/file/d/${DRIVE[slug]}/view`:'';}
  function volFor(page){let v=null;for(let i=0;i<GVOLS.length;i++){if(page>=GVOLS[i][2])v=i;}return v==null?null:{n:GVOLS[v][0],t:GVOLS[v][1],ini:GVOLS[v][2],fim:(GVOLS[v+1]?GVOLS[v+1][2]-1:1770)};}
  function safeURL(value) {
    try { const url = new URL(String(value || ''), location.href); if (['http:','https:'].includes(url.protocol)) return url.href; } catch (_) {}
    return '#';
  }
  function notesFor(slug, page) {
    return S.notes.filter(n => {
      const sourceSlug = n.slug || n.documentSlug || n.docSlug || n.document;
      if (sourceSlug !== slug) return false;
      if (page == null) return true;
      const pages = Array.isArray(n.pages) ? n.pages : n.page != null ? [n.page] : null;
      if (pages) return pages.some(p => Number(p) === Number(page));
      if (n.pageStart || n.pageEnd) return page >= (n.pageStart || 1) && page <= (n.pageEnd || Infinity);
      return true;
    });
  }
  function noteBody(n) { return n.text || n.note || n.message || n.correction || n.description || ''; }
  function noteMarkup(notes, compact = false) {
    if (!notes.length) return '';
    if (compact) return `<div class="document-notice"><span>Notas de leitura</span><p>${esc(notes.map(n => n.title || noteBody(n)).filter(Boolean).join(' · '))}</p></div>`;
    return `<div class="source-notes" aria-label="Notas de leitura desta página">${notes.map(n => `<section class="source-note"><h3>${esc(n.title || 'Nota de leitura')}</h3><p>${esc(noteBody(n))}</p>${n.reference ? `<small>${esc(n.reference)}</small>` : ''}${Array.isArray(n.sources) ? n.sources.map(s => typeof s === 'string' ? `<small>${esc(s)}</small>` : s.url ? `<a href="${esc(safeURL(s.url))}" target="_blank" rel="noopener">${esc(s.label || s.title || 'Fonte da nota')} ↗</a>` : '').join('') : ''}</section>`).join('')}</div>`;
  }
  function moduleCard(m, i) {
    return `<a class="module-card" href="#guia/${encodeURIComponent(m.id)}"><div class="module-card-top"><span class="module-icon">${icon(i)}</span><span class="card-index">${String(i + 1).padStart(2,'0')}</span></div><h3>${esc(m.title)}</h3><p>${esc(m.overview || m.description || '')}</p><div class="card-meta"><span>${esc(m.population || 'Pediatria e neonatologia')}</span><span class="card-arrow" aria-hidden="true">↗</span></div></a>`;
  }
  function pageHeader(kicker,title,description) { return `<header class="page-header"><p class="eyebrow">${esc(kicker)}</p><h1>${esc(title)}</h1><p>${esc(description)}</p></header>`; }
  function renderHome() {
    const totalPages = S.docs.reduce((sum,d) => sum + Number(d.pageCount || 0),0);
    const mainGuide = S.docs.find(d => Number(d.pageCount) > 1000);
    const vols = [['I','Fundamentos',3],['II','Farmacologia',955],['III','Curvas e alças',1263],['IV','Referências',1585],['V','Casos clínicos',1617],['VI','Troubleshooting',1636],['VII','Cardiopatias',1753],['VIII','Neurointensivismo',1757],['IX','Algoritmos',1761]];
    main.innerHTML = `<section class="hero"><div><div class="section-kicker">PEDIATRIA · NEONATOLOGIA · TERAPIA INTENSIVA</div><h1>Ventilação pediátrica e neonatal, <em>em um só lugar.</em></h1><p class="hero-description">Uma biblioteca para apoiar a prática clínica. Explore os fundamentos, consulte os guias e faça cálculos com fórmulas explícitas — do suporte inicial à liberação ventilatória.</p><form class="hero-search" id="home-search" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><label for="home-query" class="sr-only">Buscar em todos os documentos</label><input id="home-query" type="search" name="q" placeholder="Busque um tema, parâmetro ou medicamento…" autocomplete="off" required><button class="button" type="submit">Buscar <span aria-hidden="true">→</span></button></form><p class="hero-hints">Experimente: PEEP, bronquiolite, desmame ou midazolam</p></div><div class="hero-visual" aria-hidden="true"><span class="visual-label">CADA RESPIRAÇÃO IMPORTA</span><svg class="lung-art" viewBox="0 0 300 250"><defs><linearGradient id="lungwash" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c7ddd0"/><stop offset="1" stop-color="#e9efe1"/></linearGradient></defs><path d="M135 65C116 34 92 67 66 106c-23 35-31 83-12 102 12 13 49 1 70-12 13-8 12-30 10-53-1-22 2-58 1-78Z" fill="url(#lungwash)" stroke="currentColor" stroke-width="1.4"/><path d="M165 65c19-31 43 2 69 41 23 35 31 83 12 102-12 13-49 1-70-12-13-8-12-30-10-53 1-22-2-58-1-78Z" fill="url(#lungwash)" stroke="currentColor" stroke-width="1.4"/><path d="M144 23v70l-28 30m40-100v70l28 30M144 36h12m-12 10h12m-12 10h12m-12 10h12m-12 10h12m-27 41-14 22-6 33m20-55-25 6-10 15m25 1 13 12m-18 7-17 12m25-12 6 22m-14-47-18 5m77-16 14 22 6 33m-20-55 25 6 10 15m-25 1-13 12m18 7 17 12m-25-12-6 22m14-47 18 5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 224h65l7-8 9 13 7-6h56l6-12 8 23 7-14 6 4h85" fill="none" stroke="#92b7a2" stroke-width="1"/></svg><div class="visual-caption">Ciência aplicada ao cuidado.<span>FONTES ACESSÍVEIS EM CADA CONSULTA</span></div></div></section><section class="metrics" aria-label="Conteúdo da biblioteca"><div class="metric"><strong>${number(totalPages)}</strong><span>páginas no acervo privado<br>para consulta</span></div><div class="metric"><strong>${S.docs.length}</strong><span>documentos<br>preservados na íntegra</span></div><div class="metric"><strong>9</strong><span>volumes do<br>guia clínico integrado</span></div></section><section><div class="section-heading"><h2>Seu próximo ponto de consulta.</h2><a class="text-button" href="#guia">Explorar o guia <span aria-hidden="true">↗</span></a></div><div class="module-grid">${S.modules.slice(0,4).map(moduleCard).join('')}</div></section><section class="resource-strip"><div><p class="text-overline">FÓRMULA · UNIDADE · RESULTADO</p><h3>Cálculos claros, conferência mais simples.</h3><p>Volumes, mecânica, oxigenação e infusões com entradas explícitas e cálculo reverso.</p></div><a href="#calculadoras" class="button button-outline">Abrir calculadoras <span aria-hidden="true">→</span></a></section>${mainGuide ? `<section class="home-volumes"><h2>Nove volumes. Uma consulta integrada.</h2><p>Acesso direto aos capítulos do guia de ventilação mecânica.</p><div class="volume-list">${vols.map(([n,t,p]) => `<a class="volume-link" href="${pageURL(mainGuide.slug,p)}"><b>${n}</b><span>${t}</span></a>`).join('')}</div></section>`:''}`;
    $('#home-search').addEventListener('submit', e => { e.preventDefault(); const q=$('#home-query').value.trim(); if(q) navigate(`#biblioteca?q=${encodeURIComponent(q)}`); });
  }
  function renderGuide(id) {
    const module = id ? S.modules.find(m => m.id === id) : null;
    if (id && !module) { main.innerHTML = `${pageHeader('GUIA CLÍNICO','Tema não encontrado.','Consulte os temas disponíveis na biblioteca.')}<a class="button" href="#guia">Voltar ao guia</a>`; return; }
    if (!module) {
      main.innerHTML = `${pageHeader('CONSULTA POR TEMA','O raciocínio começa no paciente.','Percorra os temas de ventilação, via aérea e suporte farmacológico. Cada roteiro reúne pontos de consulta e abre a referência à página de origem.')}<div class="guide-tools"><span class="pill active">Todos os temas</span><span class="population-tag">PREMATUROS · RECÉM-NASCIDOS · CRIANÇAS · ADOLESCENTES</span></div><div class="module-grid">${S.modules.map(moduleCard).join('')}</div>`;
      return;
    }
    const sources = (module.sources || []).filter(s => docBySlug(s.slug));
    const checklist = module.checklist || [];
    const refs = (module.externalSources || []).map(id => S.refs.find(ref => ref.id === id))
      .filter(ref => ref && /^https:\/\//i.test(ref.url || '') && safeURL(ref.url) !== '#');
    const publicRefs = refs.map(ref => `<a class="source-link" href="${esc(safeURL(ref.url))}" target="_blank" rel="noopener noreferrer"><span>${esc(ref.title)}</span><small>Fonte científica ou regulatória</small></a>`).join('');
    main.innerHTML = `<div class="guide-detail-top"><a href="#guia" class="text-button">← Todos os temas</a><span class="pill">${esc(module.population || 'Pediatria e neonatologia')}</span></div>${pageHeader('GUIA CLÍNICO',module.title,module.overview || '')}<div class="detail-grid"><section class="detail-main"><h2>Pontos para a consulta clínica</h2><ul class="clinical-checklist">${checklist.map(item => `<li>${esc(typeof item === 'string' ? item : item.text || item.title || '')}</li>`).join('')}</ul></section><aside class="detail-sources"><h2>Continue nas fontes</h2>${sources.map(s => { const d=docBySlug(s.slug); return `<a class="source-link" href="${pageURL(s.slug,Number(s.page)||1)}"><span>${esc(s.label || d.title)} ↗</span><small>${esc(d.title)} · página ${Number(s.page)||1}</small></a>`; }).join('')}${publicRefs}</aside></div><p class="detail-note">A leitura completa permanece disponível nos documentos originais, incluindo tabelas, figuras, referências e contexto de aplicação.</p>`;
  }
  function renderCalculators() {
    main.innerHTML = `${pageHeader('FERRAMENTAS DE CÁLCULO','Da fórmula ao valor prático.','Informe os valores e a unidade de cada variável. Os resultados mostram a expressão utilizada e a conferência matemática correspondente.')}<div id="calculator-root"></div><details class="vent-extension"><summary class="button button-outline">Cálculos ventilatórios adicionais (17)</summary><div class="vent-extension__host"></div></details>`;
    if (window.VMCalculators && typeof window.VMCalculators.mount === 'function') window.VMCalculators.mount($('#calculator-root'));
    else $('#calculator-root').innerHTML = `<div class="error-state"><h3>Calculadoras não carregadas.</h3><p>Atualize a página para tentar novamente.</p><button class="button" data-action="reload">Atualizar</button></div>`;

    const panel = $('.vent-extension');
    const host = $('.vent-extension__host', panel);
    panel.addEventListener('toggle', async () => {
      if (!panel.open || !panel.isConnected || host.dataset.state === 'ready' || host.dataset.state === 'loading') return;
      host.dataset.state = 'loading';
      host.setAttribute('aria-busy', 'true');
      host.textContent = 'Carregando cálculos ventilatórios…';
      try {
        const ui = await import('./vm-20261124-ui.js?v=20261124-v3');
        if (!panel.isConnected) return;
        ui.mountVentCalculators(host);
        host.dataset.state = 'ready';
      } catch (_) {
        if (!panel.isConnected) return;
        host.dataset.state = 'error';
        host.textContent = 'Não foi possível carregar estes cálculos. Atualize a página para tentar novamente.';
      } finally {
        host.removeAttribute('aria-busy');
      }
    });
  }
  function bookCard(doc,index) {
    const notes=notesFor(doc.slug);
    return `<article class="book-card"><span class="book-spine ${doc.kind === 'project'?'project':''}" aria-hidden="true">${String(index+1).padStart(2,'0')}</span><div class="book-details"><span class="book-type">${doc.kind === 'project'?'DOCUMENTO DO PROJETO':'REFERÊNCIA CLÍNICA'}</span><h3>${esc(doc.title)}</h3><p>${esc(doc.summary || '')}</p><div class="book-meta">${number(doc.pageCount)} páginas · acervo privado</div>${noteMarkup(notes,true)}<div class="book-actions"><a class="button button-small button-outline" href="${pageURL(doc.slug,1)}">Ver referência →</a></div></div></article>`;
  }
  function renderLibrary(params) {
    S.query=params.get('q')||''; S.docFilter=params.get('doc')||''; S.resultPage=Math.max(1,Number(params.get('pagina'))||1);
    const saved=params.get('view')==='salvos';
    main.innerHTML=`${pageHeader('ACERVO E REFERÊNCIAS','A fonte, sempre ao alcance.','Pesquise os guias e as referências públicas. Originais, transcrições e índices integrais ficam no acervo privado autorizado.')}<section class="library-search-panel"><form id="library-search" class="library-search-form" role="search"><div class="form-field search-field"><label for="library-query">BUSCAR NO TEXTO COMPLETO</label><input id="library-query" class="input" type="search" value="${esc(S.query)}" placeholder="Tema, parâmetro, medicamento ou expressão…" autocomplete="off"></div><div class="form-field"><label for="library-document">DOCUMENTO</label><select id="library-document" class="input"><option value="">Todos os documentos</option>${S.docs.map(d=>`<option value="${esc(d.slug)}" ${S.docFilter===d.slug?'selected':''}>${esc(d.title)}</option>`).join('')}</select></div><button class="button" type="submit">Pesquisar →</button></form><p class="search-subline">Busca sem distinção de acentos ou maiúsculas. Todos os termos informados devem aparecer na mesma página.</p></section><div class="library-tabs" role="tablist" aria-label="Visualização da biblioteca"><button class="library-tab ${!saved?'active':''}" role="tab" aria-selected="${!saved}" data-action="library-all">${S.query?'Resultados da busca':'Todos os documentos'}</button><button class="library-tab ${saved?'active':''}" role="tab" aria-selected="${saved}" data-action="library-saved">Páginas salvas <span id="bookmark-count">(${S.bookmarks.length})</span></button></div><div id="library-content"></div>`;
    const submit=()=>{ S.query=$('#library-query').value.trim(); S.docFilter=$('#library-document').value; S.resultPage=1; updateSearchHash(); runSearch(); };
    $('#library-search').addEventListener('submit',e=>{e.preventDefault();clearTimeout(searchTimer);submit();});
    $('#library-query').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(submit,320);});
    $('#library-document').addEventListener('change',submit);
    if(saved) renderBookmarks(); else runSearch();
  }
  function updateSearchHash() {
    const params=new URLSearchParams(); if(S.query)params.set('q',S.query);if(S.docFilter)params.set('doc',S.docFilter);if(S.resultPage>1)params.set('pagina',S.resultPage);
    const hash=`#biblioteca${params.size?'?'+params.toString():''}`;
    history.replaceState(null,'',hash);S.previousRoute=hash;
    const tabs=Array.from(document.querySelectorAll('.library-tab')); tabs.forEach((t,i)=>{t.classList.toggle('active',i===0);t.setAttribute('aria-selected',String(i===0));});
    if(tabs[0])tabs[0].textContent=S.query?'Resultados da busca':'Todos os documentos';
  }
  const equivalences = [
    ['cnaf','hfnc','canula nasal de alto fluxo'],
    ['voaf','hfov','ventilacao de alta frequencia'],
    ['vni','niv','ventilacao nao invasiva'],
    ['pards','sdra pediatrica','sindrome do desconforto respiratorio agudo pediatrico'],
    ['adrenalina','epinefrina'],['noradrenalina','norepinefrina'],
    ['cetamina','ketamina'],['fentanil','fentanyl'],
    ['pressao de distensao','driving pressure']
  ];
  function runSearch() {
    const container=$('#library-content');if(!container)return;
    const q=norm(S.query);
    const docs=S.docs.filter(d=>!S.docFilter||d.slug===S.docFilter);
    if(!q){container.innerHTML=`<div class="results-summary"><span>${docs.length} ${docs.length===1?'referência':'referências'}</span><span>Originais preservados no acervo privado</span></div><div class="book-grid">${docs.map(bookCard).join('')}</div>`;return;}
    const terms=q.split(' ').filter(Boolean);
    const hit=row=>{
      let s=norm(row);
      for(const group of equivalences)if(group.some(x=>s.includes(x)))s+=' '+group.join(' ');
      return terms.every(t=>s.includes(t));
    };
    S.results=[
      ...docs.filter(d=>hit([d.title,d.summary,...d.tags].join(' '))).map(d=>({title:d.title,summary:d.summary,url:pageURL(d.slug,1),kind:'Referência'})),
      ...S.modules.filter(m=>(!S.docFilter||(m.sources||[]).some(s=>s.slug===S.docFilter))&&hit(JSON.stringify(m)))
        .map(m=>({title:m.title,summary:m.overview||'',url:'#guia/'+encodeURIComponent(m.id),kind:'Guia clínico'})),
      ...((S.docFilter&&DRIVE[S.docFilter])?[{title:`Buscar “${S.query}” no PDF deste documento`,summary:'Abre o PDF no seu Google Drive, só com o seu login. Use a busca do leitor do Drive para achar o termo em todas as páginas.',url:driveURL(S.docFilter),kind:'PDF no Drive',ext:true}]:[])
    ];
    renderResults();
  }
  function renderResults() {
    const container=$('#library-content');if(!container)return;
    const n=S.results.length,per=20,pageMax=Math.max(1,Math.ceil(n/per));S.resultPage=Math.min(S.resultPage,pageMax);
    if(!n){container.innerHTML=`<div class="empty-state"><h3>Nenhuma referência ou guia encontrado.</h3><p>Tente uma expressão mais curta ou remova o filtro.</p><button class="button button-outline" data-action="clear-search">Limpar filtros</button></div>`;return;}
    const start=(S.resultPage-1)*per;
    container.innerHTML=`<div class="results-summary" role="status"><span><strong>${number(n)} resultado${n===1?'':'s'}</strong> para “${esc(S.query)}”</span><span>${start+1}–${Math.min(start+per,n)} de ${number(n)}</span></div>${S.results.slice(start,start+per).map(r=>`<a class="search-result" href="${esc(r.url)}"${r.ext?' target="_blank" rel="noopener"':''}><div><small>${esc(r.kind)}</small><h3>${esc(r.title)}</h3><p>${esc(r.summary)}</p></div></a>`).join('')}${pageMax>1?`<div class="pagination"><button class="button" data-action="results-prev" ${S.resultPage===1?'disabled':''}>Anterior</button><button class="button" data-action="results-next" ${S.resultPage===pageMax?'disabled':''}>Próxima</button></div>`:''}`;
  }
  function renderBookmarks(){
    const container=$('#library-content');if(!container)return;
    const entries=S.bookmarks.filter(b=>docBySlug(b.slug));
    container.innerHTML=entries.length?`<div class="results-summary"><span>${entries.length} página${entries.length!==1?'s':''} salva${entries.length!==1?'s':''} neste navegador</span></div>${entries.map(b=>{const d=docBySlug(b.slug);return `<div class="bookmark-row"><a href="${pageURL(b.slug,b.page)}">${esc(d.title)}<small>Página ${b.page}${b.title?' · '+esc(b.title):''}</small></a><button data-action="remove-bookmark" data-slug="${esc(b.slug)}" data-page="${b.page}" aria-label="Remover página ${b.page} dos salvos">Remover</button></div>`;}).join('')}`:`<div class="empty-state"><h3>Sua seleção de consulta rápida.</h3><p>Ao ler um documento, escolha “Salvar página”. Seus atalhos ficam guardados apenas neste navegador, sem cadastro.</p><button class="button button-outline" data-action="library-all">Explorar documentos</button></div>`;
  }
  function saveBookmarks(){try{localStorage.setItem(BOOKMARK_KEY,JSON.stringify(S.bookmarks));}catch(_){showToast('O navegador não permitiu guardar os atalhos. Eles permanecem disponíveis nesta sessão.');}const count=$('#bookmark-count');if(count)count.textContent=`(${S.bookmarks.length})`;}
  function updateBookmarkButton(){if(!S.reader)return;const yes=S.bookmarks.some(b=>b.slug===S.reader.slug&&b.page===S.reader.page);$('#reader-bookmark').textContent=yes?'Página salva ✓':'Salvar página';$('#reader-bookmark').setAttribute('aria-pressed',String(yes));}
  function renderTOC(){
    $('#toc-count').textContent='';
    if(S.reader&&S.reader.slug===GUIA){$('#toc-count').textContent='9 volumes';$('#toc-items').innerHTML=GVOLS.map((v,i)=>{const fim=GVOLS[i+1]?GVOLS[i+1][2]-1:1770;const on=S.reader.page>=v[2]&&S.reader.page<=fim;return `<a class="toc-item${on?' active':''}" href="${pageURL(GUIA,v[2])}" style="display:block;padding:6px 4px;${on?'font-weight:700':''}"><b>Volume ${v[0]}</b> · ${esc(v[1])}<br><small>páginas ${v[2]} a ${fim}</small></a>`;}).join('')+`<p class="toc-help">${GUIA_REVISAO}</p>`;return;}
    $('#toc-items').innerHTML='<p class="toc-help">O índice integral fica no acervo privado autorizado.</p>';
  }
  function openReader(slug,page){
    const doc=docBySlug(slug);
    if(!doc){if(dialog.open)dialog.close();S.reader=null;main.innerHTML=`${pageHeader('BIBLIOTECA','Documento não encontrado.','O endereço não corresponde a uma referência desta biblioteca.')}<a href="#biblioteca" class="button">Abrir biblioteca</a>`;return;}
    page=Math.max(1,Math.min(Number(doc.pageCount)||1,Math.floor(Number(page)||1)));
    S.reader={slug,page};
    $('#reader-title').textContent=doc.title;
    $('#reader-page').max=doc.pageCount;$('#reader-page').value=page;$('#reader-total').textContent=`/ ${number(doc.pageCount)}`;
    $('#reader-prev').disabled=page===1;$('#reader-next').disabled=page===Number(doc.pageCount);
    const vol=slug===GUIA?volFor(page):null;
    $('#reader-text').textContent=doc.summary+(vol?`\n\nPágina ${page}: Volume ${vol.n} · ${vol.t} (páginas ${vol.ini} a ${vol.fim}).`:'')+(DRIVE[slug]?'\n\nO texto integral fica no seu Google Drive. Use o botão acima e vá à página indicada.':slug===GUIA?'\n\n'+GUIA_REVISAO:'\n\nO documento integral e o índice completo ficam no acervo privado autorizado.');
    let dl=$('#reader-drive');if(!dl){dl=document.createElement('div');dl.id='reader-drive';dl.style.margin='8px 0 12px';$('#reader-text').before(dl);}
    dl.innerHTML=DRIVE[slug]?`<a class="button button-small" href="${driveURL(slug)}" target="_blank" rel="noopener">Abrir o PDF no Drive · página ${page} ↗</a> <small style="display:block;margin-top:6px;opacity:.75">Abre só com o seu login no Google.</small>`:'';
    let notes=$('#reader-source-notes');if(!notes){notes=document.createElement('div');notes.id='reader-source-notes';$('#reader-text').before(notes);}notes.innerHTML=noteMarkup(notesFor(slug,page));
    updateBookmarkButton();renderTOC();
    if(!dialog.open)dialog.showModal();
    $('#reader-dialog .reader-content').scrollTop=0;
  }
  function closeReader(){++S.readToken;if(dialog.open)dialog.close();S.reader=null;navigate(S.previousRoute.startsWith('#leitura/')?'#biblioteca':S.previousRoute||'#biblioteca');}
  function routeParts(){const raw=location.hash.slice(1)||'inicio';const [path,query='']=raw.split('?');return{parts:path.split('/').map(x=>{try{return decodeURIComponent(x);}catch(_){return x;}}),params:new URLSearchParams(query)};}
  function renderRoute(){
    if(!S.ready)return;const {parts,params}=routeParts();const route=parts[0];closeMenu();
    if(route==='leitura'){if(!main.firstElementChild||!S.route)renderLibrary(new URLSearchParams());openReader(parts[1],parts[2]);return;}
    ++S.readToken;++S.searchToken;clearTimeout(searchTimer);S.reader=null;if(dialog.open)dialog.close();S.previousRoute=location.hash||'#inicio';S.route=route;
    $('#main-nav').querySelectorAll('a').forEach(a=>{const active=a.dataset.nav===route||(route==='main'&&a.dataset.nav==='inicio');a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    const titles={inicio:'Visão geral',guia:'Guia clínico',calculadoras:'Calculadoras',biblioteca:'Biblioteca'};$('#breadcrumb').textContent=titles[route]||'Visão geral';
    document.title=`${titles[route]||'Visão geral'} — VM ped e neo`;
    if(route==='guia')renderGuide(parts[1]);else if(route==='calculadoras')renderCalculators();else if(route==='biblioteca')renderLibrary(params);else renderHome();
    window.scrollTo({top:0,behavior:'auto'});
  }
  function setLibraryView(saved){const params=new URLSearchParams();if(S.query)params.set('q',S.query);if(S.docFilter)params.set('doc',S.docFilter);if(saved)params.set('view','salvos');navigate(`#biblioteca${params.size?'?'+params.toString():''}`);}

  document.addEventListener('click',e=>{
    const action=e.target.closest('[data-action]');if(!action)return;const type=action.dataset.action;
    if(type==='reload')location.reload();
    if(type==='library-all')setLibraryView(false);
    if(type==='library-saved')setLibraryView(true);
    if(type==='clear-search'){S.query='';S.docFilter='';navigate('#biblioteca');}
    if(type==='retry-search')runSearch();
    if(type==='results-prev'||type==='results-next'){S.resultPage+=type==='results-next'?1:-1;updateSearchHash();renderResults();$('#library-content').scrollIntoView({block:'start',behavior:'auto'});}
    if(type==='remove-bookmark'){S.bookmarks=S.bookmarks.filter(b=>!(b.slug===action.dataset.slug&&b.page===Number(action.dataset.page)));saveBookmarks();renderBookmarks();}
  });
  $('#menu-toggle').addEventListener('click',()=>{const open=!$('#sidebar').classList.contains('open');$('#sidebar').classList.toggle('open',open);$('#menu-toggle').setAttribute('aria-expanded',String(open));$('#sidebar-scrim').hidden=!open;});
  $('#sidebar-scrim').addEventListener('click',closeMenu);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open)closeMenu();});
  $('.skip-link').addEventListener('click',e=>{e.preventDefault();main.focus();});
  $('#reader-close').addEventListener('click',closeReader);
  dialog.addEventListener('cancel',e=>{e.preventDefault();closeReader();});
  $('#reader-prev').addEventListener('click',()=>{if(S.reader)navigate(pageURL(S.reader.slug,S.reader.page-1));});
  $('#reader-next').addEventListener('click',()=>{if(S.reader)navigate(pageURL(S.reader.slug,S.reader.page+1));});
  $('#reader-page').addEventListener('change',()=>{if(S.reader)navigate(pageURL(S.reader.slug,Math.max(1,Math.min(Number(docBySlug(S.reader.slug).pageCount),Math.floor(Number($('#reader-page').value)||1)))));});
  $('#toc-search').addEventListener('input',renderTOC);
  $('#reader-toc-toggle').addEventListener('click',()=>{const open=!dialog.classList.contains('toc-open');dialog.classList.toggle('toc-open',open);$('#reader-toc-toggle').setAttribute('aria-expanded',String(open));if(open)$('#toc-search').focus();});
  $('#toc-items').addEventListener('click',e=>{if(e.target.closest('a')){dialog.classList.remove('toc-open');$('#reader-toc-toggle').setAttribute('aria-expanded','false');}});
  $('#reader-bookmark').addEventListener('click',()=>{if(!S.reader)return;const {slug,page}=S.reader;const existing=S.bookmarks.some(b=>b.slug===slug&&b.page===page);if(existing)S.bookmarks=S.bookmarks.filter(b=>!(b.slug===slug&&b.page===page));else S.bookmarks.unshift({slug,page,title:''});saveBookmarks();updateBookmarkButton();showToast(existing?'Página removida dos salvos.':'Página salva neste navegador.');});
  $('#reader-copy').addEventListener('click',async()=>{
    if(!S.reader)return;
    const doc=docBySlug(S.reader.slug);
    if(!doc)return;
    const text=doc.title+'\nReferência: página '+S.reader.page+'\n'+doc.summary;
    try{await navigator.clipboard.writeText(text);showToast('Referência copiada.');}catch(_){showToast('Não foi possível copiar. Selecione o texto da referência.');}
  });
  $('#reader-print').addEventListener('click',()=>window.print());
  window.addEventListener('hashchange',renderRoute);
  async function init(){
    try{
      const [documents,clinical]=await Promise.all([getJSON('data/documents.json'),getJSON('data/clinical.json')]);
      S.docs=Array.isArray(documents)?documents:documents.documents||[];
      S.docs=S.docs.map(d=>({...d,title:d.title||d.displayTitle||d.filename}));
      S.modules=clinical.modules||[];S.notes=clinical.sourceNotes||[];S.refs=clinical.sourceReferences||[];
      S.ready=true;
      if(location.hash.startsWith('#leitura/')){renderLibrary(new URLSearchParams());S.route='biblioteca';S.previousRoute='#biblioteca';$('#breadcrumb').textContent='Biblioteca';$('#main-nav [data-nav="biblioteca"]').classList.add('active');}
      renderRoute();
    }catch(_){main.innerHTML='<div class="error-state"><h1>Vamos tentar novamente?</h1><p>A biblioteca não pôde ser carregada. Verifique sua conexão e atualize a página.</p><button class="button" data-action="reload">Recarregar biblioteca</button></div>';}
  }
  init();
})();
