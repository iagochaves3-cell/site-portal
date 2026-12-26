/* Visual-only structural families. The report DOM and all clinical functions stay intact. */
(()=>{
 const root=document.documentElement,key='relatorios.estrutura.profissional.v1:'+location.hostname;
 const familias=['arquitetura-grid','resort-editorial','performance-gradient','contabilidade-noir','portfolio-noir','atelier-creme','editorial-fotografico','tech-console','luxo-botanico','branding-monocromatico','galeria-assimetrica','caqui-modular','equilibrio-suave','mentoria-indice','estudio-arquitetura','marketing-bento','academia-power','elegancia-rose','comunicacao-friendly','marfim-tipografico','portfolio-contrastado','ilustracao-swiss','tech-varejo','boutique-verde','profissional-bold','arte-azul-marfim','menu-gastronomia'];
 let last=null,active=null;
 try {const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved&&familias.includes(saved.familia)){last=saved.design;active=saved.familia;}}catch{}
 const save=()=>{try{localStorage.setItem(key,JSON.stringify({design:last,familia:active}))}catch{}};
 function sync(){
  const id=root.getAttribute('data-ivac-design');
  if(!id){root.removeAttribute('data-relatorios-estrutura');last=null;active=null;save();return}
  const i=window.__ivacAparencia?.modelos.findIndex(x=>x.id===id)??-1;if(i<0)return;
  if(id!==last||!active){let idx=i%familias.length;if(familias[idx]===active)idx=(idx+1)%familias.length;last=id;active=familias[idx];save()}
  root.setAttribute('data-relatorios-estrutura',active);
 }
 function wire(){
  const shadow=document.querySelector('ivac-aparencia')?.shadowRoot;
  if(!shadow||shadow.querySelector('.relatorio-familias'))return;
  const sheet=new CSSStyleSheet();
  sheet.replaceSync('.barra{opacity:1!important;background:#26333c!important;color:#fff!important;backdrop-filter:none!important}.barra>button{color:#fff!important}.barra>button:focus-visible{outline:2px solid #fff!important}.relatorio-familias{border:1px solid #8998a4;border-radius:7px;background:#fff;color:#14202b;padding:8px;margin:8px 0}.relatorio-familias>div{display:grid;grid-template-columns:1fr 1fr;gap:6px}.relatorio-familias button{min-height:38px;color:#14202b;background:#f3f6f9;border:1px solid #8595a5;text-align:left;padding:6px;border-radius:6px}');
  shadow.adoptedStyleSheets=[...shadow.adoptedStyleSheets,sheet];
  // Keep both axes independent even in their optional popovers.
  function swap(selector,text,fn){const old=shadow.querySelector(selector);if(!old)return;const b=old.cloneNode(false);b.textContent=text;old.replaceWith(b);b.addEventListener('click',fn)}
  swap('.surpresa','Sortear somente as cores',()=>{const p=[...shadow.querySelectorAll('.cores button[data-i]')].filter(b=>b.getAttribute('aria-pressed')!=='true');if(p.length)p[Math.floor(Math.random()*p.length)].click()});
  swap('.sorteio','Sortear somente o design',()=>shadow.querySelector('.sodesign')?.click());
  const list=shadow.querySelector('#pd');if(!list)return;
  const box=document.createElement('details');box.className='relatorio-familias';const label=document.createElement('summary');label.textContent='27 famílias estruturais profissionais';box.append(label);
  const grid=document.createElement('div');
  familias.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.textContent=name.split('-').map(s=>s[0].toUpperCase()+s.slice(1)).join(' ');
   b.addEventListener('click',()=>{const m=window.__ivacAparencia.modelos[i];if(!m)return;last=m.id;active=name;save();window.__ivacAparencia.escolher(m.id);sync();try{list.hidePopover()}catch{}});grid.append(b)});
  box.append(grid);list.insertBefore(box,list.querySelector('ul'));
 }
 window.__relatoriosEstruturas=Object.freeze({familias:[...familias],estruturaAtual:()=>root.getAttribute('data-relatorios-estrutura')});
 window.addEventListener('ivac-aparencia',()=>{sync();wire()});
 window.addEventListener('DOMContentLoaded',()=>{sync();wire()},{once:true});
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-ivac-design']});
 sync();wire();
})();
