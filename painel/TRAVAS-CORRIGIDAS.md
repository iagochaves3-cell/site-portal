# Travas transformadas em alertas — SiteGPTs (cópias em `build/repo/painel`)

Data: 22/12/2026. Base: `build/auditoria-travas.md` (seções 1–7, 14, 15, 17.2, 17.3).
Somente arquivos locais. Sem rede, sem commit, sem publicação. As pastas originais `/home/user/exp`, `/home/user/work` e `/home/user/build/painel` não foram tocadas (conferido por data de modificação). Antes de editar, conferi por SHA-256 que cada arquivo de `build/repo/painel/<slug>/` era igual ao de `exp/<slug>/source/dist/`. O `index.html` só diferia pela injeção do script de aparência.

## Como ficaram os alertas (padrão comum)

- O cálculo sempre aparece: dose, volume e vazão calculados, também acima do teto e fora da faixa de idade ou peso.
- Há dois níveis:
  - acima do máximo: "acima do teto: X";
  - a partir de 2× o máximo: "CRÍTICO: 0,4 mg/kg/dose = 2,0× o máximo (…)".
- Os tetos adultos por dose viraram só aviso: a tela mostra mg/kg × peso, e não o teto.
- Os alertas aparecem ao lado do resultado, em vermelho (classe `alerta-dose` com `data-ivac-alerta`). Também vão para a linha "Alertas" do `/ivac-aparencia.js`, que é expansível e fica só na tela. A ligação é feita pelo helper `ivacAvisos(chave, lista, item)`, que chama `__ivacAparencia.aviso()` e `limparAviso()`.
- Fora da cópia e da impressão:
  - cada site ganhou `@media print{.alerta-dose,[data-ivac-alerta]{display:none!important}}`;
  - os textos de cópia são montados sem a lista de alertas;
  - na emergencia-uti, o montador de cópia (`bloco`) passou a ignorar `.alerta-dose`.
- As caixas obrigatórias viraram opcionais, com o texto "Assumo a responsabilidade pela validação: …". O conteúdo original da caixa foi mantido depois dos dois-pontos. Elas registram, mas não desativam nenhum botão.
- **API do `ivac-aparencia.js` (conferida):** os níveis aceitos são só `critico`, `teto` e `offlabel`. O nível `aviso` não existe: `registraAviso` devolve `null`.
  - O helper envia primeiro `aviso` e, se for recusado, reenvia como `teto`.
  - Por isso, avisos que não são de teto (idade fora da faixa, condição não confirmada) aparecem na linha "Alertas" com a etiqueta "ACIMA DO MÁXIMO". O texto do alerta continua correto.
  - Sugestão (não feita, por ser arquivo compartilhado fora do escopo): acrescentar `aviso:{rotulo:"ATENÇÃO",cor:"#8a4b00",ordem:1}` em `NIVEIS`. O helper já envia `aviso` primeiro, então passa a usar esse nível sem outra mudança.

---

## 1. posologiapediatrica

Arquivos: `posologiapediatrica/rules.mjs`, `posologiapediatrica/app.mjs`, `posologiapediatrica/style.css`.

| Item | Situação | O que foi feito |
|---|---|---|
| P1 | feito | O paracetamol neonatal (b416-3) é calculado pela regra `para`. As concentrações vêm do rótulo das apresentações vinculadas: p2083 "Solução 100 mg/mL" e p2084, 32 mg/mL, a mesma da b416-1. O título e o contexto da revisão clínica viram alerta. Com p2083, o texto sobre a apresentação também vira alerta. O campo de volume aparece, e a cópia fica liberada. |
| P2 | feito | Os `return err(...)` de idade mínima (para, ibu, lora, oma, pne, gea) viraram alertas, e o cálculo segue. |
| P3 | feito | Dose × vezes acima do teto diário vira alerta de teto ou CRÍTICO. Continua como erro só `low>high` (dado corrompido) e número não finito. |
| P4 | pulado (complex) | Não há regra numérica para a indicação. Seria preciso cadastrar a regra a partir da fonte. |
| P5 | feito | `copy` não depende mais da faixa. O volume medido fora da faixa vira alerta: abaixo da faixa, teto, ou CRÍTICO com mg/kg e múltiplo. A caixa virou "Assumo a responsabilidade pela validação: conferi indicação, frasco, medida e precauções da ficha." e não desativa o botão. Volume não numérico continua sem liberar a cópia. |
| P6 | feito | A regra `gea` (home=false) mostra o botão. "Uso em avaliação assistencial; não vira instrução domiciliar." passou para os alertas. Correção necessária: o texto de cópia de dose única dizia "Repita a cada 0 horas" e passou a dizer "Dose única." |
| P7 | feito | OMA sem gravidade informada copia com "(duração: definir)" e mostra o alerta "Gravidade da otite não informada: duração a definir." |
| P8 | feito | Um segundo antitérmico entra no resumo. A tela mostra o alerta de duplicidade, que fica fora do texto copiado. |

