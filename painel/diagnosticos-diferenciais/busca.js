// Consulta documental independente do formulário e do motor.
const secoes=['Padrões ativos','Tratado pediátrico','Semiologia','Perfis clínicos','Índice de títulos','CID-10 · três caracteres']
const indice=[]
const sinonimos=[
 ['otite média aguda','oma'],['infecção viral de vias aéreas superiores','ivas resfriado rinofaringite'],['bronquiolite aguda','bva'],['migrânea','enxaqueca'],['escabiose','sarna'],['parotidite epidêmica','caxumba'],['adenite','linfadenite'],['faringoamigdalite','amigdalite faringite'],['varicela','catapora'],['cetoacidose diabética','cad'],['acidente vascular cerebral','avc avci'],['embolia pulmonar','tep tromboembolismo pulmonar'],['síndrome coronariana aguda','sca iam infarto'],['pneumonia adquirida na comunidade','pac'],['cistite','itu infecção urinária'],['pielonefrite','itu infecção urinária'],['doença de kawasaki','kawasaki'],['exantema súbito','roséola'],['síndrome hemolítico','shu'],['tínea','dermatofitose tinha'],['sialoadenite','sialadenite'],['prurigo','estrófulo'],['sindrome de guillain','sgb'],['invaginação','intussuscepção']
].map(([s,t])=>[normalizar(s),t])
function registro(tipo,i,nome,resumo,extras){
 const titulo=normalizar(nome)
 const alias=sinonimos.filter(([s])=>titulo.includes(s)).map(x=>x[1]).join(' ')
 indice.push({tipo,i,nome,resumo,busca:normalizar([nome,resumo,extras,alias].join(' ')),titulo})
}
function areaClinica(r){
 if(r.area?.startsWith('ORL,'))return 'ORL, oftalmologia, alergia e pneumologia'
 return r.area||'Clínica geral e pediatria'
}
regras.forEach((r,i)=>registro(0,i,r.nome,areaClinica(r),r.p||r.groups.flat().map(id=>rotulos.get(id)).join(' ')))
const areas=[...new Set(regras.map(areaClinica))].sort((a,b)=>a.localeCompare(b,'pt-BR'))
livros.tratado.forEach(([n,age,p,d],i)=>registro(1,i,n,age,p+' '+d))
livros.semiologia.forEach(([n,p,c],i)=>registro(2,i,n,p,c))
livros.perfis.forEach(([n,c,age,p],i)=>registro(3,i,n,c+' · '+age,p))
livros.titulos.forEach(([n,c,s,alias],i)=>registro(4,i,n,c,alias.join(' ')))
// A classificação de um caso continua restrita às regras clínicas.
const cid=globalThis.CID10;
cid.ordenadas.forEach((r,i)=>{
 registro(5,i,cid.title(r),r.tipo+' · '+r.grupo,r.termos)
 const x=indice.at(-1)
 x.cid=r.codigo
 x.prioridade=r.prioridade
 x.termos=cid.normal(x.nome+' '+r.termos)
})
indice.sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR'))
const totais=secoes.map((_,i)=>indice.filter(r=>r.tipo===i).length)
const colecao=$('colecao')
const trecho=(n,s)=>'<h4>'+escapar(n)+'</h4><p>'+escapar(s)+'</p>'
// Termos de navegação. Os vínculos não atribuem um CID ao paciente.
const correlatos={J45:['Exacerbação de asma'],J18:['Pneumonia adquirida na comunidade'],J05:['Laringite viral (crupe)'],T17:['Aspiração de corpo estranho'],J06:['Infecção viral de vias aéreas superiores'],J02:['Faringoamigdalite estreptocócica'],H66:['Otite média aguda'],H60:['Otite externa aguda'],A09:['Gastroenterite aguda'],N30:['Cistite aguda'],N10:['Pielonefrite aguda'],T78:['Anafilaxia'],J30:['Rinite alérgica'],J01:['Rinossinusite aguda bacteriana'],H70:['Mastoidite aguda'],G03:['Meningite aguda'],G43:['Migrânea'],E10:['Diabetes mellitus tipo 1'],R56:['Convulsão febril'],P70:['Hipoglicemia neonatal'],M30:['Doença de Kawasaki']}
function ficha({tipo,i,nome}){
 let html='<span class="tipo">'+secoes[tipo]+'</span><h3>'+escapar(nome)+'</h3>'
 if(tipo===0){
  const r=regras[i]
  const grupos=r.p?r.p.split('+').map(g=>g.split('|').join(' ou ')):r.groups.map(g=>g.map(k=>rotulos.get(k)).join(' ou '))
  html+='<p>'+escapar(faixa(r))+'</p>'+(r.urgent||essenciais.has(i)?'<div class="warn">Priorizar a avaliação da gravidade.</div>':'')
  html+='<h4>Achados usados na busca</h4><ul>'+grupos.map(t=>'<li>'+escapar(t)+'</li>').join('')+'</ul><p class="small">Os grupos orientam a correspondência de texto. Não são critérios diagnósticos validados.</p>'
  html+=trecho('Raciocínio clínico',r.why)+'<h4>O que diferencia</h4>'+comparar(r.diff)+detalhes(r)+link(r.ref)
  if(r.doc)html+='<p>Tratado de Semiologia Pediátrica · quadro '+r.doc+'</p>'
 }else{
  html+='<p class="tip">Consulta documental. Estes textos não classificam o paciente. Confirme as indicações e os limites com a diretriz da população atendida.</p>'
  if(tipo===5){
   const r=cid.ordenadas[i]
   html+=trecho(r.tipo,cid.intro(r))+trecho('Como interpretar',cid.scope(r))
   if(r.nota)html+=trecho('Nota de classificação',r.nota)
   html+=trecho('Fonte',cid.source(r))+fonteURL(cid.meta.doi)
  }else if(tipo===1){
   const [n,age,p,d,w,s,t,erro,url]=livros.tratado[i]
   html+='<p>'+escapar(age)+'</p>'+trecho('Padrão descrito',p)+trecho('Diferenciais',d)+trecho('Discriminadores',w)+trecho('Sinais de gravidade',s)+trecho('Investigação',t)+trecho('Armadilhas a evitar',erro)+'<h4>Tratado de Semiologia Pediátrica · edição ampliada · quadro '+(i+1)+'</h4>'+url.map(u=>fonteURL(u)).join('')
  }else if(tipo===2){
   let [,p,c,page,add]=livros.semiologia[i]
   html+=trecho('Achado descrito',p)+trecho('Área',c)+trecho('Origem',(add?'Enciclopédia de Semiologia Pediátrica Avançada':'Enciclopédia Master de Semiologia Pediátrica')+' · p. '+page)+trecho('Interpretação','A associação é apenas uma pista. Um sinal isolado não confirma nem exclui a hipótese.')
  }else if(tipo===3){
   let [,c,age,p]=livros.perfis[i]
   html+=trecho('Contexto',age)+trecho('Apresentação descrita',p)+trecho('Origem','Compêndio Arsenal Pediatria · '+c)
  }else{
   let [,c,s,alias]=livros.titulos[i]
   html+=trecho('Classificação documental',c)+trecho('Acervo',s.join(' · '))+(alias.length?trecho('Variantes de índice',alias.join(' · ')):'')+'<p>Este título serve para pesquisa. Não adiciona uma regra de diagnóstico.</p>'
  }
 }
 const termoBase=tipo===5?cid.ordenadas[i].nome:nome
 const stem=normalizar(termoBase).replace(/ a investigar$/,'').split(' (')[0].split(' / ')[0]
 const related=indice.filter(x=>{
  if(x.tipo===tipo||x.tipo===4)return false
  if(x.tipo===5||tipo===5){
   const r=tipo===5?cid.ordenadas[i]:cid.ordenadas[x.i]
   if(!['Categoria clínica','Condição perinatal','Condição congênita ou cromossômica','Lesão, intoxicação ou consequência','Sinal ou sintoma','Uso especial'].includes(r.tipo))return false
   const other=tipo===5?x.titulo:stem
   const titles=[r.nome,...(correlatos[r.codigo]||[])].map(normalizar)
   return titles.includes(other.replace(/ a investigar$/,''))
  }
  return stem.length>4&&(x.titulo.includes(stem)||x.titulo.length>6&&stem.includes(x.titulo))
 }).sort((a,b)=>a.tipo-b.tipo).slice(0,6)
 if(related.length)html+='<h4>Também no acervo</h4>'+related.map((x,k)=>'<button class="docrow" data-related="'+k+'">'+escapar(x.nome)+'<small>'+secoes[x.tipo]+'</small></button>').join('')
 if(tipo===5)html+='<p class="small">'+escapar(cid.meta.fonte)+'</p>'
 $('listaBusca').hidden=true;$('fichaBusca').hidden=false;$('voltar').hidden=false;$('fichaBusca').innerHTML=html
 $('fichaBusca').querySelectorAll('[data-related]').forEach(b=>b.onclick=()=>ficha(related[+b.dataset.related]))
 colecao.scrollTop=0;$('voltar').focus()
}
let pagina=0,anterior=0
function pesquisar(){
 const sel=$('tipoBusca').value,query=normalizar($('termo').value),words=query.split(/\s+/)
 const area=sel.startsWith('area-')?areas[Number(sel.slice(5))]:null
 const qCid=cid.query(query), pedindoCid=sel==='5'||/^cid(?:[ -]?10)?(?:\s|$)/.test(query)
 const bits=qCid.split(' ')
 const matches=indice.filter(x=>{
  if(area&&!(x.tipo===0&&x.resumo===area))return false
  if(!area&&sel!==''&&x.tipo!==+sel)return false
  if(x.tipo===5)return bits.every(w=>x.termos.includes(w))
  return words.every(w=>w.length<4?x.busca.split(/[^a-z0-9]+/).includes(w)||!w||x.titulo.startsWith(w):x.busca.includes(w))
 })
 function score(x){
  if(x.tipo===5){
   const r=cid.ordenadas[x.i]
   if(qCid===x.cid.toLowerCase())return -100
   const nome=cid.normal(r.nome)
   return (nome===qCid?1:nome.startsWith(qCid)?11:nome.includes(qCid)?21:31)-r.prioridade*.1
  }
  return (x.titulo===query?0:x.titulo.startsWith(query)?1:x.titulo.includes(query)?2:3)*10+x.tipo
 }
 if(query||pedindoCid)matches.sort((a,b)=>score(a)-score(b))
 const pag=matches.slice(pagina*25,pagina*25+25)
 $('contador').textContent=matches.length?((pagina*25+1)+'–'+(pagina*25+pag.length)+' de '+matches.length.toLocaleString('pt-BR')+' registros'):'Nenhum resultado. Tente outra grafia ou um achado mais curto.'
 $('itensBusca').innerHTML=pag.map((x,j)=>'<button data-idx="'+j+'" class="docrow"><span class="tipo">'+secoes[x.tipo]+'</span>'+escapar(x.nome)+'<small>'+escapar(x.resumo)+'</small></button>').join('')
 $('itensBusca').querySelectorAll('button').forEach(b=>b.onclick=()=>{anterior=colecao.scrollTop;ficha(pag[+b.dataset.idx])})
 $('antes').disabled=pagina===0;$('depois').disabled=pagina*25+25>=matches.length
}
function lista(){ $('fichaBusca').hidden=true;$('listaBusca').hidden=false;$('voltar').hidden=true;colecao.scrollTop=anterior }
const numero=n=>n.toLocaleString('pt-BR')
$('tipoBusca').innerHTML='<option value="">Todo o acervo ('+numero(indice.length)+')</option>'+secoes.map((s,i)=>'<option value="'+i+'">'+s+' ('+numero(totais[i])+')</option>').join('')+
 '<optgroup label="Padrões ativos por área">'+areas.map((area,i)=>'<option value="area-'+i+'">'+escapar(area)+' ('+numero(regras.filter(r=>areaClinica(r)===area).length)+')</option>').join('')+'</optgroup>'
$('termo').oninput=$('tipoBusca').onchange=()=>{pagina=0;pesquisar()}
$('antes').onclick=()=>{pagina--;pesquisar();colecao.scrollTop=0}
$('depois').onclick=()=>{pagina++;pesquisar();colecao.scrollTop=0}
$('voltar').onclick=lista
function abrirAcervo(){
 pagina=0;anterior=0;$('termo').value='';$('tipoBusca').value='';lista();pesquisar();colecao.showModal();$('termo').focus()
}
$('acervo').onclick=$('rodape').onclick=abrirAcervo
$('rodape').textContent=numero(regras.length)+' padrões clínicos ativos'
