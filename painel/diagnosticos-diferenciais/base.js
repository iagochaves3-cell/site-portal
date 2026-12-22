const fontes=["https://www.nice.org.uk/guidance/ng143/chapter/recommendations","https://www.nice.org.uk/guidance/ng9/resources/bronchiolitis-in-children-diagnosis-and-management-pdf-51048523717#page=15","https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html","https://cdc.gov/antibiotic-use/hcp/clinical-care/pediatric-outpatient.html","https://professional.heart.org/en/science-news/2021-guideline-for-the-evaluation-and-diagnosis-of-chest-pain/top-things-to-know","https://www.rch.org.au/clinicalguide/guideline_index/Abdominal_pain/","https://www.nice.org.uk/guidance/ng224/resources/urinarytract-infection-in-under-16s-diagnosis-and-management-pdf-66143835667141#page=9","https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/d/dengue/faq/dengue/quais-sao-os-sinais-de","https://linhasdecuidado.saude.gov.br/portal/acidente-vascular-cerebral-%28AVC%29-no-adulto/sou-paciente","https://hlh.who.int/docs/librariesprovider4/clinical-care/who-icrc-basic-emergency-care.pdf#page=225","https://www.nice.org.uk/guidance/ng240/resources/meningitis-bacterial-and-meningococcal-disease-recognition-diagnosis-and-management-pdf-66143949881029#page=16","https://www.cdc.gov/scabies/signs-symptoms/index.html","https://ginasthma.org/wp-content/uploads/2025/11/GINA-Summary-Guide-2025-WEB_FINAL-WMS.pdf#page=8","https://www.resus.org.uk/sites/default/files/2021-05/Emergency%20Treatment%20of%20Anaphylaxis%20May%202021_0.pdf#page=10"]
const nomes=['NICE · Febre em menores de 5 anos','NICE · Bronquiolite','CDC · Faringite estreptocócica','CDC · Otite e infecções pediátricas','AHA · Dor torácica','RCH · Dor abdominal pediátrica','NICE · ITU pediátrica','Ministério da Saúde · Dengue','Ministério da Saúde · AVC','OMS · ABCDE','NICE · Meningite','CDC · Escabiose','GINA · Asma','RCUK · Anafilaxia']
const catalogo=`
feb|Febre|febre|febril|hipertermia|picos febris|temperatura elevada
tos|Tosse|tosse|tossindo
cor|Coriza|coriza|rinorreia|congestao nasal|obstrucao nasal
dis|Dispneia|dispneia|falta de ar|cansaco para respirar|taquidispneia|dificuldade respiratoria
taq|Taquipneia|taquipneia|taquipneico|taquipneica|respiracao rapida
tir|Tiragem|tiragem|retracoes|esforco respiratorio
sib|Sibilância|sibilos?|sibilancia|chiado|broncoespasmo
rec|Recorrência|recorrente[s]?|episodios previos|repeticao|asma conhecida|asmatico|asmatica
est|Estertores|estertores?|crepitacoes|crepitantes|crepitos
foc|Ausculta focal|focal|focais|localizados|base direita|base esquerda|assimetria auscultatoria
lat|Tosse ladrante|tosse (?:de cachorro|ladrante|metalica|canina)
rou|Disfonia|rouquidao|disfonia
str|Estridor|estridor
eng|Engasgo|engasgo|engasgou|aspiracao de corpo estranho
gar|Odinofagia|odinofagia|dor (?:de|na) garganta|faringite|amigdalite|dor ao engolir
exa|Exsudato tonsilar|exsudato|placas (?:em amigdala[s]?|tonsilares|purulentas)|amigdalas com placas
lin|Linfonodos cervicais|adenopatia cervical|linfonodos cervicais|adenomegalia cervical
oti|Otalgia|otalgia|dor (?:de|no) ouvido
aba|Abaulamento timpânico|abaulamento (?:da membrana timpanica|timpanico|de mt)|(?:mt|timpano|membrana timpanica) abaulad[oa]
tra|Dor à mobilização do trago|dor (?:a manipulacao do|no|ao tocar o) trago|trago doloroso
abd|Dor abdominal|dor (?:abdominal|na barriga|em fid|em fossa iliaca direita)|abdominalgia
fid|Dor em FID|fid|fossa iliaca direita
mig|Migração da dor|migrou|migratoria|migracao da dor
per|Peritonismo|defesa involuntaria|peritonismo|blumberg positivo|descompressao brusca dolorosa|rigidez abdominal
vom|Vômitos|vomitos?|vomitando|emese|emeses
dia|Diarreia|diarreia|evacuacoes liquidas|fezes liquidas
uri|Disúria|disuria|ardor ao urinar|dor ao urinar
pol|Polaciúria ou urgência|polaciuria|urgencia (?:urinaria|miccional)|aumento da frequencia urinaria
sup|Dor suprapúbica|dor suprapubica|dor hipogastrica
lom|Dor lombar ou em flanco|giordano positivo|dor (?:lombar|em flanco)|lombalgia
cef|Cefaleia|cefaleia|dor de cabeca
rig|Rigidez de nuca|rigidez (?:de nuca|nucal)|meningismo
fot|Fotofobia|fotofobia
pul|Dor pulsátil|pulsatil|latejante
nau|Náusea|nauseas?|enjoo
mia|Mialgia|mialgia[s]?|dor no corpo
ret|Dor retro-orbitária|dor retro ?orbita(?:ria|l)|dor atras dos olhos
ras|Exantema|exantema|rash|manchas vermelhas|papulas
pru|Prurido|prurido|coceira|pruriginos[ao]s?
not|Prurido noturno|(?:coceira|prurido) (?:intenso )?(?:a noite|noturno|noturna)|piora do prurido a noite
int|Sulcos ou lesões interdigitais|sulcos acarinos|interdigitais|interdigital
urt|Urticas|urticas|urticaria|placas fugazes|lesoes urticariformes
ang|Angioedema|angioedema|edema labial|edema de lingua
exp|Exposição alérgica recente|apos (?:picada|ingerir|ingestao|medicamento)|alergeno
tor|Dor torácica|dor (?:toracica|no peito|precordial|retrosternal)|precordialgia
opr|Caráter opressivo|opressiva|aperto|opressao|constritiva
irr|Irradiação para braço ou mandíbula|(?:para |em )(?:o )?(?:braco esquerdo|mandibula|mse)
sud|Sudorese|sudorese|diaforese
ple|Dor pleurítica|pleuritica|piora (?:ao inspirar|com inspiracao)
ris|Risco trombótico|tvp|imobilizacao prolongada|pos operatorio recente|puerperio
def|Déficit neurológico|hemiparesia|hemiplegia|afasia|disartria|deficit (?:focal|neurologico)|assimetria facial|desvio de rima
sub|Início súbito|subit[ao]|abrupt[ao]|de repente|em trovoada
alt|Alteração da consciência|confusao mental|rebaixamento|letargia|inconsciente|nao responsivo|obnubilado
ala|Sinal de gravidade|cianose|apneia|choque|hipotensao|sincope|convulsao|petequias|purpura|vomitos biliosos|vomitos persistentes|sangramento de mucosa[s]?|dor abdominal intensa|convulsoes|inconsciencia|nao responde|desmaio|parada cardiorrespiratoria|pcr em curso|edema de glote|sialorreia|hipoxemia|saturacao baixa|ma perfusao|anafilaxia|sepse|estridor em repouso
`.trim().split('\n').map(l=>{let [id,label,...patterns]=l.split('|');return {id,label,re:new RegExp('\\b(?:'+patterns.join('|')+')\\b','g')}})
const regras=`
Bronquiolite aguda|sib+cor/tos+taq/tir/dis/est|0|2|1|A sequência de sintomas nasais e desconforto com sibilância sugere acometimento bronquiolar. Recorrência ou atopia favorecem outra causa.|É o primeiro episódio? Há apneias ou redução das mamadas?|Verificar SpO₂, esforço e hidratação. Evitar radiografia e exames laboratoriais de rotina no quadro típico.|Asma ou sibilância viral: episódios recorrentes e atopia|Pneumonia: febre alta e crepitações focais|Corpo estranho: engasgo súbito e assimetria|Insuficiência cardíaca: sudorese às mamadas e hepatomegalia
Pneumonia adquirida na comunidade|tos/dis+feb+est/taq/foc|0|999|0|Febre com manifestações respiratórias e alteração da ausculta ou frequência respiratória sugere infecção pulmonar. Focalidade reforça a hipótese.|Qual a FR em repouso? Há dor ventilatório-dependente ou queda de saturação?|Medir SpO₂ e repetir ausculta. Considerar radiografia se gravidade, dúvida diagnóstica ou evolução desfavorável.|Infecção viral de vias aéreas: coriza predominante e ausculta normal|Broncoespasmo: sibilos difusos e episódios prévios|Derrame pleural: macicez e redução unilateral do murmúrio|Aspiração: início após engasgo
Exacerbação de asma|sib+rec+tos/dis/tir|1|999|12|A recorrência de obstrução variável favorece asma. Em pré-escolares, distinguir sibilância associada a vírus.|Há sintomas entre infecções, despertares ou gatilhos? Há história de UTI?|Avaliar fala, esforço, SpO₂ e entrada de ar. Se viável, medir pico de fluxo. Após estabilização, investigar variabilidade com espirometria quando cooperativo.|Sibilância viral: episódios restritos a infecções|Pneumonia: febre e achados focais|Corpo estranho: início abrupto e assimetria|Anafilaxia: exposição recente e comprometimento multissistêmico
Laringite viral (crupe)|lat+rou/str|0.25|12|9|Tosse ladrante com disfonia ou estridor localiza o quadro na via aérea superior.|Há estridor em repouso, sialorreia ou posição em tripé?|Avaliar via aérea com mínima agitação. Quadro típico é clínico. Se obstrução grave, priorizar equipe experiente em via aérea.|Epiglotite: disfagia, sialorreia e toxemia|Traqueíte bacteriana: febre alta e piora rápida|Corpo estranho: início abrupto após engasgo
Aspiração de corpo estranho|eng+tos/dis/sib/str|0|999|9|O vínculo temporal com engasgo sugere obstrução de via aérea. Exame normal não exclui aspiração.|O início foi durante alimentação ou brincadeira? Há assimetria ventilatória?|Avaliar a via aérea imediatamente. Se estável, discutir imagem e broncoscopia com equipe especializada. Radiografia normal não exclui.|Broncoespasmo: sintomas recorrentes e difusos|Crupe ou outra obstrução laríngea: disfonia e pródromo viral|Anafilaxia: exposição e edema ou instabilidade
Infecção viral de vias aéreas superiores|cor+tos/gar|0|999|3|Sintomas nasais associados a tosse ou irritação faríngea sugerem etiologia viral, se não houver sinais de acometimento inferior.|Há piora após melhora inicial, febre persistente ou dispneia?|Verificar sinais vitais, orofaringe e ausculta. Testar vírus respiratórios se mudar a conduta.|Rinite alérgica: espirros e prurido sem febre|Rinossinusite bacteriana: persistência sem melhora ou dupla piora|Pneumonia: taquipneia e ausculta focal
Faringoamigdalite estreptocócica a investigar|gar+feb+exa/lin|3|999|2|Febre e alterações tonsilares ou ganglionares são compatíveis, mas não distinguem isoladamente estreptococo de vírus.|Há tosse, coriza, conjuntivite, trismo ou voz abafada? Os linfonodos são anteriores e dolorosos?|Sem sinais virais claros, realizar teste rápido de antígeno ou cultura. Em crianças sintomáticas a partir de 3 anos, confirmar teste rápido negativo com cultura.|Faringite viral: tosse, coriza ou úlceras orais|Mononucleose: adenopatia posterior e esplenomegalia|Abscesso peritonsilar: trismo, assimetria e desvio da úvula
Otite média aguda|oti+aba|0|999|3|Dor associada a abaulamento timpânico favorece inflamação aguda da orelha média.|Qual o grau de abaulamento? Há otorreia ou edema retroauricular?|Confirmar efusão e mobilidade reduzida à otoscopia pneumática, se disponível. Examinar mastoide.|Otite externa: dor ao trago e edema do conduto|Otite com efusão: líquido sem inflamação aguda|Mastoidite: edema retroauricular e deslocamento do pavilhão
Otite externa aguda|oti+tra|0|999|3|Dor provocada no trago sugere acometimento do conduto externo.|Houve natação ou manipulação do ouvido? Há diabetes ou imunossupressão?|Inspecionar conduto, membrana timpânica e região mastoidea. Dor desproporcional exige avaliação urgente.|Otite média: abaulamento timpânico|Corpo estranho: obstrução unilateral visível|Dor referida: exame otológico normal e foco odontológico
Apendicite aguda|fid+abd/mig+vom/feb/per/mig/nau|0|999|5|Localização na fossa ilíaca direita com sintomas associados levanta suspeita de inflamação apendicular.|A dor começou periumbilical? Há anorexia, dor à marcha ou possibilidade de gestação?|Avaliação cirúrgica precoce e exame seriado. Considerar hemograma, PCR, urina e β-hCG quando aplicável. Priorizar ultrassom em crianças.|Adenite mesentérica: pródromo viral e linfonodos ao ultrassom|Infecção urinária: disúria e piúria|Ileíte: diarreia e inflamação ileal|Torção gonadal: início abrupto e dor pélvica ou escrotal
Gastroenterite aguda|dia+vom/abd/feb|0|999|5|Diarreia com sintomas digestivos ou febre sugere enteroinfecção. Dor localizada persistente exige investigação alternativa.|Há sangue nas fezes, oligúria, contatos doentes ou viagem recente?|Avaliar hidratação, perfusão e abdome. Considerar eletrólitos se desidratação importante e estudo de fezes se disenteria ou quadro prolongado.|Apendicite: dor focal progressiva|Colite inflamatória: episódios recorrentes e perda de peso|Intoxicação alimentar: início rápido em vários comensais
Cistite aguda|uri+pol/sup|0|999|6|Disúria com aumento de frequência ou dor suprapúbica sugere acometimento urinário baixo.|Há febre, dor lombar, secreção genital, gestação ou anomalia urinária?|Obter urina com técnica adequada. Considerar EAS e urocultura conforme idade, risco e recorrência, antes do antibiótico quando indicado.|Pielonefrite: febre e dor lombar|Uretrite: secreção e exposição sexual quando pertinente|Litíase urinária: cólica e hematúria
Pielonefrite aguda|feb+lom+uri/pol/vom|0|999|6|Febre e dor lombar com sintomas urinários ou vômitos sugerem infecção alta.|Há calafrios, cálculo prévio, oligúria ou intolerância oral?|Avaliar sepse e obstrução. Solicitar EAS e urocultura. Avaliar função renal e imagem se complicação suspeita.|Cálculo infectado: cólica e obstrução, emergência urológica|Cistite: predomínio de sintomas baixos sem sinais sistêmicos|Abscesso renal: febre persistente e má evolução
Dengue a investigar|feb+mia+ret/ras/cef|0|999|7|Síndrome febril com mialgia e manifestação adicional pode corresponder a dengue em contexto epidemiológico compatível.|Em qual dia da doença está? Há dor abdominal contínua, vômitos persistentes, sangramento ou piora na defervescência?|Classificar risco conforme Ministério da Saúde. Avaliar hematócrito e plaquetas conforme risco e escolher teste virológico ou sorológico pela fase.|Chikungunya: poliartralgia incapacitante|Zika: exantema pruriginoso e conjuntivite|Influenza: sintomas respiratórios marcantes|Leptospirose: contato com enchente e dor em panturrilhas
Escabiose|pru/not+int/not+ras/int|0|999|11|O padrão de prurido e a distribuição descrita sugerem infestação cutânea.|Outros moradores têm prurido? Há sulcos em punhos ou entre os dedos?|Examinar distribuição e contatos. Se dúvida, considerar dermatoscopia ou raspado para microscopia.|Estrófulo: pápulas agrupadas em áreas expostas|Dermatite atópica: xerose e padrão recidivante|Dermatite de contato: distribuição restrita à exposição
Urticária|urt+pru/ang|0|999|13|Urticas com prurido ou edema sugerem reação histaminérgica. Verificar comprometimento sistêmico imediatamente.|Cada lesão desaparece em menos de 24 horas? Há dispneia ou hipotensão?|Avaliar via aérea e perfusão. Em episódio agudo típico isolado, investigação laboratorial ampla costuma ser desnecessária.|Anafilaxia: comprometimento respiratório ou circulatório|Vasculite urticariforme: lesão fixa, dolorosa e residual|Exantema medicamentoso: lesões persistentes após novo fármaco
Anafilaxia|urt/ang/exp+dis/sib/str|0|999|13|Envolvimento respiratório associado a manifestação cutânea ou exposição é sugestivo se o início for agudo.|Qual a relação temporal com a exposição? Há alteração de voz, hipotensão ou progressão rápida?|Avaliação e manejo imediatos pelo ABCDE. Diagnóstico clínico, sem aguardar exames.|Asma: broncoespasmo isolado recorrente|Angioedema por bradicinina: edema sem urticas|Obstrução por corpo estranho: engasgo e início súbito
Síndrome coronariana aguda|tor+opr/irr/sud|18|999|4|Dor torácica com característica anginosa ou manifestação autonômica requer exclusão urgente de isquemia.|Quando começou? Ocorre ao esforço ou repouso? Há assimetria de pulsos ou dor dorsal abrupta?|ECG de 12 derivações imediato e troponina de alta sensibilidade seriada conforme protocolo. ECG inicial normal não exclui.|Síndrome aórtica aguda: dor máxima no início e assimetria de pulsos|Embolia pulmonar: dispneia súbita e risco trombótico|Pericardite: dor posicional e alterações difusas no ECG|Pneumotórax: redução unilateral do murmúrio
Embolia pulmonar|dis+ple/tor+ris/sub|0|999|4|Dispneia com dor torácica e contexto de risco ou instalação abrupta exige investigar tromboembolismo.|Há imobilização, cirurgia, edema unilateral de perna ou hemoptise?|Avaliar estabilidade e probabilidade pré-teste. Em adultos elegíveis, considerar dímero D ou angiotomografia conforme risco. Não extrapolar escores adultos para crianças.|Pneumotórax: assimetria ventilatória abrupta|Pneumonia: febre e consolidação|Pericardite: dor posicional e atrito
Acidente vascular cerebral|def+sub|0|999|8|Déficit focal súbito exige ativação imediata do fluxo de AVC, inclusive em crianças.|Qual foi o último momento assintomático? Houve convulsão ou uso de anticoagulante?|Glicemia capilar imediata e neuroimagem urgente conforme protocolo. Distinguir isquemia de hemorragia.|Hipoglicemia: glicemia baixa|Paralisia de Todd: déficit após crise|Migrânea com aura: progressão gradual de sintomas positivos
Meningite aguda|feb+rig/alt+cef/fot/rig|0|999|10|Febre com alterações neurológicas ou meníngeas exige excluir infecção do sistema nervoso central.|Há púrpura, convulsão, imunossupressão ou alteração de comportamento?|Avaliar sepse imediatamente. Hemoculturas e punção lombar se segura e sem atrasar tratamento urgente.|Encefalite: alteração comportamental e crises|Sepse: disfunção orgânica e hipoperfusão|Abscesso cerebral: sinais focais e foco infeccioso contíguo
Migrânea|cef+pul+fot/nau/vom|3|999|10|Dor pulsátil com sintomas associados é compatível com migrânea, sobretudo se recorrente e estereotipada.|É a primeira ou pior crise? Há início explosivo, febre, trauma ou déficit focal?|Exame neurológico e avaliação de sinais secundários. Indicar investigação urgente se alarme. Evitar imagem rotineira em padrão típico estável com exame normal.|Cefaleia tensional: pressão bilateral e ausência de vômitos|Meningite: febre e rigidez de nuca|Hemorragia subaracnóidea: dor máxima em segundos
`.trim().split('\n').map(l=>{let [nome,p,min,max,ref,why,q,test,...diff]=l.split('|');return {nome,groups:p.split('+').map(g=>g.split('/')),min:+min,max:+max,ref,why,q,test,diff}})
fontes.push(...["https://www.rch.org.au/clinicalguide/guideline_index/Croup_Laryngotracheobronchitis/","https://www.rch.org.au/clinicalguide/guideline_index/Foreign_bodies_inhaled/","https://www.rch.org.au/clinicalguide/guideline_index/Urticaria/","https://www.nice.org.uk/guidance/cg150/chapter/Recommendations","https://www.nice.org.uk/guidance/ng158/resources/venous-thromboembolic-diseases-diagnosis-management-and-thrombophilia-testing-pdf-66141847001797#page=11","https://www.cdc.gov/healthy-swimming/prevention/preventing-swimmers-ear.html","https://www.nice.org.uk/guidance/ng111/resources/pyelonephritis-acute-antimicrobial-prescribing-pdf-66141593379781#page=6","https://www.rch.org.au/clinicalguide/guideline_index/gastroenteritis/"])
nomes.push("RCH · Crupe","RCH · Corpo estranho","RCH · Urticária","NICE · Cefaleia em maiores de 12 anos","NICE · Tromboembolismo em adultos","CDC · Otite externa","NICE · Pielonefrite","RCH · Gastroenterite")
;[3,4,16,21,18,8,12,10].forEach((n,i)=>regras[n].ref=14+i)
function detect(raw){
 const t=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/-/g,' ')
 return catalogo.filter(c=>[...t.matchAll(c.re)].some(m=>{
 let before=t.slice(0,m.index).split(/[.;:\n!?]|\b(?:mas|porem|com|apresenta|refere|evoluiu|agora|hoje|associad[oa]|iniciou|ha relato de)\b/).pop()
 return !/\b(nega|sem|nao|ausencia|ausentes?|negou|negativo|famil[i]?ar|mae com)\b/.test(before)&&!/^\s*(?:ausente|negad[ao]|negativ[ao])/ .test(t.slice(m.index+m[0].length))
 })).map(c=>c.id)
}
function analyze(ids,age,sat,temp){
 const has=k=>ids.includes(k), any=s=>s.split(' ').some(has)
 let risk=[]
 if(has('feb')&&any('rig alt')||has('feb')&&has('cef')&&has('fot'))risk.push('Excluir meningite e sepse imediatamente.')
 if(has('ang')&&any('urt pru'))risk.push('Reavaliar progressão e sinais sistêmicos para excluir anafilaxia.')
 if(age<.25&&has('feb'))risk.push('Febre em menor de 3 meses. Avaliar imediatamente pelo protocolo de lactente febril, incluindo infecção bacteriana invasiva e ITU.')
 if(sat!==null&&sat<94)risk.push('SpO₂ reduzida. Confirmar a medida e avaliar oxigenação imediatamente.')
 if(temp!==null&&temp<35.5)risk.push('Temperatura baixa. Confirmar e investigar instabilidade.')
 if(any('ala alt def rig per eng str'))risk.push('Possível sinal de gravidade. Priorizar ABCDE e investigação urgente.')
 if(has('tor')||has('cef')&&has('sub')||any('urt ang exp')&&any('dis sib str'))risk.push('Excluir emergência imediatamente. Não aguardar a análise para iniciar o atendimento.')
 if(any('dis tir ang'))risk.push('Avaliar agora via aérea, esforço respiratório, perfusão e SpO₂.')
 if(has('fid'))risk.push('Excluir abdome cirúrgico. Avaliar causas ginecológicas e testiculares quando aplicável.')
 let ranked=regras.map((r,i)=>{
 let found=r.groups.map(g=>g.filter(has)), hits=[...new Set(found.flat())]
 let ok=found.every(g=>g.length)&&hits.length>=2&&age>=r.min&&age<r.max
 if(i===21&&age<3||i===13&&any('tos cor')&&!any('ret ras')||i===6&&any('tos cor')||i===11&&any('feb lom')||i===21&&any('feb rig alt def sub')||i===5&&any('dis tir est taq sib str')||i===14&&!has('pru')&&!has('not')||i===9&&!(has('abd')||has('mig'))||i===0&&has('rec')&&age>=1)ok=false
 let score=r.groups.length+hits.length*.2+([19,20,16,4].includes(i)?15:[17,18,9,12,3,7,8].includes(i)?7:0)+(i===1&&has('foc')?3:0)-(i===5?2:0)
 return {...r,i,hits,ok,score}
 }).filter(r=>r.ok).sort((a,b)=>b.score-a.score)
 let top=ranked[0]
 let stop= (sat!==null&&sat<90)||(temp!==null&&temp<35.5)||age<.25&&has('feb')||has('ala')||has('alt')&&top?.i!==20||has('def')&&top?.i!==19||has('rig')&&top?.i!==20||has('per')&&top?.i!==9||has('sub')&&has('cef')&&!has('def')||has('tor')&&![17,18].includes(top?.i)||has('str')&&![3,4,16].includes(top?.i)
 return {risk,ranked,stop}
}
