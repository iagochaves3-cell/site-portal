'use strict';
(() => {
  const data = window.NEO_CONTENT;
  const main = document.getElementById('main'), sidebar = document.getElementById('sidebar');
  const input = document.getElementById('global-search'), status = document.getElementById('search-status');
  const esc = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = v => String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const fmt = n => new Intl.NumberFormat('pt-BR',{maximumSignificantDigits:8}).format(n);
  let favorites = new Set(); try {favorites = new Set(JSON.parse(localStorage.getItem('neonatologia-favorites')||'[]'));} catch (_) {}
  let toastTimer, searchTimer, limit=50, previousRoute='';
  if(!data || !data.articles){main.textContent='Não foi possível carregar o conteúdo. Atualize esta página.';return;}
  const all=data.articles, clinical=all.filter(a=>a.group!=='mapa');
  all.forEach(a=>{a.search=norm(a.title+' '+a.text);});
  function toast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2600);}
  function articleHref(a){return '#capitulo/'+encodeURIComponent(a.id);}
  function findArticle(pattern){return clinical.find(a=>pattern.test(a.title))||clinical.find(a=>pattern.test(a.text));}
  function linkFor(pattern,fallback){const a=findArticle(pattern);return a?articleHref(a):'#buscar?q='+encodeURIComponent(fallback);}
  function renderSidebar(active){
    sidebar.innerHTML='<p class="side-heading">Sua referência neonatal</p><nav class="side-nav"><a href="#inicio"'+(active==='inicio'?' class="active"':'')+'>Visão geral</a><a href="#catalogo"'+(active==='catalogo'?' class="active"':'')+'>Todos os capítulos <span>'+clinical.length+'</span></a><a href="#mapa"'+(active==='mapa'?' class="active"':'')+'>Mapa de temas <span>'+data.stats.topicCount+'</span></a><a href="#favoritos"'+(active==='favoritos'?' class="active"':'')+'>Salvos neste dispositivo <span>'+favorites.size+'</span></a></nav><p class="side-heading">Áreas clínicas</p><nav class="side-nav">'+data.groups.filter(g=>g.id!=='mapa').map(g=>'<a href="#catalogo/'+g.id+'"'+(active===g.id?' class="active"':'')+'>'+esc(g.title)+' <span>'+all.filter(a=>a.group===g.id).length+'</span></a>').join('')+'</nav><p class="side-heading">Consulta rápida</p><nav class="side-nav"><a href="'+'#capitulo/respiratorio-02'+'">Reanimação</a><a href="'+linkFor(/fototerapia/i,'fototerapia')+'">Fototerapia</a><a href="'+linkFor(/ventilação.*invasiva|ventilação.*convencional/i,'ventilação')+'">Ventilação mecânica</a><a href="'+linkFor(/sífilis/i,'sífilis')+'">Sífilis congênita</a><a href="'+linkFor(/triag|pezinho/i,'triagens')+'">Triagens neonatais</a><a href="#calculos">Calculadoras de conversão</a><a href="#fontes">Referências e versões</a></nav><div class="sidebar-note"><strong>Concepção → 28 dias</strong>Prematuro · Termo · Pós-termo<br>Revisão de reanimação: 05 de novembro de 2026<br>Parâmetros com população e contexto.</div>';
  }
  function card(a,label){return '<a class="card" href="'+articleHref(a)+'"><span class="tag">'+esc(label||a.groupTitle)+'</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.summary)+'</p><span class="arrow" aria-hidden="true">Ler capítulo →</span></a>';}
  function renderHome(){
    const patterns=[[/reanimação|sala de parto/i,'NASCIMENTO'],[/fototerapia/i,'BILIRRUBINA'],[/ventilação.*invasiva|ventilação.*convencional/i,'RESPIRAÇÃO'],[/triag|pezinho/i,'PREVENÇÃO'],[/sepse|infecção.*bacteriana/i,'INFECÇÕES'],[/hipoglicemia/i,'METABOLISMO']];
    const selected=[];for(const [p,l] of patterns){const a=findArticle(p);if(a&&!selected.some(x=>x.a.id===a.id))selected.push({a,l});}
    main.innerHTML='<section class="hero"><div class="eyebrow">MEDICINA PERINATAL · EMERGÊNCIA · TERAPIA INTENSIVA</div><h1>Da concepção aos<br>primeiros 28 dias.</h1><p>Um compêndio para acompanhar cada etapa do cuidado neonatal: reconhecer, investigar, tratar e reavaliar. Dos cuidados essenciais às decisões de terapia intensiva.</p><div class="hero-links"><a class="pill-btn" href="#catalogo">Explorar os capítulos <span aria-hidden="true">↗</span></a><a class="pill-btn secondary" href="#mapa">Ver o mapa de temas</a></div></section><section class="stats" aria-label="Conteúdo da edição"><div class="stat"><b>'+data.stats.topicCount+'</b><span>itens no mapa de temas</span></div><div class="stat"><b>'+clinical.length+'</b><span>capítulos clínicos</span></div><div class="stat"><b>'+data.sources.length+'</b><span>referências documentadas</span></div><div class="stat"><b>0–28</b><span>dias de vida · além do pré-natal</span></div></section><div class="section-heading"><h2>Decisões frequentes</h2><a href="#catalogo">Todos os capítulos →</a></div><section class="cards">'+selected.map(x=>card(x.a,x.l)).join('')+'</section><div class="section-heading"><h2>Uma linha de cuidado completa</h2></div><section class="timeline"><div><span class="num">01</span><b>Antes de nascer</b><small>Concepção e medicina fetal</small></div><div><span class="num">02</span><b>No nascimento</b><small>Sala de parto e transição</small></div><div><span class="num">03</span><b>Primeiras horas</b><small>Estabilização e vigilância</small></div><div><span class="num">04</span><b>Primeira semana</b><small>Triagens e intercorrências</small></div><div><span class="num">05</span><b>Até os 28 dias</b><small>Tratamento e seguimento</small></div></section><div class="section-heading"><h2>Explore por área</h2></div><section class="cards">'+data.groups.filter(g=>g.id!=='mapa').map(g=>'<a class="card" href="#catalogo/'+g.id+'"><span class="tag">'+all.filter(a=>a.group===g.id).length+' CAPÍTULOS</span><h3>'+esc(g.title)+'</h3><p>'+esc(g.description)+'</p><span class="arrow">Abrir área →</span></a>').join('')+'</section><div class="notice"><strong>Leia o contexto junto ao número.</strong> Idade gestacional, horas de vida, diagnóstico e resposta clínica mudam limiares, doses e parâmetros. Os capítulos identificam a população de cada recomendação e as diferenças entre diretrizes.</div><div class="keylinks"><a href="#calculos">Conversões com cálculo reverso</a><a href="NEONATOLOGIA_Compendio_2026-11-05.pdf" download>Baixar edição completa em PDF</a><a href="#fontes">Consultar fontes originais</a></div>';
  }
  function listResult(a){return '<a class="result" href="'+articleHref(a)+'"><small>'+esc(a.groupTitle)+'</small><span class="count">'+a.minutes+' min de leitura</span><h3>'+esc(a.title)+'</h3><p>'+esc(a.summary)+'</p></a>';}
  function renderCatalog(group,fav=false){
    const selected=clinical.filter(a=>(!group||a.group===group)&&(!fav||favorites.has(a.id)));
    const g=data.groups.find(x=>x.id===group);
    main.innerHTML='<span class="eyebrow">CONSULTA CLÍNICA</span><h1>'+esc(fav?'Capítulos salvos':g?g.title:'Todos os capítulos')+'</h1><p class="intro">'+esc(fav?'Sua seleção fica salva apenas neste navegador.':g?g.description:'Conteúdo integral, organizado por área, com investigação, condutas, monitorização e referências. Use a busca para localizar termos dentro de qualquer capítulo.')+'</p><div class="filters"><a class="filter '+(!group&&!fav?'active':'')+'" href="#catalogo">Todos</a>'+data.groups.filter(x=>x.id!=='mapa').map(x=>'<a class="filter '+(group===x.id?'active':'')+'" href="#catalogo/'+x.id+'">'+esc(x.short||x.title)+'</a>').join('')+'</div><p class="figure-note">'+selected.length+' capítulos'+(group?' nesta área':'')+'</p><section class="results">'+(selected.length?selected.slice(0,limit).map(listResult).join(''):'<div class="empty">Nenhum capítulo salvo. Abra um capítulo e selecione “Salvar”.</div>')+'</section>'+(selected.length>limit?'<button class="loadmore" data-more>Exibir mais 50 capítulos</button>':'');
  }
  function renderMap(){
    const maps=all.filter(a=>a.group==='mapa');
    main.innerHTML='<span class="eyebrow">DA CONCEPÇÃO AO 28º DIA</span><h1>Mapa de temas</h1><p class="intro">'+data.stats.topicCount+' itens de cobertura em 40 grandes áreas. Este mapa apresenta a extensão da especialidade; os capítulos clínicos desenvolvem os protocolos e as decisões assistenciais.</p><div class="notice"><strong>Como usar:</strong> abra uma área para ler todos os seus tópicos. Para a investigação ou o tratamento, busque o nome da condição nos capítulos clínicos.</div><div class="toc-block">'+maps.map((a,i)=>'<a class="toc-item" href="'+articleHref(a)+'"><b>'+String(i+1).padStart(2,'0')+'</b><span>'+esc(a.title.replace(/^\d+[.\s]+/,''))+'<small>'+a.topicCount+' itens de cobertura</small></span></a>').join('')+'</div>';
  }
  function renderArticle(id){
    const a=all.find(x=>x.id===id);if(!a){main.innerHTML='<div class="empty"><h1>Capítulo não encontrado</h1><a href="#catalogo">Voltar aos capítulos</a></div>';return;}
    const peers=all.filter(x=>x.group===a.group), index=peers.findIndex(x=>x.id===a.id), prev=peers[index-1], next=peers[index+1];
    const saved=favorites.has(a.id);document.title=a.title+' · NEONATOLOGIA';
    main.innerHTML='<div class="article-top"><div class="breadcrumb"><a href="#inicio">Início</a> / <a href="'+(a.group==='mapa'?'#mapa':'#catalogo/'+a.group)+'">'+esc(a.groupTitle)+'</a></div><div class="article-actions"><button data-save="'+esc(a.id)+'" class="'+(saved?'selected':'')+'">'+(saved?'★ Salvo':'☆ Salvar')+'</button><button data-copy="'+esc(a.id)+'">Copiar texto</button><button data-print>Imprimir</button></div></div><span class="eyebrow">'+esc(a.groupTitle)+'</span><h1 class="article-title">'+esc(a.title)+'</h1><div class="article-meta"><span class="badge">Revisão '+esc(a.updatedAt||'03.11.2026')+'</span><span>'+a.minutes+' min de leitura</span><span>'+a.sourceIds.length+' referências vinculadas</span></div><article class="article-body">'+a.html+'</article>'+(a.sourceIds.length?'<div class="read-toc"><strong>Fontes deste capítulo</strong>'+a.sourceIds.map(id=>{const s=data.sources.find(x=>x.id===id);return s?'<a href="#fonte/'+id+'">['+id+'] '+esc(s.title)+'</a>':'';}).join('')+'</div>':'')+(a.group==='mapa'?'<div class="keylinks"><a href="#catalogo">Abrir os capítulos clínicos →</a><a href="#buscar?q='+encodeURIComponent(a.title.replace(/^\d+[.\s]+/,''))+'">Buscar esta área</a></div>':'')+'<div class="article-footer"><span>'+(prev?'<a href="'+articleHref(prev)+'">← '+esc(prev.title)+'</a>':'')+'</span><span>'+(next?'<a href="'+articleHref(next)+'">'+esc(next.title)+' →</a>':'')+'</span></div>';
    renderSidebar(a.group);
  }
  function renderSearch(query){
    const words=norm(query).trim().split(/\s+/).filter(Boolean);
    const hits=words.length?all.map(a=>({a,score:words.reduce((t,w)=>t+(norm(a.title).includes(w)?10:0),0)+(a.group!=='mapa'?2:0)})).filter(x=>words.every(w=>x.a.search.includes(w))).sort((a,b)=>b.score-a.score):[];
    status.textContent=hits.length+' resultados';
    main.innerHTML='<span class="eyebrow">BUSCA NO CONTEÚDO INTEGRAL</span><h1>Resultados da busca</h1><p class="intro">'+hits.length+' capítulos e áreas para “'+esc(query)+'”.</p><section class="results">'+(hits.length?hits.slice(0,limit).map(x=>listResult(x.a)).join(''):'<div class="empty">Nenhum resultado com esses termos. Tente uma palavra mais curta, o nome genérico ou uma sigla.<div class="keylinks"><a href="#catalogo">Ver capítulos</a><a href="#mapa">Explorar o mapa de temas</a></div></div>')+'</section>'+(hits.length>limit?'<button class="loadmore" data-more>Exibir mais 50 resultados</button>':'');
  }
  function renderSources(focus){
    main.innerHTML='<span class="eyebrow">RASTREABILIDADE CLÍNICA</span><h1>Fontes e versões</h1><p class="intro">Referências oficiais e estudos primários utilizados na edição de 03/11/2026. A data de atualização de uma página pode ser diferente da edição do documento. O texto de cada capítulo informa divergências de população, protocolo e disponibilidade regional.</p><div class="notice"><strong>Hierarquia contextual:</strong> diretrizes brasileiras e protocolos locais orientam a aplicabilidade; fontes internacionais complementam áreas específicas. Uma fonte estrangeira não comprova registro de uma apresentação no Brasil.</div>'+data.sources.map(s=>'<section class="source" id="source-'+esc(s.id)+'"><h3>['+esc(s.id)+'] '+esc(s.title)+'</h3><p>'+esc([s.organization,s.year].filter(Boolean).join(' · '))+'</p>'+(s.note?'<p>'+esc(s.note)+'</p>':'')+'<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">Consultar fonte original ↗</a></section>').join('');
    if(focus)setTimeout(()=>document.getElementById('source-'+focus)?.scrollIntoView({block:'start'}),10);
  }
  const field=(id,label,placeholder,type='text')=>'<div class="field"><label for="'+id+'">'+label+'</label><input id="'+id+'" name="'+id.split('-').slice(1).join('-')+'" '+(type==='text'?'inputmode="decimal"':'')+' type="'+type+'" placeholder="'+esc(placeholder)+'" required></div>';
  const select=(id,label,options)=>'<div class="field"><label for="'+id+'">'+label+'</label><select id="'+id+'" name="'+id.split('-').slice(1).join('-')+'">'+options.map(o=>'<option value="'+esc(o)+'">'+esc(o)+'</option>').join('')+'</select></div>';
  const calc=(id,title,desc,inputs,formula)=>'<form class="calculator" data-calc="'+id+'"><h2>'+title+'</h2><p>'+desc+'</p><div class="calc-inputs">'+inputs+'</div><button type="submit">Calcular</button><output class="calc-result" aria-live="polite">Preencha os campos para calcular.</output><span class="formula">'+formula+'</span></form>';
  function renderCalcs(){
    main.innerHTML='<span class="eyebrow">UNIDADES · VOLUMES · CONFERÊNCIA</span><h1>Cálculos neonatais</h1><p class="intro">Conversões matemáticas para uma dose ou um alvo já definidos no protocolo clínico. Os resultados não selecionam medicamento, concentração apropriada, meta ventilatória ou indicação de tratamento.</p><div class="notice"><strong>Concentração final:</strong> nas infusões, use a concentração da solução pronta na bomba. Confira se a unidade é mcg, mg ou U. Os valores são calculados neste navegador, sem envio de dados.</div><div class="calc-grid">'+
    calc('inf','Infusão contínua','Converta a dose ponderal em mL/h e confira a dose pela conta inversa.',field('inf-weight','Peso (kg)','Ex.: 3')+field('inf-dose','Dose na unidade selecionada','Ex.: 0,05')+select('inf-unit','Unidade da dose',['mcg/kg/min','mcg/kg/h','mg/kg/h','U/kg/h'])+field('inf-concentration','Concentração final (mcg/mL)','Solução na bomba'),'mL/h = dose × peso × fator de tempo ÷ concentração final')+
    calc('gir','Taxa de infusão de glicose','Calcule a TIV/GIR em mg/kg/min e o volume hídrico diário correspondente.',field('gir-weight','Peso (kg)','Ex.: 3')+field('gir-concentration','Glicose (%)','Ex.: 10')+field('gir-rate','Vazão (mL/h)','Ex.: 9'),'TIV = glicose (%) × 10 × mL/h ÷ (60 × kg)')+
    calc('fluid','Volume diário e velocidade','Converta o volume já selecionado em mL/dia e mL/h. Some todas as fontes de volume.',field('fluid-weight','Peso (kg)','Ex.: 3')+field('fluid-volume','Volume definido (mL/kg/dia)','Ex.: 80'),'mL/dia = kg × mL/kg/dia; mL/h = total ÷ 24')+
    calc('dose','Dose por administração','Converta mg/kg/dose em dose total e volume. Use a concentração da formulação administrada.',field('dose-weight','Peso (kg)','Ex.: 3')+field('dose-perkg','Dose (mg/kg/dose)','Dose do protocolo')+field('dose-concentration','Concentração (mg/mL)','Conferir rótulo/preparo'),'mg = kg × mg/kg/dose; mL = mg ÷ mg/mL')+
    calc('tidal','Volume corrente','Converta um alvo ventilatório selecionado em mL. Verifique o volume expirado e a fuga.',field('tidal-weight','Peso (kg)','Ex.: 1,2')+field('tidal-perkg','Alvo selecionado (mL/kg)','Ex.: 5'),'Volume corrente (mL) = peso × alvo (mL/kg)')+
    calc('oi','Índice de oxigenação','Use PaO2 arterial contemporânea à FiO2 e à pressão média. O índice não define sozinho indicação de ECMO.',field('oi-fio2','FiO2 (%)','Ex.: 60')+field('oi-map','Pressão média (cmH2O)','Ex.: 12')+field('oi-pao2','PaO2 arterial (mmHg)','Ex.: 50'),'IO = FiO2 (%) × pressão média ÷ PaO2')+
    calc('age','Idade em horas','Informe nascimento e avaliação no mesmo fuso horário. Não substitui idade gestacional/pós-menstrual.',field('age-birth','Nascimento','','datetime-local')+field('age-reference','Avaliação','','datetime-local'),'Idade em horas = intervalo entre avaliação e nascimento')+
    calc('bili','Conversão da bilirrubina','Converte apenas a unidade. Para fototerapia, consulte a curva por idade gestacional, horas e risco.',field('bili-value','Bilirrubina','Ex.: 15')+select('bili-unit','Unidade de origem',['mg/dL','µmol/L']),'1 mg/dL de bilirrubina ≈ 17,1 µmol/L')+'</div>';
  }
  function renderAbout(){main.innerHTML='<span class="eyebrow">ESCOPO DA EDIÇÃO</span><h1>Como consultar este compêndio</h1><article class="article-body">'+data.aboutHtml+'</article><div class="keylinks"><a href="#fontes">Fontes desta edição</a><a href="#mapa">Mapa completo de temas</a><a href="NEONATOLOGIA_Compendio_2026-11-05.pdf" download>Baixar PDF</a></div>';}
  function route(reset=true){
    let raw=location.hash.slice(1)||'inicio';let path;try{path=decodeURIComponent(raw.split('?')[0]);}catch(_){path='inicio';}
    if(reset&&raw!==previousRoute)limit=50;previousRoute=raw;document.title='NEONATOLOGIA · Compêndio clínico';
    status.textContent='';let [name,arg]=path.split('/');renderSidebar(name==='catalogo'&&arg?arg:name);
    const q=new URLSearchParams(raw.split('?')[1]||'').get('q')||'';
    if(name!=='buscar'&&document.activeElement!==input)input.value='';if(name==='buscar')input.value=q;
    document.getElementById('clear-search').hidden=!input.value;
    document.querySelectorAll('.topnav a').forEach(a=>a.classList.toggle('active',a.hash.split('/')[0]==='#'+name));
    if(name==='inicio')renderHome();else if(name==='catalogo')renderCatalog(arg);else if(name==='favoritos')renderCatalog(null,true);else if(name==='mapa')renderMap();else if(name==='capitulo')renderArticle(arg);else if(name==='buscar')renderSearch(q);else if(name==='calculos')renderCalcs();else if(name==='fontes'||name==='fonte')renderSources(arg);else if(name==='sobre')renderAbout();else renderHome();
    if(reset&&name!=='fonte')window.scrollTo({top:0,behavior:'instant'});
  }
  input.addEventListener('input',()=>{clearTimeout(searchTimer);document.getElementById('clear-search').hidden=!input.value;searchTimer=setTimeout(()=>{const q=input.value.trim();location.hash=q?'buscar?q='+encodeURIComponent(q):'catalogo';},180);});
  document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView({block:'start'});});
  document.getElementById('clear-search').addEventListener('click',()=>{input.value='';location.hash='catalogo';input.focus();});
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();input.focus();}if(e.key==='Escape'&&document.activeElement===input){input.blur();}});
  main.addEventListener('click',async e=>{
    const button=e.target.closest('button');if(!button)return;
    if(button.hasAttribute('data-more')){const y=scrollY;limit+=50;route(false);scrollTo(0,y);}
    if(button.hasAttribute('data-print'))window.print();
    if(button.dataset.save){const id=button.dataset.save;if(favorites.has(id))favorites.delete(id);else favorites.add(id);try{localStorage.setItem('neonatologia-favorites',JSON.stringify([...favorites]));}catch(_){toast('O navegador não permitiu salvar esta seleção.');return;}button.classList.toggle('selected',favorites.has(id));button.textContent=favorites.has(id)?'★ Salvo':'☆ Salvar';toast(favorites.has(id)?'Capítulo salvo neste navegador.':'Capítulo removido dos salvos.');renderSidebar(all.find(a=>a.id===id).group);}
    if(button.dataset.copy){const a=all.find(x=>x.id===button.dataset.copy);try{await navigator.clipboard.writeText(a.title+'\n\n'+a.text+'\n\nNEONATOLOGIA · edição 03/11/2026\n'+location.href);toast('Texto copiado.');}catch(_){toast('A cópia não está disponível neste navegador. Use a seleção de texto.');}}
  });
  main.addEventListener('change',e=>{if(e.target.id==='inf-unit'){const label=document.querySelector('label[for="inf-concentration"]'),u=e.target.value.split('/')[0];label.textContent='Concentração final ('+u+'/mL)';}});
