/* Biblioteca Medicamentosa — estruturas da coleção vigente do Canva (23/12/2026).
   Cada design do Canva do titular vira uma ESTRUTURA (geometria e organização); o Novo tema só troca cores.
   Nenhum nó clínico é removido, recriado ou reordenado no DOM: só atributos e CSS. */
(()=>{
 const raiz=document.documentElement,key='biblioteca.estrutura.canva.v1:'+location.hostname;
 const familias=['canva-soberania','canva-notebook','canva-dossie','canva-planilha'];
 const nomes={'canva-soberania':'Centro de Comando · Projeto Canva Soberania','canva-notebook':'Notebook Unificado · index-oficial-25-notebooks','canva-dossie':'Dossiê Técnico · Folha de Parada Dossiê Integral','canva-planilha':'Planilha de Dados · Orquestrador SiteGPT + GitHub'};
 function sync(){
  const id=raiz.getAttribute('data-ivac-design');
  if(!id||!familias.includes(id)){raiz.removeAttribute('data-biblioteca-estrutura');return;}
  raiz.setAttribute('data-biblioteca-estrutura',id);
  try{localStorage.setItem(key,id);}catch{}
 }
 function wireToolbar(){
  const host=document.querySelector('ivac-aparencia'),shadow=host?.shadowRoot;if(!shadow||shadow.querySelector('#biblioteca-toolbar-legivel'))return;
  const st=document.createElement('style');st.id='biblioteca-toolbar-legivel';st.textContent='.barra{opacity:1!important;background:#26333c!important;color:#fff!important;backdrop-filter:none!important}.barra>button{color:#fff!important}.barra>button:focus-visible{outline:2px solid #fff!important;outline-offset:1px}';shadow.append(st);
  const surprise=shadow.querySelector('.surpresa');if(surprise){const b=surprise.cloneNode(false);b.textContent='Sortear somente as cores';surprise.replaceWith(b);b.addEventListener('click',()=>{const palette=[...shadow.querySelectorAll('.cores button[data-i]')];const p=palette.filter(x=>x.getAttribute('aria-pressed')!=='true');if(p.length)p[Math.floor(Math.random()*p.length)].click();});}
  const list=shadow.querySelector('#pd');
  if(list){const nota=document.createElement('p');nota.style.cssText='margin:6px 0 8px;font-size:12.5px;line-height:1.4';nota.textContent='Coleção vigente: 4 designs do Canva do titular. Cada design muda a estrutura da página; o Novo tema muda só as cores.';list.insertBefore(nota,list.querySelector('ul'));}
  const mix=shadow.querySelector('.sorteio');if(mix){const b=mix.cloneNode(false);b.textContent='Sortear somente o design';mix.replaceWith(b);b.addEventListener('click',()=>shadow.querySelector('.sodesign')?.click());}
 }
 window.addEventListener('ivac-aparencia',()=>{sync();wireToolbar()});
 window.addEventListener('DOMContentLoaded',()=>{sync();wireToolbar()},{once:true});
 new MutationObserver(sync).observe(raiz,{attributes:true,attributeFilter:['data-ivac-design']});
 window.__bibliotecaEstruturas=Object.freeze({familias:[...familias],nomes:{...nomes},estruturaAtual:()=>raiz.getAttribute('data-biblioteca-estrutura')});
 if(document.body)new MutationObserver(wireToolbar).observe(document.body,{childList:true,subtree:true});
 sync();wireToolbar();
})();
