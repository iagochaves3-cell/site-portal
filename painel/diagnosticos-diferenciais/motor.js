// Todo o processamento é local. As fichas documentais não alimentam a classificação.
const normalizar=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[‐‑–—-]/g,' ').replace(/\s+/g,' ').trim()
const escapar=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const originais=regras.length
catalogo.push({id:'ocular',label:'Leucocoria',re:/\b(?:leucocoria|reflexo branco na pupila)\b/g},{id:'critico',label:'Achado de alto risco',re:/\b(?:convulsao em curso|convulsionando|convulsoes em curso|crise convulsiva em curso|risco suicida|ideacao suicida|dor testicular subita|vomito bilioso|emese biliosa|hematemese|hemorragia ativa|tiragem intensa|respiracao agonica|choque circulatorio|queda de saturacao|rebaixamento do nivel de consciencia)\b/g})
// Mapeamento compartilhado somente para conceitos clínicos equivalentes. Os alertas
// agregados nunca representam o sintoma exigido por uma regra específica.
const equivalentes=new Set('feb tos dis taq tir sib rou str eng oti abd vom dia uri cef rig fot nau mia pru sud ocular'.split(' '))
const primarios=catalogo.slice(), literal=new Map(), inicial=new Map()

function adicionar(termo){
 const k=normalizar(termo)
 if(literal.has(k))return literal.get(k)
 const base=primarios.find(c=>equivalentes.has(c.id)&&new RegExp('^(?:'+c.re.source+')$').test(k))
 const id=base?.id||'x'+literal.size
 if(!base){
  catalogo.push({id,label:termo.trim()})
  const first=k.match(/^[a-z0-9]+/)?.[0]
  if(!inicial.has(first))inicial.set(first,[])
  inicial.get(first).push([k,id])
 }
 literal.set(k,id)
 return id
}
for(const [nome,p,min,max,why,q,test,diff,url,urgent,area,doc] of expansao){
 const groups=p.split('+').map(g=>[...new Set(g.split('|').map(adicionar))])
 const ref=fontes.length
 fontes.push(url);nomes.push(new URL(url).hostname.replace(/^www\./,'')+' · '+nome)
 regras.push({nome,groups,min,max,ref,why,q,test,diff,urgent,area,doc,p})
}
const rotulos=new Map(catalogo.map(x=>[x.id,x.label]))
function negado(t,begin,end){
 const prefix=t.slice(Math.max(0,begin-220),begin)
 .replace(/\bnao\s+(?:apresenta|apresentou|refere|referiu|relata|relatou|ha|tem|possui|teve|exibe|mostra|observa|constata|detecta|evidencia|se observa|se evidencia)\b/g,'nega')
 .replace(/\b(familiares?|mae|pai|irmao|irma) apresenta\b/g,'$1 tem')
 .split(/[.;!?\n]|\b(?:mas|porem|apresenta|refere|evoluiu|agora|hoje|associad[oa]|iniciou|observa se|ao exame|presenca de)\b/).pop()
 if(/\b(?:familiares?|historia familiar|antecedente familiar|mae|pai|irmao|irma)\s+(?:tem|teve|com|apresentou|de)\b/.test(prefix))return true
 const head=prefix.split(/\bcom\b/).pop()
 return /\b(?:nega|negou|negando|sem|ausencia|ausentes?|descartou|negativ[oa]|descarta|descartad[ao]|nao (?:tem|teve|ha|relata|apresenta|possui|refere|evidencia|observado|observada))\b/.test(head)||/^(?:\s*[:=]?\s*)(?:ausentes?|negad[ao]s?|negativ[ao]s?|descartad[ao]s?)\b/.test(t.slice(end,end+24))
}
function examinar(raw){
 const t=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[‐‑–—-]/g,' ').replace(/[^\S\n]+/g,' ')
 const seen=new Set(),spans=new Map()
 function use(id,i,j){
  if(negado(t,i,j))return
  if(id==='ala'&&t.slice(i,j)==='choque'&&/\b(?:dor facial unilateral|dor em hemiface|dor tipo|sensacao de|dor em|tipo choque)\b/.test(t.slice(Math.max(0,i-60),i))&&/\b(?:em|tipo|de) $/.test(t.slice(0,i)))return
  seen.add(id)
  if(!spans.has(id))spans.set(id,[])
  if(spans.get(id).length<8)spans.get(id).push([i,j])
 }
 for(const c of primarios)for(const m of t.matchAll(c.re))use(c.id,m.index,m.index+m[0].length)
 for(const m of t.matchAll(/[a-z0-9]+/g)){
  const list=inicial.get(m[0])
  if(!list)continue
  for(const [key,id] of list){
   let j=m.index+key.length
   if(t.startsWith(key,m.index)&&!/[a-z0-9]/.test(t[j]||''))use(id,m.index,j)
  }
 }
 return {ids:[...seen],spans}
}
function combina(r,ids,spans){
 const matches=r.groups.map(g=>g.filter(k=>ids.has(k)))
 if(matches.some(g=>!g.length))return false
 if(!spans)return true
 // Não contar a mesma expressão clínica como dois achados independentes.
 function pick(i,used){
  if(i===matches.length)return true
  return matches[i].some(id=>(spans.get(id)||[[-1,0]]).some(([s,e])=>!used.some(([x,y])=>e>x&&s<y)&&pick(i+1,[...used,[s,e]])))
 }
 return pick(0,[])
}
const essenciais=new Set([3,4,9,16,17,18,19,20])
function avaliar(ids,age,sat,temp,spans){
 const conjunto=new Set(ids)
 const a=analyze(ids,age,sat,temp)
 a.ranked=a.ranked.filter(r=>r.i<originais||combina(r,conjunto,spans))
 for(const r of a.ranked){
  if(r.i<originais){r.urgent=essenciais.has(r.i);if(r.i===14&&!conjunto.has("not"))r.score-=1}
  else r.score=(r.urgent?9:0)+r.groups.length+0.1*r.hits.length
 }
 a.ranked.sort((x,y)=>y.score-x.score||x.i-y.i)
 if(conjunto.has('ocular'))a.risk.push('Leucocoria exige avaliação oftalmológica urgente.')
 if(conjunto.has('critico'))a.risk.push('Sinal de alto risco. Avaliar segurança, estabilidade e necessidade de atendimento imediato.')
 if(conjunto.has('critico')||conjunto.has('ocular'))a.stop=true
 const crit=a.ranked.filter(r=>r.urgent)
 if(crit.length)a.risk.push('Avaliar prontamente a possibilidade de '+crit.slice(0,3).map(r=>r.nome.replace(/ a investigar$/i,'')).join(' ou ')+'. Priorizar instabilidade e sinais de alarme.')
 if(conjunto.has('ala')||conjunto.has('alt')||conjunto.has('def')||conjunto.has('rig')||conjunto.has('per')||conjunto.has('eng')||conjunto.has('str')||conjunto.has('tor')||conjunto.has('sub')&&conjunto.has('cef')||age<.25&&conjunto.has('feb'))a.stop=true
 if(a.stop){
  const outroAlarme=['critico','ocular','tor','alt','def','rig','per','eng','str','dis','tir'].some(k=>conjunto.has(k))||
    sat!==null&&sat<94||temp!==null&&temp<35.5||conjunto.has('sub')&&conjunto.has('cef')
  a.ranked=crit.length?crit:a.ranked.filter(r=>{
   if(outroAlarme||!conjunto.has('ala')||!spans?.has('ala'))return false
   if(r.nome!=='Síncope vasovagal'&&r.nome!=='Espasmo do choro')return false
   // Só considerar o quadro depois da estabilização se todos os alertas
   // fizerem parte dos achados do episódio descrito.
   return spans.get('ala').every(([s,e])=>r.hits.some(id=>spans.get(id)?.some(([x,y])=>x<=s&&y>=e)))
  })
 }
 return a
}
function faixa(r){
 const format=x=>{
  if(x>=1)return x.toLocaleString('pt-BR')+' ano'+(x===1?'':'s')
  if(Number.isInteger(x*12))return (x*12)+(x*12===1?' mês':' meses')
  const dias=Math.ceil(x*365.25-1e-9)
  return dias+(dias===1?' dia':' dias')
 }
 return (r.min?'A partir de '+format(r.min):'Desde o nascimento')+(r.max>=131?'':' até antes de '+format(r.max))
}
function fonteURL(url,label){
 try{
  const u=new URL(url)
  if(u.protocol!=='https:'||u.username||u.password)return ''
  return '<a target="_blank" rel="noopener noreferrer" href="'+escapar(u.href)+'">'+escapar(label||u.hostname.replace(/^www\./,''))+' ↗</a>'
 }catch{return ''}
}
function comparar(d){
 return d.map(s=>{
  let [name,...disc]=s.split(':')
  return '<div class="item"><strong>'+escapar(name.trim())+'</strong><p>'+escapar(disc.join(':').trim().replace(/^[a-zá-ú]/,l=>l.toUpperCase()).replace(/[.]?$/,'.'))+'</p></div>'
 }).join('')
}
function detalhes(r){
 return '<h4>Perguntas dirigidas</h4><p>'+escapar(r.q)+'</p><h4>Propedêutica sugerida</h4><p>'+escapar(r.test)+'</p>'
}
