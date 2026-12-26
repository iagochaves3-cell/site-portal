/* Fonte e cálculo independentes do cadastro bruto. Não emitir prescrição nem fundir esquemas. */
(function(root){
  'use strict';
  const CONST='mon-240-1-lactulose-constipacao-intestinal-funcional-vo', HE='mon-240-2-lactulose-encefalopatia-hepatica-vo';
  const fontes={
    bula:{nome:'Bula profissional Lactulona / Lactulona Kids',url:'https://daiichisankyo.com.br/wp-content/uploads/2024/11/Lactulona-KIDS-bula-HCP.pdf#page=7',local:'§ 8, p. 7'},
    sbp:{nome:'Sociedade Brasileira de Pediatria — Constipação intestinal (2024)',url:'https://www.sbp.com.br/fileadmin/user_upload/24448f-GPO-Constipacao_intestinal.pdf#page=6',local:'p. 6, tratamento de manutenção'},
    acervo:{nome:'Planilha ANVISA oficial corrigida 22/12/2026',local:'Catálogo ANVISA Completo (555), linha 318, coluna G; Monografias Pediátricas (555), linha 318, coluna F'}
  };
  function calculo(id,idade,peso,fonte,fracoes){
    if(id!==CONST||idade===''||idade==null||!Number.isFinite(Number(idade))||Number(idade)<1||Number(idade)>=216)return null;
    let min,max,n;const m=Number(idade),w=Number(peso);
    if(fonte==='bula'){
      if(m<12){min=5;max=5;}else if(m<72){min=5;max=10;}else if(m<156){min=10;max=15;}else {min=15;max=30;}
      n=1;
    }else if(fonte==='sbp'){
      if(!Number.isFinite(w)||w<=0||![1,2].includes(fracoes))return null;
      min=w;max=3*w;n=fracoes;
    }else return null;
    const C=667;
    const r={fonte,idade:m,peso:w,mgPorMl:C,tomadas:n,intervalo:n===1?'24/24 h':'12/12 h',diaMl:[min,max],diaMg:[min*C,max*C],doseMl:[min/n,max/n],doseMg:[min*C/n,max*C/n]};
    for(let i=0;i<2;i++)if(Math.abs(r.doseMl[i]*C-r.doseMg[i])>1e-8 || Math.abs(r.doseMl[i]*n-r.diaMl[i])>1e-8)throw new Error('Falha dimensional');
    return r;
  }
  const api=Object.freeze({CONST,HE,fontes,calculo});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ReceitaLactulose=api;
})(typeof window==='undefined'?globalThis:window);