## 2. drogas-cardiopapers

Arquivos: `drogas-cardiopapers/medical.js`, `drogas-cardiopapers/app.js`, `drogas-cardiopapers/styles.css`.

| Item | Situação | O que foi feito |
|---|---|---|
| C1 | feito | `blocked:` passou a `alert:`. Quando falta o dado, vale a faixa mais baixa já existente: midazolam sem idade usa a faixa de <6 meses; milrinona sem IG usa a de prematuro (0,2); dexmedetomidina sem IPM ou com IPM <30 sem usa a de IPM 30 a <37 (0,2–0,8); fenobarbital sem peso ao nascer usa a primeira carga de 10 mg/kg. O alprostadil pediátrico fora de 3–20 kg calcula e mostra alerta. |
| C2 | feito | `valid()` exige só peso >0. A idade fora da faixa da aba, ou não informada, vira alerta abaixo da nota do paciente. Esse alerta fica fora do cabeçalho copiado. |
| C3 | feito | A concentração acima ou abaixo da referência passou para `warnings[]`: teto, ou CRÍTICO a partir de 2×. Continua em `errors` só "volume do medicamento excede o volume final" (manter). |
| C4 | feito | O `Math.min(quantity, capPerHour)` foi retirado, e a vazão real é calculada. A nova função `capAlert()` gera teto ou CRÍTICO em U/kg/h. Os campos de dose e de BIC mostram o alerta, que fica fora da cópia. |
| C5 | feito | O bolus mostra mg/kg × peso, sem `Math.min(cap)`. O piso `minimum` foi mantido. O alerta é "Acima do teto adulto (X)" ou CRÍTICO com mg/kg/dose e múltiplo. |
| C6 | feito (automático) | O "copiar todos" deixa de excluir esses itens, porque não há mais `blocked` nem esses `errors`. |
| Obs. | feito | " — EXCEDE O MÁXIMO ABSOLUTO DO ESQUEMA" e "(limitada pelo máximo absoluto do esquema)" saíram do texto copiado. O aviso ficou só na tela. |

## 3. emergencia-uti (código servido: `emergencia-uti/index.html`)

Arquivo: `emergencia-uti/index.html`. O código compilado é igual ao fonte em `exp/.../source/src`, e a correção foi feita direto no código servido.

| Item | Situação | O que foi feito |
|---|---|---|
| E1 | feito | `doseCalc` devolve lo/hi sem corte. `cap` passou a significar "acima do teto" e traz `alerta`: teto, ou CRÍTICO com mg/kg/dose e múltiplo. `numeroComTeto` não força mais o valor ao teto quando ele está acima, e `gotasTxt` só limita as gotas se a dose estiver dentro do teto. Os rótulos "(teto)" e ", no teto" foram trocados pelo alerta, que fica só na tela, em todas as exibições: carta, via aérea, repertório, posologias, antibióticos, correção eletrolítica, fenitoína e adrenalina IM. |
| E2 | feito | "Dose mínima incompatível com o teto" não zera mais a dose: calcula e alerta. |
| E3 | feito | O propofol é sempre calculado. A nota virou alerta, sem o prefixo "Somente consulta.". Abaixo de 3 anos, com 3 anos, ou abaixo de 18 anos fora de indução, a etiqueta é `offlabel`. Idade não confirmada ou incoerente gera aviso. |
| E4 | feito | Os campos não são mais desativados. Cisatracúrio e propofol calculam preparo e mL/h, e a nota (NOTA_CIS ou propofol) virou alerta, sem "somente consulta" e sem "não calcula preparo, dose ou vazão". A tabela de infusões mostra as vazões. O rótulo "(somente consulta)" saiu da opção. |
| E5 | feito | Propofol acima de 4 mg/kg/h é calculado. O alerta é de teto, ou CRÍTICO a partir de 8 mg/kg/h. |
| E6 | pulado (complex) | Claritromicina: falta a dose `d:{}` da fonte. |
| E7 | feito | Valores por kg sem corte no teto adulto, com o teto como alerta: energias de cardioversão e desfibrilação, alíquota de choque e de soroterapia (1.000 mL), trauma (volume, TXA 1 g, 125 mg/h, SH 250 mL) e metabólicos (insulina 10 U, glicose 250 mL, K 40 mEq). |
| — | fora de escopo | Escores (`acervo/escores/*.mjs`): não tocados. |

