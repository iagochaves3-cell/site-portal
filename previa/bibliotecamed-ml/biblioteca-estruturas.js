/* Projeção estrutural independente de cores, vinculada a IDs públicos Canva.
   Nenhum nó clínico é removido, recriado ou reordenado. */
(()=>{
 const raiz=document.documentElement,key='biblioteca.estrutura.canva.v1:'+location.hostname;
 const PROJ={"prof-01":["dashboard","dashboard"],"prof-02":["minimal","minimal"],"prof-08":["scientific","scientific"],"prof-19":["editorial","editorial"],"prof-21":["rich","rich"],"prof-27":["texture","texture"]};
 let previous=null,passo='b';
 try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&typeof saved.design==='string'){previous=saved.design;passo=saved.passo==='a'?'a':'b';}}catch{}
 function sync(){
  const id=raiz.getAttribute('data-ivac-design');
  const modelo=(window.__ivacAparencia?.modelos||[]).find(x=>x.id===id);
  if(!modelo){
   raiz.removeAttribute('data-prof-familia');raiz.removeAttribute('data-prof-geometria');raiz.removeAttribute('data-biblioteca-estrutura');raiz.removeAttribute('data-biblioteca-passo');raiz.removeAttribute('data-ivac-fundo');
   raiz.style.removeProperty('--biblioteca-fonte-titulo');previous=null;passo='b';return;
  }
  // Cada novo desenho muda a estrutura. O alternador de cabeçalho (desktop)
  // e de grade do paciente (mobile) impede variação puramente cromática.
  if(id!==previous){passo=passo==='a'?'b':'a';previous=id;
   try{localStorage.setItem(key,JSON.stringify({design:id,passo}));}catch{}
  }
  raiz.setAttribute('data-biblioteca-estrutura',modelo.layout);
  const perfil=PROJ[modelo.layout];if(perfil){raiz.dataset.profFamilia=perfil[0];raiz.dataset.profGeometria=perfil[1]}
  raiz.setAttribute('data-biblioteca-passo',passo);
  raiz.setAttribute('data-ivac-fundo',modelo.fundo);
  raiz.style.setProperty('--biblioteca-fonte-titulo',modelo.fonteTitulo);
 }
 function wireToolbar(){
  const host=document.querySelector('ivac-aparencia'),shadow=host?.shadowRoot;if(!shadow||shadow.querySelector('#biblioteca-toolbar-legivel'))return;
  const st=document.createElement('style');st.id='biblioteca-toolbar-legivel';st.textContent='.barra{opacity:1!important;background:#26333c!important;color:#fff!important;backdrop-filter:none!important}.barra>button{color:#fff!important}.barra>button:focus-visible{outline:2px solid #fff!important;outline-offset:1px}';shadow.append(st);
 }
 window.addEventListener('ivac-aparencia',()=>{sync();wireToolbar()});
 window.addEventListener('DOMContentLoaded',()=>{sync();wireToolbar()},{once:true});
 new MutationObserver(sync).observe(raiz,{attributes:true,attributeFilter:['data-ivac-design']});
 window.__bibliotecaEstruturas=Object.freeze({
  get familias(){return [...new Set((window.__ivacAparencia?.modelos||[]).map(x=>x.layout))];},
  estruturaAtual:()=>raiz.getAttribute('data-biblioteca-estrutura')
 });
 if(document.body)new MutationObserver(wireToolbar).observe(document.body,{childList:true,subtree:true});
 sync();wireToolbar();
})();
