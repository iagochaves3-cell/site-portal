const $=id=>document.getElementById(id)
const icons={info:'M12 11v6m0-10v.2 M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',file:'M6 3h8l5 5v13H5V3h1m8 0v6h5M9 13h6m-6 4h5',clip:'M8 5H5v16h14V5h-3M9 3h6v4H9zM9 12h6m-6 4h5',pulse:'M2 12h5l3-9 4 18 3-9h5',brain:'M12 4C9 0 5 3 6 6 1 6 2 12 3 12 0 16 4 19 6 18 6 22 11 23 12 19 13 23 18 22 18 18 22 18 24 14 21 12 23 9 21 6 18 6 19 3 15 0 12 4V19M6 6l1 2m11-2-1 2M6 18q0-3 3-3m9 3q0-3-3-3M12 12q-4 0-4-2m4 2q4 0 4-2',reset:'M3 11a9 9 0 1 1 2 7M3 5v6h6',search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0m-2 6 6 6',target:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',chat:'M3 3h18v14H9l-6 5zM8 8h8m-8 4h5',lab:'M8 3h8m-6 0v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3M8 14h8',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2'}
document.querySelectorAll('[data-icon]').forEach(e=>e.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[e.dataset.icon]+'"/></svg>'))
const form=$('caseForm'),val=k=>$(k).value.trim(),num=k=>val(k)?Number(val(k).replace(',','.')):null
const link=i=>fonteURL(fontes[i],nomes[i])
function popup(html){$('content').innerHTML=html;$('modal').showModal();$('modal').scrollTop=0}
$('help').onclick=()=>popup('<h3>Como funciona</h3><p>O site compara o texto com '+regras.length.toLocaleString('pt-BR')+' padrões clínicos por regras locais. A combinação de achados e a gravidade orientam a ordem de revisão. Não estima probabilidades. A idade ajusta a elegibilidade. Peso, sexo, FC e FR são dados de contexto, sem pontuação automática. Registre taquipneia no exame se presente. Temperatura e SpO₂ têm alertas próprios.</p><h4>Como melhorar a leitura</h4><p>Use frases curtas. Separe os sintomas negados por ponto e confira os achados reconhecidos. Sinônimos, negações, cronologia e antecedentes podem ser interpretados incorretamente. Atenção a limites de idade em dias. A triagem é incompleta e a ausência de alerta não exclui gravidade.</p><h4>Acervo clínico</h4><p>Consulte os padrões, suas fontes e os grupos de achados. As fichas do tratado, os sinais semiológicos e os títulos de catálogos são material de consulta. A inclusão no índice não valida uma hipótese. Confira as faixas etárias e a aplicabilidade das fontes antes da decisão.</p><h4>Limites</h4><p>Sem validação clínica prospectiva. O site não substitui o exame presencial, a avaliação de gravidade ou a decisão médica.</p>')
let disabled=new Set()
function read(){
 let age=num('age')===null?NaN:num('age')/[1,12,365.25][$('unit').selectedIndex]
 let {ids,spans}=examinar(['chief','historyText','exam','more'].map(val).concat(respostas.textos()).join('\n'))
 if(num('temp')>=38&&!ids.includes('feb'))ids.push('feb')
 let a=avaliar(ids.filter(id=>!disabled.has(id)),age,num('sat'),num('temp'),spans)
 return {...a,ids,age}
}
function refresh(){
 disabled.clear()
 for(let e of form.querySelectorAll('input,textarea'))e.setCustomValidity('')
 $('blank').hidden=false;$('out').hidden=true;$('out').replaceChildren();$('status').textContent='Aguardando dados'
 let {risk}=read();$('risk').hidden=!risk.length;$('risk').textContent=risk.join(' ')
}
form.oninput=refresh
function reset(){respostas.limpar();form.reset();$('vitals').open=false;refresh();$('age').focus()}
function changed(){return respostas.temDados()||['age','weight','chief','historyText','exam','temp','sat','fc','fr','more','sex'].some(val)}
function replace(fn){if(!changed())return fn();popup('<h3>Descartar os dados deste caso?</h3><p>Os campos preenchidos serão apagados.</p><div class="bar"><button onclick="this.closest(\'dialog\').close()">Cancelar</button><button class="primary" id="yes">Continuar</button></div>');$('yes').onclick=()=>{$('modal').close();fn()}}
$('clear').onclick=()=>replace(reset)
$('example').onclick=()=>replace(()=>{
popup('<h3>Casos simulados</h3>'+['Lactente · Tosse e chiado','Escolar · Dor de garganta','Adulto · Dor torácica'].map((s,i)=>'<button style="width:100%;margin-top:12px" data-case="'+i+'">'+s+'</button>').join(''))
document.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>{
let i=+b.dataset.case;reset();$('unit').selectedIndex=i?0:1
let row=[[7,'8,2','Tosse e chiado','Coriza há 3 dias. Primeiro episódio de sibilância, mamadas reduzidas.','Taquipneia, tiragem leve, sibilos difusos. Sem assimetria.',37.6,96],[8,26,'Odinofagia e febre','Início há 48 horas. Nega tosse e coriza.','Exsudato tonsilar e linfonodos cervicais anteriores dolorosos.',38.7,98],[56,78,'Dor torácica em aperto','Início há 40 minutos, irradiação para braço esquerdo.','Sudorese fria. Ausculta pulmonar sem alterações.',36.6,97]][i]
;['age','weight','chief','historyText','exam','temp','sat'].forEach((k,j)=>$(k).value=row[j]);$('modal').close();$('vitals').open=true;refresh()
})})
function dirigidas(r){
 return respostas.bloco([r.i],true)+'<h4>Propedêutica sugerida</h4><p>'+escapar(r.test)+'</p>'
}
function render(){
 const {risk,ranked,stop,ids,age}=read(),r=ranked[0],labels=keys=>keys.map(id=>rotulos.get(id)).join(', ')
 const urgente=stop||r?.urgent
 let html=risk.length?'<div class="warn">'+escapar(risk.join(' '))+'</div>':''
 html+='<p class="small" style="margin:0 0 12px">'+num('age')+' '+escapar(val('unit').toLowerCase())+' · '+num('weight').toLocaleString('pt-BR')+' kg'+(val('sex')?' · '+escapar(val('sex')):'')+'</p>'
 if(urgente)html+='<h3>Avaliação prioritária</h3><p>Verificar estabilidade e sinais de alarme imediatamente. Não adiar a assistência para completar a análise.</p>'
 if(r&&(!stop||r.urgent)){
  const diffs=r.diff.slice()
  for(const alt of ranked.slice(1,3).reverse())if(!diffs.some(d=>normalizar(d.split(':')[0]).startsWith(normalizar(alt.nome.split(' ')[0]))))diffs.unshift(alt.nome+': também compatível com '+labels(alt.hits).toLowerCase())
  html+='<div class="lead"><small>'+(urgente?'Hipótese prioritária a excluir':'Hipótese principal para revisão')+'</small><h3>'+escapar(r.nome)+'</h3><p>'+escapar(r.why)+'</p><p class="small">Achados usados · '+escapar(labels(r.hits))+'</p></div><h4>Diagnósticos diferenciais</h4>'+comparar(diffs.slice(0,5))+dirigidas(r)
 }else{
  if(!stop)html+='<h3>Dados insuficientes para hierarquizar</h3><p>Detalhe início, evolução, localização e achados objetivos. O acervo pode não abranger a apresentação descrita.</p>'
  if(stop&&r){
   html+='<h4>Excluir primeiro as causas graves</h4>'+comparar(r.diff)+dirigidas(r)
   html+='<div class="lead"><small>Somente após estabilização e exclusão de causas graves</small><h3>'+escapar(r.nome)+'</h3><p>'+escapar(r.why)+'</p><p>Esse padrão não explica necessariamente os sinais de alarme.</p></div>'
  }
  const possible=regras.filter(x=>age>=x.min&&age<x.max).map(x=>({x,c:x.groups.filter(g=>g.some(id=>ids.includes(id)&&!disabled.has(id))).length})).filter(y=>y.c>0).sort((a,b)=>b.c-a.c||b.c/b.x.groups.length-a.c/a.x.groups.length).slice(0,3)
  if(!r)html+=respostas.bloco(possible.map(({x})=>regras.indexOf(x)))
 }
 html+='<h4>Achados reconhecidos</h4><p class="small">Toque para corrigir um achado. Para acrescentar dados, edite o caso e analise novamente.</p><div class="chips">'+(ids.length?ids.map(id=>'<button data-key="'+id+'" aria-pressed="'+!disabled.has(id)+'">'+escapar(rotulos.get(id))+(disabled.has(id)?' +':' ×')+'</button>').join(''):'Nenhum termo identificado.')+'</div><h4>Referências de apoio</h4>'
 if(stop||!r)html+=link(age<.25&&ids.includes('feb')?0:9)
 if(r)html+=link(r.ref)
 html+='<p class="small">Confira a população da fonte. A ordem das hipóteses considera gravidade e correspondência textual. Sem validação prospectiva.</p><div class="bar"><button id="edit">Complementar caso</button><button id="print">Imprimir</button></div>'
 $('status').textContent=urgente?'Prioridade':r?'Para revisão':'Incompleto';$('blank').hidden=true;$('out').hidden=false;$('out').innerHTML=html
 respostas.vincular($('out'),form)
 $('risk').hidden=!risk.length;$('risk').textContent=risk.join(' ')
 $('edit').onclick=()=>{$('vitals').open=true;$('more').focus()};$('print').onclick=()=>{if(respostas.pendente())render();print()}
 document.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>{let k=b.dataset.key;if(k==='feb'&&num('temp')>=38){popup('<p>Corrija a temperatura informada para retirar este achado.</p>');return}if(disabled.has(k))disabled.delete(k);else disabled.add(k);render()})
}
if(typeof window!=='undefined')window.addEventListener('beforeprint',()=>{
 if(!$('out').hidden&&respostas.pendente())render()
})
form.onsubmit=e=>{
 e.preventDefault()
 for(let [k,min,max] of [['age',0,130*[1,12,365.25][$('unit').selectedIndex]],['weight',.1,650],['temp',20,46],['sat',0,100],['fr',0,250],['fc',0,400],['chief'],['historyText'],['exam']]){
 if(min===undefined?!val(k):val(k)&&(!/^\d+(?:[.,]\d+)?$/.test(val(k))||num(k)<min||num(k)>max)){
 if(['temp','sat','fr','fc'].includes(k))$('vitals').open=true;$(k).setCustomValidity(min===undefined?'Descreva o achado.':'Confira o valor e a unidade.');$(k).reportValidity();return
 }}
 render();$('result').scrollIntoView({block:'start'})
}