## 4. emergencias-e-terapeutica

Arquivo: `emergencias-e-terapeutica/index.html`.

| Item | Situação | O que foi feito |
|---|---|---|
| Detalhe menor (resultado <0,001) | feito | `arredondar()` acrescenta casas, até 12, em vez de devolver nulo. O resultado aparece, por exemplo "0,00005 mL", com um alerta só na tela. "Precisão insuficiente" fica só se nem 12 casas bastarem. |

## 5. vm-ped-e-neo

Arquivos: `vm-ped-e-neo/vm-20261124-vent.js`, `vm-ped-e-neo/vm-20261124-ui.js`, `vm-ped-e-neo/vm-20261124-ui.css`.

| Item | Situação | O que foi feito |
|---|---|---|
| Condição de validade obrigatória | feito | Não há mais `throw`. A condição não marcada vira o alerta "Condição não confirmada: …", e a caixa deixou de ser `required`. O alerta fica fora do texto de cópia. A mensagem de erro de campo virou "Preencha os valores numéricos.". Os `throw` fisiológicos foram mantidos. |

## 6. reidratacao-completa

Arquivos: `reidratacao-completa/hydration-calculations.js`, `reidratacao-completa/hydration-ui.js`, `reidratacao-completa/navigation.js`, `reidratacao-completa/sintomaticos-sn.html`, `reidratacao-completa/app.css`.

| Item | Situação | O que foi feito |
|---|---|---|
| R1 | feito | Nova função `patientInputError()`: só peso ≤0, peso >200 kg ou mais de 3 casas impedem o cálculo. A plausibilidade peso × idade de `patientWeightIssue` vira alerta (`weightReview` + `alerts`), e `calculate()` segue. A interface mostra os alertas abaixo do status. A referência do OMS C e o envio de peso e idade para a página de sintomáticos usam `patientInputError`. O aviso da barra perdeu "Cálculos do paciente suspensos.", que deixou de ser verdade. Nos sintomáticos, o mesmo vale: só peso ausente ou inválido zera os cards; idade ausente e peso fora da faixa viram alerta. |
| R2 | feito | <1 mês, >18 anos, <12 meses com >50 kg, déficit >20% e perda >20% viraram alertas, no motor e na interface. Continuam como erro: campos inválidos, peso anterior menor que o atual, percentual e peso discordantes. |
| R3 | pulado (complex) | Elegibilidade por plano em muitos ramos, com a interface `safe()/pending()` presa a `eligible`. |
| R4 | pulado (complex) | Rascunho inicial OMS/MS, pelo mesmo motivo. |
| R5 | parcial (automático) | Imprimir e copiar voltam com R1/R2 quando o plano é elegível. Continuam presos aos casos de R3/R4. |
| R6 | parcial | Viraram cálculo com alerta as linhas: 213 (dipirona <3 m/<5 kg ou sem idade), 221 (supositório fora dos critérios), 226 (comprimido abaixo da idade: mostra o texto de posologia fixa), 235 (dipirona EV <1 ano/<9 kg), 245 (idade mínima), 247 (paracetamol >1 g: teto ou CRÍTICO), 253 (ibuprofeno ≥12 anos), 258, 266–267, 278–279, 299–300 (cetoprofeno sem idade ou ≤1 ano: 1 mg/kg da bula) e 314–321 (ondansetrona <6 m, via incompatível). **Puladas:** 193 e 237 (peso fora da tabela da bula, sem regra para extrapolar), 231 (ibuprofeno weightAge sem dose; complex), 301 (cetoprofeno 12–17 anos, faixa não definida na bula), 311 (ondansetrona gotas sem fator; complex) e 336 (`unsupported`; complex). |
| Manter | mantido | "Falha de conferência matemática": inalterado. |

## 7. soroterapia-simplificado

