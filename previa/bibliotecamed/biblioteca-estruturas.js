/* Biblioteca Medicamentosa — Novo design com a coleção vigente do Canva (23/12/2026, aditiva).
    42 referências do Canva (saúde + apresentações profissionais) + 4 designs da conta.
   Novo design = estrutura + fundo + tipografia; Novo tema = só cores; claro/escuro não mexe na estrutura.
   Só atributos e CSS: nenhum nó clínico é criado, removido ou reordenado. Voltar ao original remove tudo. */
(()=>{
 const raiz=document.documentElement;
 const MAPA={"canva-EAG3y_Q6AEY":["canva-layout-triptico","clin-painel"],"canva-EAHPa2NaLoU":["canva-layout-formulario-faixa","clin-onda"],"canva-EAHFsGqVuzg":["canva-layout-ficha-dupla","clin-editorial"],"canva-EAHSr2ma8Y4":["canva-layout-rail-contexto","clin-textura"],"canva-EAHIOoGmhYs":["canva-layout-rail-contexto-longo","clin-orbes"],"canva-EAG-Ya27mZM":["canva-layout-rail-seletor","clin-painel"],"canva-EAHBtxKWoTI":["canva-layout-rail-resultado","clin-editorial"],"canva-EAHA0MX1AGs":["canva-layout-catalogo-largo","clin-cruz"],"canva-EAHJ6sDn53Q":["canva-layout-contexto-largo","clin-cientifico"],"canva-EAG0lKykxds":["canva-layout-intro-editorial-amplo","clin-estetoscopio"],"canva-EAG_sUsS6B0":["canva-layout-workspace-referencia","clin-pulso"],"canva-EAG8OPUL_pc":["canva-layout-resultado-vertical","clin-onda"],"canva-EAHOh7QcD6Q":["canva-layout-catalogo-siderail","clin-orbes"],"canva-EAHZFrTctfU":["canva-layout-bloco-contexto","clin-painel"],"canva-EAHGzvU35Pg":["canva-layout-resultado-persistente","clin-estetoscopio"],"canva-EAHFBXgWcD0":["canva-layout-opcao-rail-amplo","clin-pulso"],"canva-EAG9bm4f5oM":["canva-layout-painel-quadrantes","clin-orbes"],"canva-EAG0Elu351A":["canva-layout-relatorio-apoio","clin-editorial"],"canva-EAG1TeLjzNM":["canva-layout-resultado-duplo","clin-estetoscopio"],"canva-EAHFnrhUlbs":["canva-layout-conclusao-ampla","clin-pulso"],"canva-EAGpC0Bne6Y":["canva-layout-contexto-tres","clin-textura"],"canva-EAGEF6qCAQM":["canva-layout-contexto-siderail","clin-painel"],"canva-EAHLwuT-Le4":["canva-layout-entrada-maxima","clin-orbes"],"canva-EAHQWti_TKY":["canva-layout-ficha-dupla","clin-grade"],"canva-EAHNX5Zday4":["canva-layout-rail-resultado","clin-cientifico"],"canva-EAHNzhgR3xQ":["canva-layout-resultado-vertical","clin-grade"],"canva-EAG1quLtr8c":["canva-layout-intro-contexto-par","clin-orbes"],"canva-EAHBjzYCDb4":["canva-layout-formulario-faixa","clin-painel"],"canva-EAG73U7UHDc":["canva-layout-catalogo-largo","clin-arco"],"canva-EAGumw_v_CU":["canva-layout-contexto-largo","clin-grade"],"canva-EAG2HqgKuIM":["canva-layout-workspace-referencia","clin-cruz"],"canva-EAHUh_rP8q4":["canva-layout-catalogo-siderail","clin-arco"],"canva-EAFbWcD5qZQ":["canva-layout-intro-contexto-par","clin-grade"],"canva-EAGzadbxooM":["canva-layout-quatro-estacoes","clin-arco"],"canva-EAHKXlQWWlg":["canva-layout-bento-perimetro","clin-grade"],"canva-EAEbaOSGN8E":["canva-layout-bento-assimetrico","clin-editorial"],"canva-EAHMuu_eo2A":["canva-layout-intro-contexto-par","clin-painel"],"canva-EAHIKEtFhd0":["canva-layout-contexto-largo","clin-cientifico"],"canva-EAG6iFbgj_g":["canva-layout-workspace-referencia","clin-grade"],"canva-EAG3J_M-f10":["canva-layout-bento-assimetrico","clin-editorial"],"canva-EAG6E9_qlU4":["canva-layout-catalogo-tres","clin-cientifico"],"canva-EAFCIe0t_g0":["canva-layout-titular-contexto","clin-grade"]};
 const PESSOAIS=['canva-soberania','canva-notebook','canva-dossie','canva-planilha'];
 function marca(liga){
  const b=document.body;if(!b)return;
  const alvos=[[b.querySelector(':scope>header'),'intro'],[b.querySelector(':scope>main>section:nth-of-type(1)'),'context'],[b.querySelector(':scope>main>section:nth-of-type(2)'),'options'],[b.querySelector(':scope>main>#detalhe'),'result'],[b.querySelector(':scope>footer'),'support']];
  for(const [el,nome] of alvos){if(!el)continue;if(liga){el.setAttribute('data-ivac-bloco',nome);el.setAttribute('data-ivac-superficie','opaca');}else{el.removeAttribute('data-ivac-bloco');el.removeAttribute('data-ivac-superficie');}}
  b.querySelectorAll(':scope>header>h1,:scope>main>section>h2').forEach(h=>{if(liga)h.setAttribute('data-ivac-tipo','titulo');else h.removeAttribute('data-ivac-tipo');});
 }
 function sync(){
  const id=raiz.getAttribute('data-ivac-design'),m=id&&MAPA[id];
  if(m){raiz.setAttribute('data-ivac-canva-layout',m[0]);raiz.setAttribute('data-ivac-fundo',m[1]);marca(true);}
  else{raiz.removeAttribute('data-ivac-canva-layout');raiz.removeAttribute('data-ivac-fundo');marca(false);}
  if(id&&PESSOAIS.includes(id))raiz.setAttribute('data-biblioteca-estrutura',id);else raiz.removeAttribute('data-biblioteca-estrutura');
 }
 function wireToolbar(){
  const host=document.querySelector('ivac-aparencia'),shadow=host?.shadowRoot;if(!shadow||shadow.querySelector('#biblioteca-toolbar-legivel'))return;
  const st=document.createElement('style');st.id='biblioteca-toolbar-legivel';st.textContent='.barra{opacity:1!important;background:#26333c!important;color:#fff!important;backdrop-filter:none!important}.barra>button{color:#fff!important}.barra>button:focus-visible{outline:2px solid #fff!important;outline-offset:1px}';shadow.append(st);
  const surprise=shadow.querySelector('.surpresa');if(surprise){const b=surprise.cloneNode(false);b.textContent='Sortear somente as cores';surprise.replaceWith(b);b.addEventListener('click',()=>{const palette=[...shadow.querySelectorAll('.cores button[data-i]')];const p=palette.filter(x=>x.getAttribute('aria-pressed')!=='true');if(p.length)p[Math.floor(Math.random()*p.length)].click();});}
  const list=shadow.querySelector('#pd');
  if(list){const nota=document.createElement('p');nota.style.cssText='margin:6px 0 8px;font-size:12.5px;line-height:1.4';nota.textContent='Coleção do piloto: 42 referências do Canva de saúde e apresentações profissionais, mais 4 designs da conta. Cada design muda estrutura, fundo e letras; o Novo tema muda só as cores.';list.insertBefore(nota,list.querySelector('ul'));}
  const mix=shadow.querySelector('.sorteio');if(mix){const b=mix.cloneNode(false);b.textContent='Sortear somente o design';mix.replaceWith(b);b.addEventListener('click',()=>shadow.querySelector('.sodesign')?.click());}
 }
 window.addEventListener('ivac-aparencia',()=>{sync();wireToolbar()});
 window.addEventListener('DOMContentLoaded',()=>{sync();wireToolbar()},{once:true});
 new MutationObserver(sync).observe(raiz,{attributes:true,attributeFilter:['data-ivac-design']});
 window.__bibliotecaEstruturas=Object.freeze({total:Object.keys(MAPA).length+PESSOAIS.length,layoutAtual:()=>raiz.getAttribute('data-ivac-canva-layout'),fundoAtual:()=>raiz.getAttribute('data-ivac-fundo'),estruturaAtual:()=>raiz.getAttribute('data-biblioteca-estrutura')});
 if(document.body)new MutationObserver(wireToolbar).observe(document.body,{childList:true,subtree:true});
 sync();wireToolbar();
})();
