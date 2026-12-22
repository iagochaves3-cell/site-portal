(function(root){
'use strict';
const data={
  "schemaVersion": "1.1.0",
  "reviewedAt": "2026-11-28",
  "clinicalDoseChange": false,
  "dimensionalChecks": {
    "nacl09": "0,9 g/100 mL = 900 mg/100 mL = 9 mg/mL; inverso: 9 mg/mL × 100 mL ÷ 1000 = 0,9 g/100 mL",
    "nacl20": "20 g/100 mL = 20000 mg/100 mL = 200 mg/mL; 10 mL × 200 mg/mL = 2000 mg; inverso: 2000 mg ÷ 10 mL = 200 mg/mL",
    "meaning": "Identificação de concentração e conteúdo; não constitui indicação de administração, dose ou diluição."
  },
  "alerts": [
    {
      "id": "ANV-2026-001",
      "product": "Solução de cloreto de sódio 0,9%",
      "activeIngredient": "cloreto de sódio",
      "manufacturer": "Sandom Indústria e Comércio Farmacêutico Ltda.",
      "manufacturerAliases": [
        "Sandom",
        "Sandom Indústria e Comércio Farmacêutico Ltda."
      ],
      "cnpj": "26.439.487/0001-05",
      "concentration": {
        "value": 9,
        "unit": "mg/mL",
        "label": "0,9%"
      },
      "manufacturedFromInclusive": "2025-11-01",
      "lots": null,
      "measure": "Recolhimento e suspensão da fabricação, comercialização, distribuição e uso",
      "reason": "Não conformidade com boas práticas de fabricação",
      "act": "RE 4.622/2026",
      "actDate": "2026-11-24",
      "publishedAt": "2026-11-26",
      "effectiveFrom": "2026-11-26",
      "newsDate": "2026-11-26",
      "action": "Não utilizar produto enquadrado no alerta; segregar estoque e contatar a farmácia para substituição regular.",
      "match": {
        "requireProduct": true,
        "requireConcentration": true,
        "manufacturerOrCnpj": true,
        "manufactureDateGte": "2025-11-01",
        "inclusive": true,
        "requireManufacturer": true,
        "exactLots": [],
        "brandScope": []
      },
      "unknownMetadata": "Conferir fabricante, concentração e data de fabricação. Ausência de dados não confirma nem exclui o enquadramento.",
      "scopeLimit": "Não se aplica automaticamente a outras marcas, concentrações ou fabricação anterior. A ausência de correspondência não certifica regularidade geral.",
      "sourceIds": [
        "F1",
        "RE4622"
      ],
      "sourceUrl": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-determina-apreensao-de-tirzepatida-retatrutida-e-ghk-ku-sem-registro",
      "actUrl": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&codTipo=&cod_menu=1696&cod_modulo=134&desItem=&desItemFim=&numeroAto=00004622&orgao=RE/GGFIS/ANVISA/MS&pesquisa=true&seqAto=000&tipo=RES&valorAno=2026",
      "evidenceStatus": "Comunicado oficial e transcrição normativa AnvisaLegis conferidos",
      "productAliases": [
        "Solução de cloreto de sódio 0,9%",
        "Cloreto de sódio 0,9%",
        "NaCl 0,9%",
        "Soro fisiológico 0,9%"
      ],
      "activeIngredientAliases": [
        "cloreto de sódio",
        "NaCl"
      ]
    },
    {
      "id": "ANV-2026-002",
      "product": "Isofarma — Solução de cloreto de sódio 200 mg/mL",
      "activeIngredient": "cloreto de sódio",
      "brand": "Isofarma",
      "manufacturer": "Halex Istar Indústria Farmacêutica S.A.",
      "manufacturerAliases": [
        "Halex Istar",
        "Halex Istar Indústria Farmacêutica S.A."
      ],
      "cnpj": "01.571.702/0001-98",
      "concentration": {
        "value": 200,
        "unit": "mg/mL",
        "label": "20%"
      },
      "presentation": "Solução para diluição para infusão IV; caixa com 200 ampolas plásticas de 10 mL",
      "ampouleVolumeMl": 10,
      "registration": "1.0311.0159.002-1",
      "lots": [
        "6060169"
      ],
      "lotExpiry": "2028-06-17",
      "measure": "Recolhimento voluntário e suspensão da comercialização, distribuição e uso",
      "reason": "Corpos estranhos marrons suspensos na solução, confirmados por investigação laboratorial",
      "act": "RE 4.622/2026",
      "actDate": "2026-11-24",
      "publishedAt": "2026-11-26",
      "effectiveFrom": "2026-11-26",
      "newsDate": "2026-11-26",
      "action": "Não utilizar o lote 6060169; segregar estoque e contatar a farmácia para substituição regular.",
      "match": {
        "requireProduct": true,
        "requireConcentration": true,
        "manufacturerOrCnpj": true,
        "exactLots": [
          "6060169"
        ],
        "requireManufacturer": true,
        "brandScope": []
      },
      "unknownMetadata": "Conferir marca/fabricante, concentração e lote; dados ausentes mantêm verificação pendente.",
      "scopeLimit": "Não bloquear outros lotes ou o princípio ativo inteiro. 20% é concentrado: os protocolos de diluição existentes permanecem independentes do alerta.",
      "sourceIds": [
        "F1",
        "RE4622"
      ],
      "sourceUrl": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/anvisa-determina-apreensao-de-tirzepatida-retatrutida-e-ghk-ku-sem-registro",
      "actUrl": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&codTipo=&cod_menu=1696&cod_modulo=134&desItem=&desItemFim=&numeroAto=00004622&orgao=RE/GGFIS/ANVISA/MS&pesquisa=true&seqAto=000&tipo=RES&valorAno=2026",
      "evidenceStatus": "Comunicado oficial e transcrição normativa AnvisaLegis conferidos",
      "productAliases": [
        "Isofarma — Solução de cloreto de sódio 200 mg/mL",
        "Isofarma-Solução de Cloreto de Sódio",
        "Cloreto de sódio 20%",
        "Cloreto de sódio 200 mg/mL",
        "NaCl 20%"
      ],
      "activeIngredientAliases": [
        "cloreto de sódio",
        "NaCl"
      ],
      "brandAliases": [
        "Isofarma"
      ]
    }
  ]
};
const byId=Object.fromEntries(data.alerts.map(a=>[a.id,a]));
function datePt(iso){return iso.split('-').reverse().join('/');}
function lines(context,stockNa){
 const a=byId['ANV-2026-001'],b=byId['ANV-2026-002'];
 if(context!=='iv'&&context!=='preparation')return [];
 const result=[
  'Conferência sanitária do produto: se utilizar SF/NaCl '+a.concentration.label+' da Sandom, não usar lotes fabricados desde '+datePt(a.manufacturedFromInclusive)+' (inclusive); segregar e solicitar substituição à farmácia. Fabricante e data não são informados neste cálculo.',
 ];
 if(context==='preparation'&&stockNa===20)result.push(
  'NaCl '+b.concentration.label+' '+b.brand+'/'+b.manufacturerAliases[0]+': não usar o lote '+b.lots[0]+' (ampola de '+b.ampouleVolumeMl+' mL); segregar e solicitar substituição à farmácia. Conferir o lote da apresentação disponível.'
 );
 return result;
}
const api=Object.freeze({data,lines});
if(typeof module==='object'&&module.exports)module.exports=api;
root.HydrationSanitary=api;
})(typeof globalThis==='object'?globalThis:this);