Arquivos: `soroterapia-simplificado/engine.js`, `soroterapia-simplificado/app-20261125-sites-v110.js`, `soroterapia-simplificado/index.html` (só os rótulos das caixas), `soroterapia-simplificado/styles.css`.

| Item | Situação | O que foi feito |
|---|---|---|
| S1 | feito | `eligibility.eligible` fica `true` sempre que o fechamento matemático passa. Todos os motivos viram `eligibility.alerts`. K >40 mEq/L, >4 mEq/kg/dia, >10 mEq/h e glicose >12,5% geram teto, ou CRÍTICO a partir de 2× com o múltiplo; os demais geram aviso. O bloco de alertas fica só na tela, e "Copiar prescrição" fica liberado. |
| S2 | feito | As caixas de conferência são opcionais, com "Assumo a responsabilidade pela validação: …", e registram em `reviewsRegistered`. O status diz "Revisões … registradas pelo profissional" só quando estão marcadas. |
| S3 | feito | Expansão: dose fora de 10–20 mL/kg (teto, ou CRÍTICO a partir de 40 mL/kg), neonato, NICE ≥16 anos, tempo ≥10 min, desvio >5% e caixa desmarcada viram alertas. "Copiar administração" fica liberado. |
| S4 | mantido | A cópia continua bloqueada no exemplo didático. |
| Manter | mantido | Volume negativo, aditivos maiores que o volume e fechamento volumétrico (`fail`): inalterados. |

## 14. neonatologia

Arquivos: `neonatologia/calc.js`, `neonatologia/app.js`, `neonatologia/styles.css`.

| Item | Situação | O que foi feito |
|---|---|---|
| Peso 0,2–15 kg (infusão, TIG, hídrico, dose) | feito | Qualquer peso >0 é calculado. Fora de 0,2–15 kg aparece um alerta no resultado e na linha "Alertas". Os limites de glicose (0,1–50%) e de FiO₂ (21–100%) ficaram como validação de entrada. |

## 15. catalogo-pediatrico

Arquivos: `catalogo-pediatrico/consulta.js`, `catalogo-pediatrico/consulta.css`.

| Item | Situação | O que foi feito |
|---|---|---|
| Pergunta com peso ou idade (96–99) | feito | As monografias encontradas aparecem. O texto "individualized" virou alerta só na tela. |
| `doseMissing` (112–114) | feito | O aviso de posologia não confirmada virou alerta. Registros e monografias continuam aparecendo. |

## 17.2 e 17.3 (cópias antigas em `work/site-portal/sites/`)

Não editadas. Esses sites (medicacoes-pediatricas, folha-de-parada, ventilacao-mecanica, soroterapia-pediatrica, pediatric-flow-cdss, terapeuticas) estão em `/home/user/work`, que a tarefa manda não tocar, e não existem em `build/repo/painel`.

---

## Encontrado fora da auditoria e não alterado (para decisão)

- **posologiapediatrica, rules.mjs:** tetos adultos embutidos com `Math.min` cortam a dose em silêncio: paracetamol 1.000 mg e 4.000 mg/dia; ibuprofeno 400 mg; amoxicilina 1.000 mg. Segundo a regra 2, deveriam virar alerta.
- **emergencia-uti:**
  - `RESTRICAO` (data-farmacos) esconde a dose por idade no repertório e nas posologias, com "Não usar: …" (dipirona <3 m, ibuprofeno <6 m, prometazina <2 a etc.);
  - os tetos de Holliday (2.400 mL/dia) e da regra 4-2-1 (100 mL/h) e `limiarTox` (limiares tóxicos) não foram tocados.
- **sintomaticos-sn.html:** cortes `Math.min` no ibuprofeno (200 mg por tomada), na ondansetrona (8/16 mg), no paracetamol gotas (35 gotas) e no paracetamol IV (1 g).
- **soroterapia-simplificado:** o teto NICE NG254 de 250 mL por bolus continua aplicado (regra de protocolo, com aviso). O card de etapa ainda diz "acima da trava de rotina do módulo".
- **neonatologia:** o volume corrente (`tidal`) ainda limita o peso a 0,2–15 kg.

## Mudanças de texto feitas por necessidade

- Caixas de conferência (posologia, soroterapia): o prefixo "Assumo a responsabilidade pela validação:" foi acrescentado, e o resto do texto foi mantido.
- Textos que deixaram de ser verdade foram ajustados:
  - posologia: "Repita a cada 0 horas" passou a "Dose única.";
  - emergencia-uti: o rótulo "(somente consulta)" saiu da opção;
  - reidratação: "Cálculos do paciente suspensos." saiu do aviso;
  - vm: "e confirme as condições aplicáveis" saiu da mensagem;
  - soroterapia: o status só afirma que as revisões foram registradas quando as caixas estão marcadas.