// Alertas de dose só na tela: linha "Alertas" do /ivac-aparencia.js (nunca entram em cópia, impressão ou receita).
  const ivacAvisos=(()=>{const ativos=new Map(),pend=new Map();
   const reg=(A,id,nivel,texto,item)=>A.aviso({id,nivel,texto,item})||(nivel!=='teto'&&nivel!=='critico'&&nivel!=='offlabel'?A.aviso({id,nivel:'teto',texto,item}):null);
   const aplicar=(chave,lista,item='')=>{const A=globalThis.__ivacAparencia;if(!A?.aviso){if(lista&&lista.length)pend.set(chave,[lista,item]);else pend.delete(chave);return;}
    for(const id of ativos.get(chave)||[])A.limparAviso?.(id);ativos.delete(chave);const ids=[];
    (lista||[]).forEach((a,i)=>{const id=reg(A,chave+'#'+i,String(a.nivel||'aviso'),a.texto,item);if(id)ids.push(id);});if(ids.length)ativos.set(chave,ids);};
   aplicar.limpar=(prefixo='')=>{for(const k of new Set([...ativos.keys(),...pend.keys()]))if(k.startsWith(prefixo))aplicar(k,[]);};
   globalThis.addEventListener?.('load',()=>{for(const [k,[l,i]] of [...pend])aplicar(k,l,i);pend.clear();});
   return aplicar;})();
  
  main.addEventListener('submit',e=>{
    const form=e.target.closest('form[data-calc]');if(!form)return;e.preventDefault();const p=Object.fromEntries(new FormData(form)),out=form.querySelector('output');out.classList.remove('error');
    try{let r,html='';switch(form.dataset.calc){
      case'inf':r=NeoCalc.infusion(p.weight,p.dose,p.concentration,p.unit);html='<strong>'+fmt(r.rate)+' mL/h</strong>Conferência inversa: '+fmt(r.reverse)+' '+esc(r.unit)+'.';break;
      case'gir':r=NeoCalc.gir(p.weight,p.concentration,p.rate);html='<strong>'+fmt(r.gir)+' mg/kg/min</strong>Concentração: '+fmt(r.mgml)+' mg/mL.<br>Volume associado: '+fmt(r.fluid)+' mL/kg/dia.';break;
      case'fluid':r=NeoCalc.fluid(p.weight,p.volume);html='<strong>'+fmt(r.hourly)+' mL/h</strong>Volume em 24 horas: '+fmt(r.daily)+' mL.';break;
      case'dose':r=NeoCalc.dose(p.weight,p.perkg,p.concentration);html='<strong>'+fmt(r.total)+' mg = '+fmt(r.volume)+' mL</strong>Conferência inversa: '+fmt(r.reverse)+' mg/kg/dose.';break;
      case'tidal':r=NeoCalc.tidal(p.weight,p.perkg);html='<strong>'+fmt(r.volume)+' mL</strong>Volume correspondente ao alvo informado; titular pela resposta e mecânica respiratória.';break;
      case'oi':r=NeoCalc.oxygenIndex(p.fio2,p.map,p.pao2);html='<strong>IO = '+fmt(r.oi)+'</strong>Interprete a tendência e a condição hemodinâmica. Não usar PO2 capilar ou venosa.';break;
      case'age':r=NeoCalc.age(p.birth,p.reference);html='<strong>'+fmt(r.hours)+' horas</strong>'+r.days+' dias e '+r.extra+' horas completas.<br>'+r.period+'.';break;
      case'bili':r=NeoCalc.bilirubin(p.value,p.unit);html='<strong>'+fmt(r.value)+' '+esc(r.unit)+'</strong>Conversão de unidade; não é um limiar terapêutico.';break;
      default:throw new Error('Calculadora não encontrada.');}
      const al=r&&r.alertas||[];ivacAvisos('neo-'+form.dataset.calc,al,form.dataset.calc);
      out.innerHTML=html+al.map(a=>'<span class="alerta-dose" data-ivac-alerta role="note">'+esc(a.texto)+'</span>').join('');
    }catch(err){ivacAvisos('neo-'+form.dataset.calc,[]);out.classList.add('error');out.textContent=err.message;}
  });
  window.addEventListener('hashchange',()=>route(true));route();
})();
