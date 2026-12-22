// Respostas do caso atual. A chave usa o padrão e a posição, nunca a ordem do resultado.
const respostas = (() => {
 const valores = new Map()
 const opcoes = {sim:'Sim',nao:'Não',incerto:'Não informado / Não sabe'}
 let alterado = false

 function separar(i) {
  const partes = regras[i].q.split('?')
  const nota = partes.pop().trim()
  const itens = partes.map((texto,j)=>{
   const pergunta = texto.trim() + '?'
   const frase = normalizar(pergunta)
   const aberta = /\b(qual|quais|quando|onde|quem|quant[oa]s?|como|por que)\b|^(?:(?:com|a|de|em|o) )?que\b/.test(frase)
     || /^(?:ocorre|ocorreu|comecou|e|foi|sao|eram|acontece|predominaram)\b.*\bou\b/.test(frase)
     || /\b(?:antes ou depois|continua ou episodica|em horas ou dias|na base ossea ou nos ligamentos|se restringe a|antecederam ou|automatico ou precedido)\b/.test(frase)
   return {id:i+'-'+j,pergunta,aberta}
  })
  return {itens,nota}
 }

 function resumo({opcao,texto}) {
  return [opcoes[opcao],texto.trim()].filter(Boolean).join(' · ') || 'Sem resposta'
 }
 function campo({id,pergunta,aberta}) {
  const a = valores.get(id) || {opcao:'',texto:''}
  const botoes = (aberta ? ['incerto'] : ['sim','nao','incerto']).map(k=>
   '<button type="button" data-opcao="'+k+'" aria-pressed="'+(a.opcao===k)+'">'+opcoes[k]+'</button>'
  ).join('')
  const dica = aberta ? 'Digite a resposta' : 'Especifique o que ocorreu'
  const entrada = '<input id="resp-'+id+'" type="text" autocomplete="off" spellcheck="false" maxlength="500" aria-labelledby="pergunta-'+id+'" placeholder="'+dica+'" value="'+escapar(a.texto)+'"'+(!aberta&&a.opcao!=='sim'?' hidden':'')+'>'
  return '<div class="pergunta" data-pergunta="'+id+'" role="group" aria-labelledby="pergunta-'+id+'">'+
   '<div id="pergunta-'+id+'" class="enunciado">'+escapar(pergunta)+'</div>'+
   '<div class="escolhas'+(aberta?' aberta':'')+'">'+(aberta?entrada+botoes:botoes+entrada)+'</div>'+
   '<div class="resposta-impressa">'+escapar(resumo(a))+'</div></div>'
 }

 function bloco(indices,dirigidas=false) {
  const atuais = new Set()
  const grupos = indices.map(i=>{
   const {itens,nota} = separar(i)
   itens.forEach(q=>atuais.add(q.id))
   return itens.map(campo).join('')+(nota?'<p class="nota-pergunta">'+escapar(nota)+'</p>':'')
  }).join('')
  const anteriores = [...valores.values()].filter(a=>!atuais.has(a.id))
  if(!grupos&&!anteriores.length)return ''
  let html = '<section class="perguntas">'
  if(grupos)html+='<h4>'+(dirigidas?'Perguntas dirigidas':'Perguntas para esclarecer')+'</h4>'+grupos
  if(anteriores.length)html+='<h4>Respostas anteriores deste caso</h4>'+anteriores.map(campo).join('')
  return html+'<div class="acoes-respostas"><p class="small">Somente o texto digitado complementa a análise. As marcações ficam registradas no caso e na impressão.</p>'+
   '<button type="button" id="reanalisar">Reanalisar com respostas</button>'+
   '<span class="small" id="andamento-respostas" role="status"></span></div></section>'
 }

 function vincular(out,form) {
  alterado=false
  const acao=out.querySelector('#reanalisar')
  if(!acao)return
  const estado=out.querySelector('#andamento-respostas')
  function indicar(){
   const n=valores.size
   estado.textContent=alterado?'Aguardando reanálise':n?n+(n===1?' resposta registrada':' respostas registradas'):''
  }
  indicar()
  acao.onclick=()=>form.requestSubmit()
  for(const grupo of out.querySelectorAll('[data-pergunta]')){
   const id=grupo.dataset.pergunta
   const [i,j]=id.split('-').map(Number)
   const q=separar(i).itens[j]
   const entrada=grupo.querySelector('input')
   const botoes=grupo.querySelectorAll('[data-opcao]')
   const impresso=grupo.querySelector('.resposta-impressa')
   function salvar(opcao){
    const texto=entrada.value
    const a={...q,opcao,texto}
    if(opcao||texto.trim())valores.set(id,a)
    else valores.delete(id)
    for(const b of botoes)b.setAttribute('aria-pressed',String(b.dataset.opcao===opcao))
    impresso.textContent=resumo(a)
    alterado=true
    indicar()
   }
   for(const b of botoes)b.onclick=()=>{
    const opcao=valores.get(id)?.opcao===b.dataset.opcao?'':b.dataset.opcao
    if(opcao!=='sim')entrada.value=''
    entrada.hidden=!q.aberta&&opcao!=='sim'
    salvar(opcao)
    if(opcao==='sim')entrada.focus()
   }
   entrada.oninput=()=>salvar(q.aberta?'':'sim')
   entrada.onkeydown=e=>{
    if(e.key==='Enter'&&!e.isComposing){e.preventDefault();form.requestSubmit()}
   }
  }
 }

 // Não repassar a pergunta, o nome da opção ou uma lista de alternativas
 // ao reconhecimento de achados. Separar respostas evita propagar negações.
 function textos(){
  return [...valores.values()].filter(a=>a.opcao!=='incerto'&&a.opcao!=='nao')
   .map(a=>a.texto.trim()).filter(Boolean)
 }
 function limpar(){valores.clear();alterado=false}
 return {bloco,vincular,limpar,textos,separar,pendente:()=>alterado,temDados:()=>valores.size>0}
})()