## Testes

Scripts descartáveis em `/tmp/testes/`, fora das pastas dos sites:

- `t_engines.mjs`: motores puros;
- `t_inline.mjs`: funções extraídas do HTML servido;
- `t_cat.mjs`: motor do catálogo, comparando original e corrigido;
- `t_eu_calc.mjs`: roda as 28 funções de cálculo da emergencia-uti com DOM mínimo, original e corrigido;
- `chk.sh` e `check_inline.py`: sintaxe.

**Sintaxe:** `node --check` deu OK em todos os .js/.mjs modificados. Os .js com `import`/`export` foram checados como ESM. Os scripts inline de `emergencia-uti/index.html`, `emergencias-e-terapeutica/index.html` e `reidratacao-completa/sintomaticos-sn.html` foram extraídos e deram OK.

**Resultado:** 55 de 55 PASSOU.

```
posologia P5 teto / P5 CRÍTICO "CRÍTICO: 32 mg/kg/dose = 2,1× o máximo (300 mg/dose)" / P2 / P1 (0,525 mL) / P6 / P7 / manter: volume não numérico, sem peso, P4 sem regra
cardiopapers C5 teto (7 mg > 6 mg) / C5 CRÍTICO (2,2×) / C4 1.200 U/h sem corte / C4 CRÍTICO (2,4×) / C1 midazolam, dexmedetomidina, fenobarbital, alprostadil / C3 concentração = alerta CRÍTICO / manter: volume do fármaco > volume final = erro
soroterapia S1/S2 K 90 mEq/L CRÍTICO (2,3×) com cópia liberada / S1 neonato / S1 K 50 = teto / S3 45 mL/kg CRÍTICO / manter: peso inválido, tempo zero
vm condição não confirmada = alerta / manter: Pplatô ≤ PEEP = erro
reidratação R1 30 kg aos 6 meses = válido + alerta / R2 <1 mês, déficit 25%, >18 anos / manter: peso anterior < atual, >3 casas, campo inválido
neonatologia 20 kg e 0,15 kg = cálculo + alerta / manter: peso 0, glicose >50%
emergencia-uti E1 teto, E1 CRÍTICO (0,1 mg/kg/dose = 2,2×), volume sem corte, teto diário, E2 sem erro, manter frequência inválida, abaixo do teto sem alerta, E7 energia/TXA
emergencias-e-terapeutica 0,00005 mL com alerta / caso comum inalterado / manter entrada não numérica
catálogo pergunta com 12 kg mostra monografias / dose não confirmada = alerta / consulta comum sem alerta
```

**Fumaça da emergencia-uti (120 kg, 15 anos):** nenhuma aba nova falhou. "Preparo de soro" e "Documentos" falham igual no original, por limitação do DOM mínimo do teste.

| Campo | Antes | Depois |
|---|---|---|
| Desfibrilação | 200 J | 240 J + alerta "acima do teto: 200 J" |
| TXA | 1000 mg | 1800 mg + alerta "acima do teto: 1000 mg" |
| Alíquota de choque | 1000 mL | 1200–2400 mL + alerta "CRÍTICO: 20 mL/kg = 2,4× o máximo (1000 mL)" |
| Fenitoína | 1500 mg (teto) | 2400 mg + alerta "acima do teto: 1500 mg por tomada" |
| Diazepam IV | 10 mg (teto) | 12–24 mg + alerta "CRÍTICO: 0,2 mg/kg/dose = 2,4× o máximo" |
| Propofol, adulto, 9 mg/kg/h | sem cálculo | 63 mL/h + alerta "CRÍTICO: 9 mg/kg/h = 2,3× o limite habitual da bula (4 mg/kg/h)" |
| Cisatracúrio, 20 kg | "Somente consulta" | 6 mL/h + alerta |
| Propofol, 2 anos | "Somente consulta" | 12–30 mg = 1,2–3 mL + etiqueta off label |

**Sem teste automatizado de interface:** não há navegador headless nem jsdom nesta máquina. As mudanças de interface (renderização dos alertas, botões liberados, exclusão da cópia e da impressão) foram revisadas por diff, mas não clicadas num navegador.
