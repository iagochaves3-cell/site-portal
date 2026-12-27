(function(root,factory){const api=factory(); if(typeof module==='object'&&module.exports)module.exports=api; else root.Report=api;})(globalThis,function(){
'use strict';
const F={
 patient:['Paciente','nome do paciente','identificacao do paciente','paciente','nome completo','identificacao'],
 age:['Idade','idade','idade cronologica'], birth:['Nascimento','nascimento','data de nascimento','dn'], cpf:['CPF','cpf do paciente','cpf'], encounter:['Data do atendimento','data do atendimento','atendimento em','data da consulta','data de avaliacao'],
 admission:['Admissão / início do acompanhamento','admissao','internacao','data de admissao','data de internacao','inicio do acompanhamento','data de inicio do acompanhamento'], discharge:['Data da alta','alta em','data da alta','data de alta'], time:['Horário / período','horario','periodo','hora de chegada e saida','hora'],
 destination:['Destinatário / serviço de destino','destinatario','destino','unidade de destino','hospital de destino','referencia para','servico de destino','servico receptor'],
 reason:['Motivo / finalidade','motivo','finalidade','indicacao','motivo do encaminhamento','motivo da transferencia','motivo da internacao','motivo da avaliacao'],
 complaint:['Queixa principal','queixa principal','qp','queixa'], history:['História clínica','historia clinica','historia da doenca atual','hda','hpi','anamnese','anamnese clinica','historia','contexto de admissao','contexto'],
 background:['Antecedentes','antecedentes','comorbidades','hpp','historico','antecedentes pessoais','antecedentes perinatais'], allergies:['Alergias','alergias','alergia','alergias medicamentosas'],
 exam:['Exame físico','exame fisico','exame clinico','ef','exame objetivo'], vitals:['Sinais vitais / parâmetros atuais','sinais vitais','dados vitais','sv','parametros','parametros atuais','dados vitais'],
 labs:['Exames complementares / resultados','exames','exames complementares','resultados','laboratorio','laboratoriais','imagem','exames de imagem','exames laboratoriais','exames laboratorias','propedeutica realizada','propedeutica','resultado'],
 dx:['Hipóteses / diagnósticos registrados','hipotese diagnostica','hipoteses diagnosticas','hipoteses','hd','diagnostico','diagnosticos','diagnostico final','impressao diagnostica','avaliacao clinica'],
 cid:['CID documentado','cid','cid-10','cid 10','cid-11','cid 11','codigo cid'],
 course:['Evolução / condição atual','evolucao','evolucao clinica','reavaliacao','reavaliacao medica','condicao atual','quadro atual','estado clinico','condicao na alta','avaliacao do dia','reavaliacao clinica','remissao','recidiva','intercorrencias clinicas'],
 treatment:['Condutas / tratamento registrado','conduta','condutas','tratamento','terapeutica','tratamento realizado','medidas realizadas','atendimento realizado'],
 meds:['Medicações registradas','medicacoes','medicamentos','medicacoes em uso','prescricao','medicacoes de alta','medicamentos em uso','medicacoes de uso continuo','em uso','muc'],
 support:['Suporte, dispositivos e monitorização','suporte','dispositivos','suporte atual','oxigenoterapia','ventilacao','drogas vasoativas','monitorizacao','sedacao'],
 procedure:['Procedimento e técnica','procedimento','procedimentos','tecnica','descricao do procedimento'], findings:['Achados / intercorrências','achados','intercorrencias','achados do procedimento','complicacoes'],
 plan:['Plano registrado','plano','plano terapeutico','plano de cuidados','conduta proposta','propostas'], instructions:['Orientações documentadas','orientacoes','orientacoes de alta','orientacoes ao responsavel','recomendacoes','cuidados de alta'],
 follow:['Acompanhamento / retorno','seguimento','acompanhamento','retorno','reavaliacao programada','agenda de retorno'], alarms:['Sinais de alarme registrados','sinais de alarme','sinais de alerta','criterios de retorno'],
 pending:['Pendências e exames em curso','pendencias','a esclarecer','resultados pendentes'], prognosis:['Prognóstico registrado','prognostico'],
 function:['Repercussão funcional / limitações','limitacoes','funcionalidade','repercussao funcional','limitacoes funcionais','restricoes','capacidade funcional'],
 period:['Prazo / intervalo documentado','prazo','duracao','dias de afastamento','periodo de afastamento','afastamento','dias recomendados'],
 growth:['Crescimento e desenvolvimento','crescimento','desenvolvimento','crescimento e desenvolvimento','antropometria'], vaccines:['Situação vacinal registrada','vacinas','vacinacao','situacao vacinal','imunizacoes'],
 neo:['Dados perinatais e neonatais','dados neonatais','dados perinatais','idade gestacional','apgar','nascimento neonatal'],
 activity:['Atividade / função avaliada','atividade','esporte','modalidade','funcao','ocupacao','cargo'], accident:['Circunstâncias do evento','acidente','evento','circunstancias','exposicao'],
 authorized:['Conclusão expressamente registrada','conclusao','avaliacao final','parecer','aptidao','conclusao profissional'], request:['Exames ou avaliações solicitados','exames solicitados','solicitacao','solicitacoes','pedido','questao tecnica'],
 examDate:['Data de realização do exame','data do exame','data de realizacao do exame'], rationale:['Fundamentação técnico-científica','fundamentacao','discussao','discussao tecnica','fundamentacao tecnico-cientifica','referencias cientificas'],
 author:['Autoria registrada da avaliação','autor da avaliacao','autor','medico responsavel','medico avaliador','crm do avaliador','assinatura do avaliador'],
 weight:['Peso registrado','peso','peso atual'], personal:['Informações pessoais complementares','informacoes pessoais'], neuro:['Avaliação neurológica','exame neurologico','avaliacao neurologica','exame neurologico vitima de tce'], systems:['Exame segmentar por sistemas','estado geral','sn','sistema nervoso','cranio','otoscopia','oroscopia','rinoscopia anterior','linfonodos/pescoco','coong','sr','scv','sd','sl','pele e faneros','exame segmentar','exame musculoesqueletico'], injury:['Trauma: mecanismo e achados','mecanismo','mecanismo de trauma','mecanismo de lesao','trauma','tce'], consent:['Informações do acompanhante e orientações registradas','acompanhante','responsavel','concordancia do acompanhante'],
 origin:['Unidade de origem','unidade de origem','origem','servico de origem','unidade solicitante'],
 regulation:['Informação de regulação / aceite registrado','regulacao','aceite','contato de regulacao','protocolo de regulacao'],
 transport:['Condições de transporte registradas','transporte','condicoes de transporte','equipe de transporte'],
 resource:['Recurso ou nível de cuidado solicitado','recurso necessario','vaga solicitada','nivel de cuidado solicitado','recurso solicitado'],
 findingLocal:['Segmento, lateralidade e achados focais','lateralidade','segmento','exame ortopedico','achados locais','status neurovascular'],
 companion:['Identificação do acompanhante','nome do acompanhante','acompanhante identificado','acompanhante presente','nome do responsavel'],
 equipment:['Materiais e dispositivos documentados','materiais','opme','equipamentos'],
 alternatives:['Alternativas ou tratamentos prévios documentados','alternativas','tratamentos previos','falha terapeutica'],
 goals:['Metas de cuidado documentadas','metas de cuidado','objetivos terapeuticos','objetivos funcionais'],
 oncology:['Esquema oncológico já documentado','esquema oncologico','protocolo oncologico','radioterapia registrada','quimioterapia registrada'],
 urgency:['Caráter do encaminhamento','carater do encaminhamento','carater da transferencia','prioridade registrada'],
 logistics:['Documentos e comunicação registrados','documentos anexados','documentos emitidos','aih','autorizacao de internacao hospitalar','comunicacao com a unidade receptora','comunicacao inter-hospitalar'],
 response:['Resposta às medidas e reavaliação','resposta a analgesia','resposta ao tratamento','resposta as medidas','resultado da reavaliacao','apos analgesia','evolucao apos conduta'],
 medicationsGiven:['Medicações administradas na unidade','medicacoes administradas','medicamentos administrados','analgesia administrada'],
 examReport:['Impressão do exame registrada','impressao radiologica','conclusao radiologica','impressao do exame','laudo radiologico','laudo de imagem'],
 chiefSource:['Fonte da história e confiabilidade','fonte da historia','informante','informacoes fornecidas por','confiabilidade da historia'],
 onset:['Início dos sintomas e trajetória anterior','inicio dos sintomas','tempo de evolucao','cronologia dos sintomas','duracao dos sintomas','inicio do quadro'],
 baseline:['Condição basal e contexto de cuidado','estado basal','condicao basal','linha de base','rotina de cuidados','funcionalidade basal'],
 negatives:['Negativas pertinentes documentadas','negativas pertinentes','negativas relevantes','sintomas negados','negativos pertinentes'],
 analgesia:['Dor: localização, intensidade e avaliação','avaliacao da dor','intensidade da dor','escala de dor','dor referida'],
 proceduresPlanned:['Procedimento ou intervenção propostos','procedimento proposto','procedimento solicitado','intervencao proposta','cirurgia proposta'],
 differential:['Diagnósticos diferenciais documentados','diagnosticos diferenciais','diferenciais','hipoteses alternativas','diagnosticos a esclarecer'],
 decision:['Justificativa clínica da decisão','justificativa clinica','fundamento da conduta','justificativa da conduta','criterios da decisao','motivo da mudanca de conduta','motivo da permanencia'],
 statusDischarge:['Reavaliação e condição no momento da saída','condicao de saida','condicao na transferencia','condicao na alta','estado na transferencia','estado na alta','condicao no transporte','estado na remocao','condicao clinica na saida'],
 devices:['Acessos, dispositivos e infusões em curso','acessos','acesso venoso','dispositivos em uso','infusoes em curso','drenos','sondas'],
 reconciliation:['Reconciliação de tratamentos','reconciliacao medicamentosa','medicacoes suspensas','medicacoes mantidas','alteracoes de medicacao','medicamentos suspensos'],
 compare:['Comparação com avaliações anteriores','comparacao com exame anterior','comparacao com exames anteriores','comparacao com anteriores','comparativo','tendencia dos exames'],
 surveillance:['Plano de monitorização e critérios de reavaliação','plano de monitorizacao','criterios de reavaliacao','parametros de monitorizacao','frequencia de monitorizacao'],
 caregiver:['Compreensão, comunicação ou ensino registrado','comunicacao com a familia','compreensao do responsavel','orientacoes e compreensao','barreiras identificadas'],
 receiver:['Contato e equipe receptora documentados','contato da equipe receptora','equipe receptora','medico receptor','contato no destino'],
 limits:['Limitações e incertezas registradas','limites da avaliacao','limitacoes da avaliacao','limitacoes do exame','incertezas','restricoes da avaliacao'],
 attachments:['Anexos e resultados disponibilizados','anexos','documentos disponibilizados','exames anexados'],
 sourceNote:['Informações não classificadas'], manual:['Complemento revisto pelo profissional']
};
const groups=['Urgência e emergência','Internação hospitalar','Ambulatório e atenção primária','Pediatria e neonatologia','Terapia intensiva','Especialidades e pareceres','Saúde ocupacional e esportiva','Previdenciário e judicial','Documentos e continuidade do cuidado','Registros internos do prontuário'];
const T=[]; const mk=(id,group,label,required,sections,kind='assistencial',limit='')=>T.push({id,group:groups[group],label,required:required.split(' '),sections:sections.split(' '),kind,limit});
const clinical='complaint history background allergies vitals exam labs dx course treatment meds support plan instructions follow alarms pending';
const short='reason encounter period authorized';
const formal='Apenas subsídio ou minuta para revisão. Não atesta fatos, não assina e não substitui o documento oficial.';
mk('urgencia',0,'Atendimento de urgência ou emergência','encounter complaint treatment','encounter '+clinical);
mk('transferencia',0,'Transferência inter-hospitalar','destination reason vitals course','encounter origin destination reason '+clinical+' resource regulation transport');
mk('alta-ps',0,'Sumário de alta do pronto-socorro','encounter course instructions','encounter discharge '+clinical);
mk('admissao',1,'Admissão hospitalar / internação','admission reason exam plan','admission reason '+clinical);
mk('alta',1,'Sumário de alta hospitalar','admission discharge course instructions','admission discharge '+clinical);
mk('transferencia-interna',1,'Transferência interna entre setores','destination reason course','destination reason encounter '+clinical);
mk('evolucao',1,'Evolução clínica diária','encounter course plan','encounter '+clinical);
mk('procedimento',1,'Relatório de procedimento hospitalar','procedure findings','encounter reason procedure findings vitals course treatment support plan instructions pending');
mk('ambulatorio',2,'Consulta ambulatorial ou de especialidade','encounter reason plan','encounter reason '+clinical);
mk('encaminhamento',2,'Guia de referência / carta de encaminhamento','destination reason history','encounter destination reason history background allergies vitals exam labs dx course treatment meds plan pending');
mk('contrarreferencia',2,'Contrarreferência à atenção primária','destination course follow','encounter destination reason dx course treatment meds instructions follow alarms pending');
mk('comparecimento',2,'Declaração de comparecimento (minuta)','encounter time','encounter time','restrito',formal+' Não recomenda afastamento nem inclui dados clínicos.');
mk('exames',2,'Solicitação de exames (minuta)','request reason','encounter reason request manual','externo',formal);
mk('atencao-primaria',2,'Acompanhamento em atenção primária','reason course follow','encounter reason history background exam labs dx treatment meds course plan follow alarms');
mk('coletivo',2,'Cuidados coletivos (modelo sem identificação)','manual','manual','coletivo','Use apenas dados agregados e anônimos. Este modelo não importa dados individuais.');
mk('pediatria',3,'Acompanhamento pediátrico','encounter growth plan','encounter reason growth vaccines history background allergies exam vitals labs dx course treatment plan instructions follow alarms');
mk('neonatal',3,'Evolução em neonatologia / UTIN','encounter neo course support','encounter neo growth history vitals exam labs dx course support treatment meds plan pending');
mk('vacinacao',3,'Situação vacinal para escola (minuta)','encounter vaccines','encounter vaccines authorized manual','externo',formal+' Conferir a caderneta; não deduz vacinação completa.');
mk('aptidao-escolar',3,'Avaliação para aptidão escolar (minuta)','encounter activity authorized','encounter activity function authorized manual','restrito',formal+' O site não conclui aptidão.');
mk('boletim-uti',4,'Boletim clínico de UTI','encounter course support','encounter reason vitals exam labs dx course support treatment meds plan pending');
mk('alta-uti',4,'Sumário de alta da UTI','destination admission discharge course','admission discharge destination reason dx vitals course support labs treatment meds plan instructions pending');
mk('evolucao-final',4,'Evolução final / óbito hospitalar (registro clínico)','encounter course','encounter time admission reason history vitals exam labs dx course treatment support findings authorized','assistencial','Não é Declaração de Óbito; não infere causa, horário ou circunstância da morte.');
mk('circunstanciado',5,'Relatório médico circunstanciado','admission course treatment prognosis','encounter admission reason history labs dx course treatment meds prognosis follow function authorized','externo','Revise a finalidade e o mínimo necessário; inclua CID apenas quando devidamente autorizado ou amparado.');
mk('especializado',5,'Relatório médico especializado','reason history authorized','encounter destination reason history exam labs dx treatment course prognosis function rationale authorized manual','externo','Não conclui diagnóstico, nexo ou prognóstico por conta própria.');
mk('laudo-exame',5,'Registro de resultados para laudo de exame','examDate procedure findings authorized','encounter examDate procedure labs findings authorized manual','externo','Não interpreta exames nem substitui o laudo do profissional responsável.');
mk('parecer',5,'Subsídio para parecer técnico especializado','request reason authorized','destination reason request history exam labs dx authorized manual','externo','A análise, fundamentação e conclusão são do parecerista.');
mk('segunda-opiniao',5,'Segunda opinião / avaliação multidisciplinar','reason history authorized','encounter destination reason background history exam labs dx authorized plan pending','externo','Se houver mais de uma opinião, identifique o autor de cada avaliação.');
mk('ocupacional',6,'Relatório de avaliação ocupacional (subsídio ao ASO)','activity encounter authorized','encounter activity reason history exam labs function authorized manual','externo',formal+' Não emite ASO, aptidão ou inaptidão automaticamente.');
mk('acidente',6,'Relatório clínico de acidente de trabalho','encounter accident course','encounter activity accident history exam labs dx treatment course function follow authorized','externo',formal+' Não substitui CAT nem estabelece nexo causal.');
mk('risco-ocupacional',6,'Subsídio clínico para avaliação de risco ocupacional','activity reason authorized','encounter activity accident reason function authorized manual','externo',formal+' Não substitui avaliação ambiental de periculosidade ou insalubridade.');
mk('esporte',6,'Atestado de aptidão esportiva (minuta)','encounter activity authorized','encounter activity function authorized manual','restrito',formal+' Sem inferência de aptidão ou de liberação.');
mk('pre-esporte',6,'Avaliação pré-participação esportiva','encounter activity exam','encounter activity history background exam vitals labs function authorized plan','externo');
mk('beneficio',7,'Relatório assistencial para benefício previdenciário','reason course function','encounter admission reason history exam labs dx course treatment function prognosis period authorized','externo',formal+' Não substitui a perícia oficial nem concede benefício.');
mk('reavaliacao',7,'Reavaliação clínica para benefício ou reabilitação','encounter course function','encounter reason exam labs dx course treatment function prognosis follow authorized','externo',formal);
mk('afastamento',7,'Atestado de afastamento (minuta)','encounter period authorized',short+' cid','restrito',formal+' Data e número de dias precisam constar do registro ou ser preenchidos pelo médico.');
mk('pericia',7,'Resumo clínico para perícia administrativa ou judicial','destination reason function','encounter destination reason history exam labs dx course function authorized manual','externo',formal+' Não é laudo médico-pericial e não atribui incapacidade ou nexo.');
mk('parecer-pericial',7,'Subsídio documental para parecer pericial','request reason authorized','destination reason request exam labs function authorized manual','externo',formal+' A fundamentação e a conclusão são do profissional competente.');
mk('processo',7,'Relatório para sindicância ou processo administrativo','destination reason authorized','encounter destination reason history exam labs course function authorized manual','externo',formal+' Limite o conteúdo à finalidade do processo.');
mk('escolar',8,'Documento de saúde escolar (minuta)','encounter reason','encounter reason function instructions authorized period manual','restrito',formal+' Não inclua o prontuário integral.');
mk('acessibilidade',8,'Relatório assistencial para acessibilidade ou deficiência','reason function','encounter destination reason history exam labs dx function prognosis authorized manual','externo',formal+' Não certifica elegibilidade para benefício ou documento oficial.');
mk('transporte',8,'Relatório para transporte especial','reason function','encounter destination reason function support authorized period manual','externo',formal+' Não cria indicação de veículo, equipe ou nível de suporte.');
mk('pos-alta',8,'Plano de cuidados pós-alta','instructions follow','encounter discharge course meds instructions follow alarms pending plan');
mk('continuidade',8,'Relatório de continuidade do cuidado','destination course follow','encounter discharge destination reason history dx course treatment meds support instructions follow alarms pending');
mk('acompanhante',8,'Atestado de acompanhamento (minuta)','encounter time period authorized','encounter time period authorized manual','restrito',formal+' Confirme a identidade do acompanhante e o período antes de emitir.');
mk('geral',8,'Relatório médico clínico geral / livre','reason history','encounter destination reason '+clinical+' prognosis function authorized');
const internal='Prontuário interno. Registre somente achados observados, condutas realizadas e orientações realmente prestadas. Não preenche normalidade por padrão.';
const pedi='encounter weight allergies background meds complaint history vitals exam systems neuro labs dx course treatment plan consent instructions alarms follow pending';
mk('anamnese-exame-ped',9,'Anamnese e exame físico pediátrico','encounter history exam','admission '+pedi,'assistencial',internal);
mk('exame-por-sistemas',9,'Exame físico geral e por sistemas','encounter exam','encounter weight vitals exam systems neuro findings dx plan','assistencial',internal);
mk('neuro-tce',9,'Exame neurológico pediátrico após TCE','encounter injury neuro','encounter reason injury history weight vitals exam systems neuro labs dx course treatment plan instructions alarms pending','assistencial',internal+' Não calcula Glasgow nem normalidade de reflexos.');
mk('reavaliacao-clinica',9,'Reavaliação médica após propedêutica','encounter course plan','admission '+pedi,'assistencial',internal);
mk('enfermaria-ped',9,'Evolução diária em enfermaria pediátrica','encounter course plan','admission '+pedi,'assistencial',internal);
const supportForm='Subsídio clínico. Não substitui nem transmite o formulário oficial, não concede autorização e não calcula conduta.';
const clinicalRef='encounter origin reason history exam vitals labs dx course treatment meds plan pending';
mk('referencia-ortopedia',2,'Guia de referência à Ortopedia','reason findingLocal',clinicalRef+' destination injury findingLocal function support','assistencial','Destino do modelo: Ortopedia. Não infere fratura ou urgência.');
mk('referencia-cirurgia-geral',2,'Guia de referência à Cirurgia Geral','reason exam',clinicalRef+' destination findings procedure','assistencial','Destino do modelo: Cirurgia Geral. Não indica cirurgia nem presume avaliação do destino.');
mk('referencia-hospital',0,'Encaminhamento ao hospital de referência','origin destination reason course',clinicalRef+' destination support resource regulation transport','assistencial','Encaminhamento assistencial. Não equivale a aceite de vaga ou transferência já realizada.');
mk('acompanhante-pediatrico',3,'Atestado de acompanhamento pediátrico (minuta)','encounter companion period','encounter companion time period','restrito','Confirma acompanhamento documentado; informe a data e a quantidade de dias. Não atesta doença do acompanhante, afastamento da criança ou abono automático. Referência: CFM 2.381/2024, art. 4º, II; Parecer CRM-MG 195/2019.');
mk('acompanhante-gestante',8,'Atestado de acompanhamento em consulta ou exame da gestante (minuta)','encounter companion period','encounter companion time period','restrito','Use apenas para acompanhamento comprovado. Não divulga condição clínica nem declara direito trabalhista ou abono.');
mk('atestado-saude',8,'Atestado de saúde para finalidade específica (minuta)','encounter reason authorized','encounter reason activity function authorized','restrito','Registra apenas conclusão profissional documentada e a finalidade declarada. Não presume aptidão, liberação ou restrições.');
mk('afastamento-escolar',8,'Atestado de afastamento escolar (minuta)','encounter period authorized','encounter period authorized','restrito','Não adiciona diagnóstico, CID, incapacidade ou período por inferência. Use só quando houver avaliação profissional.');
mk('solicitacao-internacao',1,'Solicitação de internação / vaga hospitalar (subsídio à AIH)','origin reason course resource','encounter origin reason destination resource regulation vitals exam labs dx course treatment support plan pending','assistencial',supportForm);
mk('prorrogacao-internacao',1,'Prorrogação de internação (justificativa clínica)','admission reason course period','admission encounter reason course vitals labs treatment support pending period plan','externo',supportForm);
mk('internacao-circunstanciado',1,'Relatório circunstanciado da internação','admission course treatment prognosis','admission encounter reason history labs dx course treatment meds support prognosis follow function authorized','externo','Diferente da nota de admissão. Inclua diagnóstico/CID somente com autorização expressa; confira a finalidade do documento.');
mk('instrumento-alta',1,'Registro administrativo de alta hospitalar','admission discharge','origin admission discharge destination authorized','restrito','Registro do período e do destino documentados. Não substitui o sumário clínico nem autentica a alta.');
mk('certidao-internacao',1,'Declaração do período de internação (minuta)','admission origin','origin admission discharge time','restrito','Sem história clínica nem diagnóstico. Conferir a data final ou indicar internação em curso somente se registrado.');
mk('anestesia',9,'Registro intraoperatório de anestesia e recuperação','encounter procedure course','encounter admission reason exam vitals procedure support meds findings course plan pending','assistencial','Registro interno baseado no ato documentado. Não libera alta anestésica nem calcula doses.');
mk('operatorio',9,'Descrição operatória / prontuário cirúrgico','encounter procedure findings','encounter reason procedure findings equipment support meds course plan instructions pending','assistencial','Não presume técnica, lateralidade, consentimento, intercorrências ou materiais.');
mk('checklist-cirurgico',9,'Registro de conferência de cirurgia segura','encounter procedure consent','encounter reason procedure findingLocal consent equipment pending plan','assistencial','Não marca conferências como feitas nem substitui o checklist realizado pela equipe.');
mk('tiss-spsadt',2,'SP/SADT de plano de saúde (subsídio à guia TISS)','request reason','encounter origin reason request labs manual','externo',supportForm);
mk('sus-apac',2,'Exame ou procedimento ambulatorial no SUS (subsídio à APAC)','request reason','encounter origin reason request exam labs dx treatment pending','externo',supportForm);
mk('tiss-opme',1,'Solicitação de OPME (subsídio à guia)','procedure equipment reason','encounter reason exam labs findings procedure equipment alternatives pending manual','externo',supportForm);
mk('tiss-quimio',5,'Solicitação de quimioterapia (subsídio TISS)','reason oncology course','encounter origin reason history labs dx treatment course oncology pending','externo',supportForm+' Não prescreve esquemas.');
mk('tiss-radio',5,'Solicitação de radioterapia (subsídio TISS)','reason oncology course','encounter origin reason history labs dx treatment course oncology pending','externo',supportForm+' Não define dose ou fracionamento.');
mk('oncologia-prescricao',9,'Conferência de esquema oncológico previamente prescrito','encounter oncology','encounter history labs treatment meds oncology pending manual','assistencial','Apenas organiza prescrição já registrada. Não gera cálculo, protocolo, via ou programação nem substitui a validação farmacêutica.');
mk('neurodesenvolvimento',3,'Relatório médico de neurodesenvolvimento e aprendizagem','encounter growth function','encounter reason growth history exam labs dx function plan instructions follow','externo','Não substitui avaliação psicopedagógica e não atribui diagnóstico ausente.');
mk('aee',3,'Relatório assistencial para atendimento educacional especializado (AEE)','reason function','encounter reason growth function instructions plan follow','externo','Foque repercussão funcional e recomendações documentadas. Não determina direito ou elegibilidade escolar.');
mk('reabilitacao',5,'Relatório de evolução em reabilitação','admission course function','admission encounter reason history exam function treatment course goals plan follow','externo','Diferencie evolução clínica, objetivos e dados da equipe; não subscreve avaliação alheia.');
mk('gerontologico',5,'Avaliação gerontológica / geriátrica','encounter history function','encounter reason history background function exam meds labs course goals plan follow','externo','Atribua os achados aos profissionais responsáveis. Não infere incapacidade ou perda de autonomia.');
mk('psiquiatria-internacao',5,'Relatório assistencial para avaliação de internação psiquiátrica','reason exam course','encounter destination reason history exam dx treatment course alternatives consent plan authorized','externo','A minuta não indica ou autoriza internação, não define modalidade e não efetua comunicação a autoridade. Use o procedimento oficial.');
mk('dependencia-quimica',5,'Relatório de acompanhamento em álcool e outras drogas','reason history plan','encounter reason history background exam course treatment plan follow','externo','Restrinja as informações à finalidade assistencial. Não deduz dependência, nexo ou incapacidade.');
mk('paliativos',4,'Relatório de cuidados paliativos e metas de cuidado','course goals plan','encounter reason history course goals function support treatment consent plan instructions follow','assistencial','Só registra metas, participantes e decisões documentadas. Não determina limitação terapêutica.');
mk('atencao-domiciliar',2,'Relatório de atenção domiciliar / visita médica','encounter course function','encounter origin reason history exam vitals course function support meds plan instructions follow','assistencial','Não concede elegibilidade a programa ou serviço.');
mk('o2-domiciliar',8,'Relatório de suporte para oxigenoterapia domiciliar','reason labs support','encounter discharge reason labs vitals support course function plan follow','externo','Não prescreve fluxo, dispositivo ou indicação. Relata os dados documentados; o profissional valida o pedido.');
mk('atendimento-prehospitalar',0,'Relatório de atendimento pré-hospitalar / SAMU','encounter course treatment','encounter origin reason accident vitals exam course treatment meds support destination transport pending','assistencial','Não substitui a ficha oficial do serviço nem presume regulação ou aceite.');
mk('ceaf',8,'Relatório de medicamento especializado (subsídio ao LME / CEAF)','request reason alternatives','encounter reason history labs dx course treatment meds request alternatives prognosis','externo',supportForm+' Nenhum esquema, CID ou falha terapêutica é inferido.');
mk('dispensacao-pos-alta',8,'Solicitação assistencial de medicamento para uso domiciliar','discharge request reason','encounter discharge reason history course treatment meds request instructions follow','externo',supportForm+' Não substitui receita.');
mk('do-subsidio',4,'Registro de evolução final para conferência da Declaração de Óbito','encounter course','encounter time origin course findings authorized','assistencial','Não é Declaração de Óbito. Não gera causa, CID, atestado, comunicação ao SIM ou documento de registro civil.');
mk('cobertura-junta',7,'Relatório assistencial para divergência de cobertura / junta médica','destination request reason','encounter destination reason request history labs treatment alternatives course function rationale','externo','Não é parecer da junta, não arbitra cobertura, não protocola e não concede autorização.');
mk('assistencia-judicial',7,'Relatório assistencial para solicitação judicial de cuidado','destination request reason','encounter destination reason request history labs treatment alternatives course function rationale','externo','Não é laudo pericial, não atesta elegibilidade e não ajuíza pedido.');
mk('cat-subsidio',6,'Registro clínico de acidente para subsidiar CAT','encounter accident findings','encounter origin activity accident injury exam findings treatment course function','externo','Não comunica CAT, não reconhece nexo laboral e não substitui o formulário oficial.');
mk('ppp-ltcat',6,'Registro assistencial de exposição (subsídio a PPP / LTCAT)','activity accident','encounter activity accident history exam findings function authorized','externo','Não é PPP ou LTCAT; não certifica exposição, insalubridade, periculosidade ou aposentadoria especial.');
mk('readaptacao',6,'Relatório assistencial para readaptação funcional','activity function authorized','encounter activity reason history exam function authorized follow','externo','Não emite ASO, não define aptidão ou nexo; informe só as limitações documentadas.');
mk('retorno-trabalho',6,'Relatório assistencial para retorno ao trabalho','activity encounter function','encounter activity course function authorized follow','externo','Subsídio à avaliação ocupacional. Não é exame de retorno nem ASO; não libera retorno automaticamente.');
mk('bpc',7,'Relatório assistencial de funcionalidade para BPC','reason function course','encounter admission reason history exam labs course treatment function prognosis authorized','externo','Não é PPP nem parecer da avaliação biopsicossocial; não concede benefício.');
mk('isencoes-fiscais',7,'Resumo clínico para instrução de avaliação de isenções','reason function','encounter destination reason history exam labs function authorized','externo','Apenas subsídio documental; não é perícia, formulário oficial ou declaração de elegibilidade fiscal.');
mk('acidente-transito',7,'Relatório clínico de atendimento após acidente de trânsito','encounter accident findings','encounter origin accident injury history exam labs findings treatment course function','externo','Não é laudo pericial de trânsito ou de seguro; não atribui culpa ou nexo.');
mk('qualidade-agregada',8,'Relatório institucional de qualidade (dados agregados)','manual','manual','coletivo','Use só dados agregados e anônimos, com período, fonte, numerador e denominador. Não importa casos individuais.');
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s_–—-]+/g,' ').trim();
const alias=new Map();for(const [key,v] of Object.entries(F))for(const h of v.slice(1))alias.set(normalize(h),key);
// Preserve source headings; separate statements made by the patient, examination,
 // administered medications and the radiology report from clinical decisions.
const extraHeadings={
 history:['hma','historia da molestia atual','historia da molestia','historia do trauma','resumo da historia clinica'],
 reason:['justificativa do encaminhamento','justificativa da transferencia','justificativa para transferencia','justificativa do pedido','motivo da remocao'],
 treatment:['condutas realizadas','condutas na unidade','condutas realizadas na unidade','condutas realizadas na unidade de origem','terapeutica realizada','tratamento na unidade de origem','manejo inicial','intervencoes realizadas'],
 findingLocal:['exame ortopedico direcionado','exame segmentar ortopedico','exame fisico direcionado','exame local','avaliacao neurovascular','exame neurovascular distal','neurovascular distal'],
 systems:['neurologico','respiratorio','cardiovascular','abdome','abdominal','musculoesqueletico','vascular periferico','geral','cardiopulmonar'],
 labs:['radiografia','radiografias','raio x','rx','tomografia','ultrassonografia','exames complementares realizados'],
 course:['situacao atual','condicao clinica atual','estado atual','evolucao na unidade','exame atual','exame fisico atual','reavaliacoes','reavaliacao atual'],
 consent:['ciencia do responsavel','orientacoes ao acompanhante','orientacoes a familia','consentimento registrado','ciencia e concordancia','consentimento'],
 background:['comorbidade','antecedentes e comorbidades'],
 transport:['condicao para transporte','transporte inter-hospitalar','modalidade de transporte','condicao de transporte'],
 regulation:['regulacao e aceite','aceite da unidade receptora','aceite do destino','numero da regulacao','vaga e aceite','vaga','aceite da vaga','regulacao da vaga'],
 dx:['hipoteses diagnosticas registradas','diagnostico registrado']
};
for(const [k,terms] of Object.entries(extraHeadings))for(const h of terms)alias.set(normalize(h),k);
const handoffIds=new Set(['transferencia','transferencia-interna','referencia-hospital','referencia-ortopedia','referencia-cirurgia-geral','encaminhamento','atendimento-prehospitalar','alta-uti','continuidade','contrarreferencia','alta','alta-ps','admissao','urgencia']);
function relevantSections(t){
 const out=new Set(t.sections);
 if(t.kind==='restrito'||t.kind==='coletivo')return out;
 // A história da moléstia informada entra em todo relatório assistencial, em qualquer formato.
 if(t.kind==='assistencial')for(const k of ['history','complaint'])out.add(k);
 const extend=(ifAny,more)=>{if(ifAny.some(k=>out.has(k)))for(const k of more)out.add(k);};
 extend(['history','complaint'],['chiefSource','onset','baseline','negatives']);
 extend(['history','exam','vitals'],['weight']);
 extend(['exam','findingLocal'],['analgesia','limits']);
 extend(['dx'],['differential']);
 extend(['reason','rationale','plan','request'],['decision']);
 extend(['discharge','transport','regulation'],['statusDischarge']);
 extend(['support'],['devices','surveillance']);
 extend(['meds','treatment'],['reconciliation']);
 extend(['labs','examReport'],['compare']);
 if(t.id==='laudo-exame')out.add('limits');
 extend(['instructions','consent'],['caregiver']);
 extend(['procedure','request'],['proceduresPlanned']);
 if(handoffIds.has(t.id))for(const k of ['chiefSource','onset','baseline','negatives','analgesia','differential','decision','statusDischarge','devices','reconciliation','compare','surveillance','caregiver','limits','attachments'])out.add(k);
 if(['transferencia','transferencia-interna','referencia-hospital','atendimento-prehospitalar','solicitacao-internacao'].includes(t.id))out.add('receiver');
 extend(['exam'],['systems','neuro','findingLocal']);
 extend(['labs'],['examReport']);
 extend(['treatment','procedure'],['medicationsGiven']);
 extend(['course','treatment'],['response']);
 if(handoffIds.has(t.id))for(const k of ['weight','origin','destination','urgency','reason','complaint','history','background','allergies','meds','vitals','exam','systems','neuro','findingLocal','injury','labs','examReport','dx','treatment','medicationsGiven','course','response','support','plan','request','instructions','follow','alarms','pending','consent','function'])out.add(k);
 if(['transferencia','transferencia-interna','referencia-hospital','atendimento-prehospitalar'].includes(t.id))for(const k of ['regulation','transport','resource','logistics'])out.add(k);
 if(t.id==='transferencia')for(const k of ['vaccines','growth','neo'])out.add(k);
 return out;
}
const byId=new Map(T.map(t=>[t.id,t]));
const cleanHeading=s=>s.trim().replace(/^[-#=*\s]+|[-#=*\s]+$/g,'');
const maxLength=65000;
const cidLine=/\bCID(?:\s*[-–]?\s*(?:10|11))?\s*(?:[:=–-]|\s+[A-Z][0-9]{2}\b)/iu;
const piiLine=/^\s*(?:CPF|RG|CNS|cart[aã]o SUS|telefone|celular|endere[cç]o|e-?mail|nome da m[aã]e)\s*[:=]/iu;
function parse(raw){
 if(typeof raw!=='string'||raw.length>maxLength)throw Error('O prontuário ultrapassou o limite de 65.000 caracteres.');
 const current={};let key='sourceNote';
 const qualifiers=new Set(['idade gestacional','apgar','nascimento neonatal','oxigenoterapia','ventilacao','drogas vasoativas','sedacao','monitorizacao','laboratorio','imagem','exames de imagem','exames laboratoriais','data de internacao','inicio do acompanhamento','data de inicio do acompanhamento']);
 const start=(heading,k,value)=>{key=k;const prefix=cleanHeading(heading);if(qualifiers.has(normalize(prefix))){add(k,value?prefix+': '+value:prefix+':');}else if(value)add(k,value);};const add=(k,s)=>{(current[k]??=[]).push(s)};
 for(const row of raw.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n').split('\n')){
  const m=row.match(/^([^:：]{1,76})[:：]\s*(.*)$/u);
  if(m){const k=alias.get(normalize(cleanHeading(m[1])));if(k){start(m[1],k,m[2]);continue;}}
  const h=alias.get(normalize(cleanHeading(row)));
  if(h){start(row,h,'');continue;}
  if(row.trim())add(key,row.trim());else if(current[key]?.length&&current[key].at(-1)!=='')add(key,'');
 }
 return Object.fromEntries(Object.entries(current).map(([k,a])=>[k,a.join('\n').trim()]).filter(([,s])=>s));
}
function format(raw,id,options={}){
 const t=byId.get(id);
 if(!t)throw Error('Selecione um modelo de relatório.');
 if(!raw.trim()&&!(t.kind==='coletivo'&&options.manual?.trim()))throw Error('Cole um trecho do prontuário antes de gerar.');
 let data=parse(raw);
 const clean=(v)=>v?.split('\n').filter(l=>((options.includeCid&&t.kind!=='coletivo'&&t.kind!=='restrito')||!cidLine.test(l))&&(t.kind==='assistencial'||!piiLine.test(l))).join('\n').trim();
 let report=[t.label.replace(/\s*\(minuta\)\s*$/i,'').toLocaleUpperCase('pt-BR')];
 const supplied={};const allowed=new Set(t.sections);
 const fallback=t.kind==='assistencial'&&Object.keys(data).every(k=>['sourceNote','patient','age','birth','encounter','cpf','cid'].includes(k));
 if(t.kind!=='coletivo'){
  for(const k of ['patient','age','birth','cpf']){
   if(k==='cpf'&&!(options.includeCpf&&t.kind!=='restrito'))continue;
   if((k==='age'||k==='birth')&&t.kind!=='assistencial')continue;
   const identified=clean(data[k]);const v=k==='patient'&&t.kind!=='assistencial'?identified?.split('\n')[0]:identified;
   if(v){report.push(F[k][0]+': '+v);supplied[k]=true}
  }
 }
 for(const key of t.sections){
  if(key==='manual'||(key==='cid'&&(!options.includeCid||t.kind==='restrito')))continue;
  if((t.kind==='restrito'||t.kind==='coletivo')&&key==='reason'&&t.id!=='escolar')continue;
  const v=clean(data[key]);if(v&&v.replace(/[\s:.]+/g,'')!==''&&!v.endsWith(':')){report.push(F[key][0]+'\n'+v);supplied[key]=true}
 }
 if(options.includeCid&&t.kind!=='restrito'&&t.kind!=='coletivo'&&!allowed.has('cid')&&data.cid){report.push(F.cid[0]+'\n'+data.cid);supplied.cid=true}
 if(t.kind==='assistencial'&&(options.includeUnclassified||fallback)){const v=clean(data.sourceNote);if(v){report.push('Trecho não classificado (conferir pertinência)\n'+v);supplied.sourceNote=true}}
 if(options.manual?.trim()){report.push(F.manual[0]+'\n'+options.manual.trim());supplied.manual=true;}
 const missing=[...(t.kind==='coletivo'?[]:!supplied.patient?[F.patient[0]]:[]),...t.required.filter(k=>!supplied[k]).map(k=>F[k][0])];
 report.push('Local e data de emissão: ____________________\nMédico(a), CRM/UF e, se aplicável, RQE: ____________________\nContato e endereço profissional: ____________________\nAssinatura do profissional: ____________________');
 return {text:report.join('\n\n'),missing,recognized:Object.keys(supplied).length,unclassified:!!data.sourceNote&&!supplied.sourceNote,kind:t.kind};
}
const formats=[
 {id:'resumido',label:'Gerar relatório resumido em texto simples',description:'Seleciona os fatos centrais, sem cortar frases clínicas nem inventar datas.'},
 {id:'estruturado',label:'Gerar relatório completo e estruturado',description:'Apresenta datas e seções clínicas, com todos os trechos pertinentes ao modelo.'},
 {id:'topicos',label:'Gerar relatório em tópicos',description:'Apresenta cada registro em uma lista cronológica compacta.'},
 {id:'livre',label:'Gerar relatório em texto livre',description:'Apresenta o relato corrido, sem seções clínicas no corpo.'}
];
const qHeaders=new Set(['idade gestacional','apgar','nascimento neonatal','oxigenoterapia','ventilacao','drogas vasoativas','sedacao','monitorizacao','laboratorio','imagem','exames de imagem','exames laboratoriais','data de internacao','inicio do acompanhamento','data de inicio do acompanhamento','remissao','recidiva','estado geral','sn','sistema nervoso','cranio','otoscopia','oroscopia','rinoscopia anterior','linfonodos/pescoco','coong','sr','scv','sd','sl','pele e faneros','autor','medico responsavel','medico avaliador','crm do avaliador','assinatura do avaliador']);
for(const k of ['systems','findingLocal','examReport','chiefSource','onset','baseline','negatives','analgesia','proceduresPlanned','differential','decision','statusDischarge','devices','reconciliation','compare','surveillance','caregiver','receiver','limits','attachments'])for(const [h,v] of alias)if(v===k)qHeaders.add(h);
const anchorKeys=new Set(['encounter','admission','discharge','examDate']);
function readDate(text) {
 const x=text.match(/^(?:em\s+)?(?:(\d{2})[\/.-](\d{2})[\/.-](\d{4})|(\d{4})-(\d{2})-(\d{2}))(?:[T ,]+(?:[àa]s\s+)?(\d{1,2})[:h](\d{2})(?:[:h](\d{2}))?(?:h\b)?)?(?![\d/])(?=\s|[:;,.\]–—-]|$)/iu);
 if(!x)return null;
 const year=Number(x[3]||x[4]),month=Number(x[2]||x[5]),day=Number(x[1]||x[6]),hr=Number(x[7]||0),mn=Number(x[8]||0),sec=Number(x[9]||0);
 if(year<1900||year>2199||hr>23||mn>59||sec>59)return null;
 const ts=new Date(Date.UTC(year,month-1,day,hr,mn,sec));if(ts.getUTCMonth()!==month-1||ts.getUTCDate()!==day)return null;
 const p=n=>String(n).padStart(2,'0');const dayKey=year+'-'+p(month)+'-'+p(day);
 return {dayKey,time:x[7]===undefined?null:p(hr)+':'+p(mn)+(x[9]?':'+p(sec):''),display:p(day)+'/'+p(month)+'/'+year,matched:x[0]};
}
const blankValue=t=>/^(?:[_.–—#*= -]+|\[(?:preencher|informar|a preencher)[^\]]*\])$/iu.test(t.trim());
const titleOnly=s=>!/[.!?]$/.test(s.trim())&&s.split(/\s+/).every(w=>w.length<4||!/^\p{Ll}/u.test(w));
const isDocumentDecoration=s=>(/^relatorio medico(?:\b|$)/u.test(normalize(s))&&titleOnly(s))||/^assinatura(?: do medico assistente)?$|^atenciosamente[,.]?$/u.test(normalize(s));
function splitEvents(raw) {
 const events=[];let anchor=null,key='sourceNote',event=null,prefix='',fieldHeading='',typed='';
 function flush(){if(event?.lines.some(l=>l.trim()))events.push({...event,text:event.lines.join('\n').trim(),index:events.length});event=null;}
 function add(text,d=anchor){if(!event)event={key,stamp:d,lines:[],fieldHeading,typed:fieldHeading?typed:'',prefixed:!!prefix};event.lines.push(text);}
 function heading(s) {
  const inline=s.match(/^([^:：]{1,76})[:：]\s*(.*)$/u);
  if(inline){const name=cleanHeading(inline[1]),k=alias.get(normalize(name));if(k)return {name,k,value:inline[2]};}
  const name=cleanHeading(s),k=alias.get(normalize(name));
  if(k)return {name,k,value:''};
  // Keep an explicitly labeled radiology study together with its findings.
  const match=s.match(/^((?:radiografias?|rx|tomografia|ultrassonografia) (?:de|do|da|dos|das) [^:]{1,95}):\s*(.*)$/iu);
  return match?{name:match[1],k:'labs',value:match[2],showLabel:true}:null;
 }
 function documentedStatement(line){
  if(/^(?:emitid[oa]s?|anexad[oa]s?|apresentad[oa]s?)\s+(?:a\s+)?(?:AIH\b|autoriza[cç][aã]o de interna[cç][aã]o|guia de transfer[êe]ncia)/iu.test(line))return 'logistics';
  if(/^(?:genitor[ao]|m[aã]e|pai|respons[aá]vel|acompanhante|familiar)(?:\s+legal)?\s+(?:devidamente\s+)?(?:esclarecid[oa]|orientad[oa]|informad[oa]|ciente|concorda|recusa)/iu.test(line))return 'consent';
  if(/^(?:apesar d[ae]|ap[oó]s)\s+(?:a\s+)?(?:analgesia|medica[cç][aã]o|interven[cç][aã]o|conduta|terap[êe]utica|imobiliza[cç][aã]o|tratamento)\b/iu.test(line))return 'response';
  return '';
 }
 const rows=raw.replace(/^\ufeff/,'').replace(/\r\n?/g,'\n').split('\n').flatMap(row=>{
  const spans=row.split(/\s+\|\s+/u);
  return spans.length>1&&spans.every(part=>heading(part)?.value)?spans:[row];
 });
 for(const lr of rows){
  let row=lr.trim();if(/^[=#*─_-]+$/.test(row))continue;if(!row){if(event&&event.lines.at(-1)!=='')event.lines.push('');continue;}
  const plain=row.replace(/^[-#=*\s]+/,'');
  if(isDocumentDecoration(plain)||/^(?:identifica[cç][aã]o do paciente)[:：]?$/iu.test(plain)){flush();fieldHeading='';key='sourceNote';prefix='';continue;}
  if(/^(?:registro\s+)?sem\s+(?:data|hora(?:rio)?)(?:\b|$)/.test(normalize(plain))){
   flush();anchor=null;key='sourceNote';prefix='';add(plain,null);continue;
  }
  const stamp=readDate(plain);
  if(stamp){
   flush();anchor=stamp;fieldHeading='';
   const rest=plain.slice(stamp.matched.length).replace(/^\s*[:;–—-]*\s*/,'');
   if(!rest){key='sourceNote';prefix='';continue;}
   if(heading(rest)){row=rest;}else{key='sourceNote';prefix='';add(rest);continue;}
  }
  if(!stamp){
   const tm=plain.match(/^(?:[àa]s\s+)?(\d{1,2})[:h](\d{2})(?:[:h](\d{2}))?\s*(?:[-–—]\s*|:\s+)/iu);
   if(tm&&+tm[1]<24&&+tm[2]<60&&(!tm[3]||+tm[3]<60)){
    flush();const time=tm[1].padStart(2,'0')+':'+tm[2]+(tm[3]?':'+tm[3]:'');
    if(anchor){anchor={...anchor,time};row=plain.slice(tm[0].length);if(!heading(row)){key='sourceNote';fieldHeading='';prefix='';add(row);continue;}}
    else {key='sourceNote';fieldHeading='';prefix='';add(plain,null);continue;}
   }
  }
  const h=heading(row);
  const statement=(!h&&!/^[-•]/u.test(row))?documentedStatement(row):'';
  if(statement){flush();key=statement;fieldHeading='';prefix='';add(row);continue;}
  if(h){
   flush();
   // An identification header is a container, not proof of a name.
   key=h.k;fieldHeading=normalize(h.name);typed=h.name;prefix=h.showLabel||qHeaders.has(fieldHeading)?h.name+': ':'';
   const own=readDate(h.value);if(own&&(['encounter','admission'].includes(key)||(key==='examDate'&&!anchor)))anchor=own; // a data da alta ou do exame vale só para ela
   if(h.value&&!blankValue(h.value)){
    add(prefix+h.value,own||anchor);prefix='';
    if(['author','patient','age','birth','cpf','weight','urgency','origin','destination','time','cid','discharge','examDate','companion'].includes(key)||(key==='consent'&&kinPhrase(h.value))){flush();key='sourceNote';fieldHeading='';}
   }
  }else{
   if(blankValue(row))continue;
   if(!event&&prefix){add(prefix+row);prefix='';}
   else add(row);
  }
 }
 flush();return events;
}
const topicLabel=k=>F[k]?.[0]||'Trecho não classificado';
const hiddenId=/^\s*(?:CPF|RG|CNS|cart[aã]o SUS|telefone|celular|endere[cç]o|e-?mail|nome da m[aã]e)\s*[:=]/iu;
const detailedKeys=['chiefSource','onset','baseline','negatives','analgesia','proceduresPlanned','differential','decision','statusDischarge','devices','reconciliation','compare','surveillance','caregiver','receiver','limits','attachments'];
const profileChecks={
 transferencia:['decision','statusDischarge','devices','receiver','transport','pending'],
 'transferencia-interna':['decision','statusDischarge','devices','receiver','pending'],
 'referencia-ortopedia':['findingLocal','analgesia','response','decision','request','pending'],
 'referencia-cirurgia-geral':['exam','labs','decision','request','pending'],
 'referencia-hospital':['decision','statusDischarge','receiver','transport','pending'],
 'solicitacao-internacao':['decision','resource','statusDischarge','support','regulation'],
 'prorrogacao-internacao':['decision','course','support','pending','plan'],
 'alta':['statusDischarge','reconciliation','instructions','alarms','follow','pending'],
 'alta-ps':['statusDischarge','reconciliation','instructions','alarms','follow','pending'],
 'alta-uti':['statusDischarge','devices','reconciliation','pending','plan'],
 'pos-alta':['reconciliation','instructions','alarms','follow','pending'],
 'neonatal':['neo','growth','devices','surveillance','pending'],
 'boletim-uti':['vitals','devices','response','surveillance','pending'],
 'neuro-tce':['injury','neuro','compare','response','surveillance'],
 'anamnese-exame-ped':['chiefSource','onset','baseline','negatives','limits'],
 'exame-por-sistemas':['vitals','systems','findingLocal','limits'],
 'circunstanciado':['admission','course','treatment','prognosis','function'],
 'internacao-circunstanciado':['admission','course','treatment','prognosis','function'],
 'laudo-exame':['examDate','procedure','compare','limits','authorized'],
 'procedimento':['procedure','findings','response','surveillance','pending'],
 'operatorio':['findingLocal','procedure','findings','equipment','response','pending'],
 'anestesia':['exam','devices','medicationsGiven','response','pending'],
 'segunda-opiniao':['history','compare','differential','decision','limits','plan'],
 'tiss-opme':['equipment','alternatives','decision','pending'],
 'ceaf':['request','alternatives','decision','pending'],
 'reabilitacao':['baseline','function','goals','follow'],
 'paliativos':['goals','consent','caregiver','plan','follow'],
 'aee':['growth','function','instructions','follow']
};
const attentionLabels={
 decision:'fundamento clínico da decisão e vínculo com os achados',
 statusDischarge:'condição clínica na saída ou na remoção',
 devices:'acessos, dispositivos e infusões ainda em curso',
 receiver:'identificação do contato com o destino, se houver',
 reconciliation:'o que foi mantido, suspenso ou alterado no tratamento',
 surveillance:'como e quando reavaliar, se definido',
 pending:'resultados pendentes e responsabilidade pelo seguimento, se registrada',
 request:'o que se solicita ao destinatário e com qual finalidade',
 limits:'limitações do exame ou da avaliação, se pertinentes',
 companion:'identidade do acompanhante, quando exigida',
 compare:'comparação com resultados anteriores, se disponíveis'
};
// Redação do texto corrido (pedido de 23/12 e 26/12/2026): conector simples ou o título que o médico escreveu.
// Nenhuma palavra muda o grau de certeza: hipótese continua hipótese, diagnóstico continua diagnóstico.
const plainKeys=new Set(['sourceNote','manual','history']);
const expand={hd:'Hipótese diagnóstica',ef:'Exame físico',sv:'Sinais vitais',qp:'Queixa principal',hpp:'Antecedentes',muc:'Medicações de uso contínuo',hda:'História clínica',hma:'História clínica',hpi:'História clínica',dn:'Data de nascimento'};
const connectors=new Map(Object.entries({'exame fisico':'Ao exame físico','ef':'Ao exame físico','exame clinico':'Ao exame clínico','exame objetivo':'Ao exame','exame atual':'Ao exame atual','exame fisico atual':'Ao exame físico atual','exame neurologico':'Ao exame neurológico',
 'exames complementares':'Nos exames complementares','exames complementares realizados':'Nos exames complementares','exames':'Nos exames',
 'conduta':'Como conduta','condutas':'Como conduta','evolucao':'Na evolução','evolucao clinica':'Na evolução clínica','reavaliacao':'Na reavaliação','reavaliacao medica':'Na reavaliação','reavaliacao clinica':'Na reavaliação',
 'destino':'Encaminhamento para','unidade de destino':'Encaminhamento para','hospital de destino':'Encaminhamento para','servico de destino':'Encaminhamento para'}));
const keepCase=/^(?:Glasgow|Murphy|Blumberg|Kernig|Brudzinski|Babinski|Las[eè]gue|Doppler|Giordano|Rovsing|Tanner|Apgar|Silverman|Westley|Dra?\.?|Hospital|UPA|UTI|Santa|S[ãa]o|Unidade|Centro|Pronto)(?=\W|$)/u;
const lowerFirst=s=>/^\p{Lu}\p{Ll}/u.test(s)&&!keepCase.test(s)?s[0].toLocaleLowerCase('pt-BR')+s.slice(1):s;
const upperFirst=s=>s&&/^\p{Ll}/u.test(s)&&!/^p[HO]/.test(s)?s[0].toLocaleUpperCase('pt-BR')+s.slice(1):s;
const accents=new Map('história histórico exame físico clínico clínica clínicas neurológico neurológica ortopédico hipótese hipóteses diagnóstico diagnósticos diagnóstica diagnósticas evolução reavaliação reavaliações admissão internação condição situação medicações orientações pendências laboratório radiológica radiológico monitorização reconciliação comparação comunicação família início alergia negativas técnica descrição intercorrências complicações prognóstico limitações duração período gestacional vacinação imunizações função ocupação circunstâncias exposição conclusão avaliação solicitação solicitações questão fundamentação discussão médico responsável informações concordância serviço regulação necessário nível caráter transferência autorização impressão confiabilidade evolução crônica intervenção crânio pescoço respiratório saída infusões critérios restrições terapêutico terapêutica horário destinatário indicação físicos referência referências previstos hábitos fisiológicos seqüência ginecológico oncológico terapêuticos'.split(' ').map(w=>[normalize(w),w]));
const sentenceCase=s=>{const x=/\p{Ll}/u.test(s)||s.length<5?s:s[0]+s.slice(1).toLocaleLowerCase('pt-BR');return x.replace(/\p{L}+/gu,w=>{const k=accents.get(w.toLowerCase());return !k||k===w.toLowerCase()?w:/^\p{Lu}/u.test(w)?k[0].toLocaleUpperCase('pt-BR')+k.slice(1):k;});};
const dateOnly=e=>['encounter','admission','discharge','examDate'].includes(e.key)&&e.stamp&&!e.text.replace(e.stamp.matched,'').replace(/^[^:\d]{1,40}[:：]/u,'').replace(/[\s.;,:–-]+/g,'');
const dateWord={encounter:'Atendimento em ',admission:'Admissão em ',discharge:'Alta em ',examDate:'Exame realizado em '};
const bullet=/^[-•]\s+/u;
const joinLines=lines=>lines.reduce((all,row)=>{const l=bullet.test(row)&&all&&!/[.!?]$/.test(all)?lowerFirst(row.replace(bullet,'')):row.replace(bullet,'');return all?all+(/[.!?;:,]$/.test(all)?' ':!bullet.test(row)&&/^\p{Lu}/u.test(l)?'. ':'; ')+l:l;},'');
function sentence(e){
 const lines=e.text.split('\n').map(l=>l.trim()).filter(Boolean);
 const content=(e.prefixed?joinLines(lines).replace(/^[^:]{1,60}(?=:)/u,sentenceCase):joinLines(lines)),end=/[.!?]$/.test(content)?'':'.',name=normalize(e.fieldHeading||''),words=content.split(/\s+/).length;
 if(e.prefixed||(!name&&e.key!=='manual')||e.key==='manual')return upperFirst(content)+end;
 if(plainKeys.has(e.key)&&words>2)return upperFirst(content)+end;
 if(connectors.has(name)&&(words>1||e.key==='destination'))return connectors.get(name)+(e.key==='destination'?' '+content:', '+lowerFirst(content))+end;
 return (expand[name]||upperFirst(sentenceCase(e.typed||topicLabel(e.key))))+': '+content+end;
}
const brasilia=(now)=>{const v=Object.fromEntries(new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]));return v.day+'/'+v.month+'/'+v.year+' – '+v.hour+':'+v.minute;};
const notInformed=/^(?:dados? )?(?:nao informad[oa]s?|nao documentad[oa]s?|nao consta|sem registro|sem informacao)[.!]?$/u;
// Data e hora do título da transferência: as da história (transferência/relatório citados, ou o último registro com hora);
// sem elas, a emissão no horário de Brasília. O texto continua editável.
function titleMoment(raw,source,now){
 const named=raw.match(/^[\s\-#*]*(?:data(?: e hor[aá](?:rio)?)?|hor[aá](?:rio)?) (?:da transfer[êe]ncia|do relat[óo]rio|de emiss[ãa]o)\s*[:：]\s*(.+)$/imu);
 const own=named&&readDate(named[1].trim());
 if(own?.time)return {text:own.display+' – '+own.time.slice(0,5),fromHistory:true};
 const timed=source.filter(e=>e.stamp?.time).map(e=>e.stamp).sort((a,b)=>a.dayKey.localeCompare(b.dayKey)||a.time.localeCompare(b.time)).at(-1);
 return timed?{text:timed.display+' – '+timed.time.slice(0,5),fromHistory:true}:{text:brasilia(now),fromHistory:false};
}
const bareCid=/^\s*(?:[A-Z]\d{2}(?:\.\d{1,2})?[\s,;/]*)+$/u; // linha só com código, abaixo de "CID:"
const sexLine=/^\s*sexo\s*[:：]\s*(?:feminino|masculino|fem|masc|f|m)\s*\.?\s*$/imu;
const sexOf=raw=>{const v=[...new Set([...raw.matchAll(/^\s*sexo\s*[:：]\s*(f|m)(?:em|asc)?(?:inino|ulino)?\s*\.?\s*$/gimu)].map(x=>x[1].toLowerCase()))];return v.length===1?(v[0]==='f'?'feminino':'masculino'):'';};
const kin=new Map(Object.entries({mae:'da mãe',genitora:'da genitora',avo:'',tia:'da tia',madrasta:'da madrasta',irma:'da irmã',baba:'da babá',pai:'do pai',genitor:'do genitor',tio:'do tio',padrasto:'do padrasto',irmao:'do irmão',responsavel:'de responsável'}));
const kinPhrase=v=>{const x=v.trim().replace(/[.;,]+$/,'').replace(/^(?:a|o)\s+/i,'');if(/^av[óô]$/iu.test(x))return /ó$/iu.test(x)?'da avó':'do avô';return kin.get(normalize(x))||'';};
const symptom=/^(?:tosse|febre|dor(?:es)?|v[oô]mitos?|diarreia|dispneia|desconforto|cefaleia|coriza|exantema|erup[cç][aã]o|crises?|convuls(?:[aã]o|[oõ]es)|sibil[aâ]ncia|chiado|estridor|n[aá]useas?|hiporexia|inapet[eê]ncia|prostra[cç][aã]o|sonol[eê]ncia|irritabilidade|edema|sangramento|epistaxe|hemat[eê]mese|les(?:[aã]o|[oõ]es)|prurido|odinofagia|otalgia|dis[uú]ria|quadro|sintomas?|congest[aã]o|obstru[cç][aã]o|cansa[cç]o|perda|redu[cç][aã]o|recusa|hist[oó]ria|epis[oó]dios?)(?=\W|$)/iu;
const change=/^(?:melhora|piora|persist[eê]ncia|redu[cç][aã]o|aumento|estabilidade|febre|v[oô]mitos?|resposta|novos?|novas?|epis[oó]dios?|manuten[cç][aã]o)(?=\W|$)/iu;
// Transferência inter-hospitalar em texto livre, na ordem do modelo dado pelo Dr. (pedidos de 23/12/2026).
// Cada trecho só existe se a história trouxer o dado. Sem sexo informado, a redação não flexiona gênero.
function transferLetter(events,raw,id){
 const stamped=events.filter(e=>e.stamp).sort((a,b)=>a.stamp.dayKey.localeCompare(b.stamp.dayKey)||(a.stamp.time===null)-(b.stamp.time===null)||(a.stamp.time||'').localeCompare(b.stamp.time||'')||a.index-b.index);
 const undated=events.filter(e=>!e.stamp).sort((a,b)=>a.index-b.index);
 const same=(a,b)=>a&&b&&a.dayKey===b.dayKey&&a.time===b.time;
 const label=s=>s.display+(s.time?' às '+s.time:'');
 const gender=id.sex==='feminino'?'a':id.sex==='masculino'?'o':'';
 const first=stamped[0]?.stamp||null,explicit=new Set();
 {let prev=null;for(const e of events.slice().sort((a,b)=>a.index-b.index)){if(e.stamp&&!same(e.stamp,prev))explicit.add(e);prev=e.stamp||prev;}}
 const S={history:[],care:[],tests:[],follow:[],timeline:[],loose:[],dx:[],after:[],why:[],move:[],author:[]};
 const background=['chiefSource','onset','baseline','background','allergies','negatives','meds','vaccines','growth','neo','consent','companion','personal'];
 const slot=e=>{const k=e.key;
  if(k==='author')return 'author';if(['dx','differential','cid'].includes(k))return 'dx';
  if(['labs','examReport','compare','examDate'].includes(k))return 'tests';
  if(['origin','destination','resource','urgency','regulation','receiver','transport','logistics','attachments','request'].includes(k))return 'move';
  if(k==='reason'||(k==='decision'&&!explicit.has(e)))return 'why';if(background.includes(k))return 'history';
  const later=e.stamp&&!same(e.stamp,first);
  const closing=['decision','plan','surveillance','instructions','follow','alarms','pending','limits','reconciliation','prognosis','function','goals'].includes(k);
  if(later&&(!closing||explicit.has(e)))return 'timeline';
  if(k==='decision')return 'why';if(['complaint','history','admission','encounter'].includes(k))return 'history';
  if(['weight','exam','vitals','systems','neuro','findingLocal','injury','analgesia','treatment','medicationsGiven','support','devices','procedure','findings'].includes(k))return 'care';
  if(['course','response','statusDischarge'].includes(k))return 'follow';
  if(['plan','surveillance','instructions','follow','alarms','pending','limits','reconciliation','prognosis','function','goals'].includes(k))return 'after';
  return '';
 };
 let before='';
 for(const [list,start] of [[stamped,'history'],[undated,first?'loose':'history']]){before=start;let stamp=null;
  for(const e of list){if(e.stamp&&!same(e.stamp,stamp)){stamp=e.stamp;before=same(stamp,first)?'history':'timeline';}
   const k=slot(e)||(e.stamp&&!same(e.stamp,first)?'timeline':before);S[k].push(e);before=k;}
 }
 // abertura
 const take=(k,ok=()=>true)=>{const i=events.findIndex(e=>e.key===k&&ok(e));if(i<0)return null;const e=events[i];for(const x of Object.values(S)){const j=x.indexOf(e);if(j>=0)x.splice(j,1);}return e;};
 const who=id.patient,bits=[];if(id.sex)bits.push('do sexo '+id.sex);
 if(id.age)bits.push(/^\d/.test(id.age)?'de '+id.age:'com idade registrada como '+id.age);
 if(id.birth)bits.push((bits.length?'':'com ')+'nascimento em '+id.birth);if(id.cpf)bits.push('CPF '+id.cpf);
 const oneLine=e=>!/\n/.test(e.text)&&e.text.split(/\s+/).length<4&&/\d/.test(e.text);
 const w=take('weight',e=>oneLine(e));if(w)bits.push((bits.length?'':'com ')+'peso de '+w.text.replace(/^peso(?: atual)?\s*[:：]\s*/iu,'').replace(/[.;,]+$/,''));
 const adm=take('admission',dateOnly),enc=adm?null:take('encounter',dateOnly),open=adm?.stamp||enc?.stamp||first;
 if(adm)bits.push((gender?'admitid'+gender:'com admissão')+' nesta unidade em '+label(adm.stamp));
 else if(enc)bits.push((gender?'atendid'+gender:'com atendimento')+' em '+label(open));
 else if(open)bits.push('com registro em '+label(open));
 const comp=take('consent',e=>['acompanhante','responsavel','acompanhantes'].includes(e.fieldHeading)&&kinPhrase(e.text));
 if(comp)bits.push((gender?'acompanhad'+gender+' ':'na companhia ')+kinPhrase(comp.text));
 let head=bits.length||who?'Paciente'+(who?' '+who+(bits.length?',':''):'')+(bits.length?(who&&!/^(?:de|do|com) /.test(bits[0])?' ':' ')+bits.join(', '):''):'';
 const lead=S.history.find(e=>['history','complaint'].includes(e.key));
 let opening='';
 if(lead&&S.history[0]===lead&&symptom.test(lead.text)){
  opening=(head?head+', ':'Paciente ')+'apresentando '+lowerFirst(joinLines(lead.text.split('\n').map(l=>l.trim()).filter(Boolean)));if(!/[.!?]$/.test(opening))opening+='.';S.history.shift();
 }else if(head)opening=head+'.';
 const tag=e=>{if(dateOnly(e))return dateWord[e.key]+label(e.stamp)+'.';let t=sentence(e);if(e.stamp&&explicit.has(e)&&!same(e.stamp,open)&&!same(e.stamp,first))t=t.replace(/[.]$/,'')+(/[!?]$/.test(t)?' ':' ')+'('+label(e.stamp)+').';return t;};
 const order=(list,keys)=>list.map((e,i)=>({e,i,n:keys.indexOf(e.key)<0?keys.length:keys.indexOf(e.key)})).sort((a,b)=>a.n-b.n||a.i-b.i).map(x=>x.e);
 const out=[];const push=x=>{const t=x.filter(Boolean).join(' ').trim();if(t)out.push(t);};
 push([opening,...S.history.map(tag)]);
 // exame da admissão: só chama de admissão o que tem a data e a hora da admissão documentada
 const atAdmission=e=>adm&&same(e.stamp,adm.stamp);
 push(S.care.map(e=>{const t=tag(e);return e.key==='medicationsGiven'?t.replace(/^(?:Medica[cç][oõ]es|Medicamentos) administrad[ao]s(?: na unidade)?:/iu,'Medicações utilizadas:'):atAdmission(e)&&/^Ao exame físico, /.test(t)?t.replace(/^Ao exame físico, /,'À admissão, ao exame físico, '):t;}));
 if(S.tests.length){const t=S.tests.map(tag);t[0]=t[0].replace(/^Nos exames(?: complementares)?, /,'Exames complementares: ');push(t);}
 push(S.follow.map(tag));
 const groups=[];for(const e of S.timeline){if(same(groups.at(-1)?.stamp,e.stamp))groups.at(-1).rows.push(e);else groups.push({stamp:e.stamp,rows:[e]});}
 for(const g of groups){const c=g.rows[0],re=c.key==='course'&&/^reavaliac/.test(c.fieldHeading||'');
  if(re){const body=joinLines(c.text.replace(/^[^:\n]{1,40}[:：]\s*/u,x=>c.prefixed?'':x).split('\n').map(l=>l.trim()).filter(Boolean));
   push(['Durante reavaliação em '+label(g.stamp)+', '+(change.test(body)?'apresentou ':'')+lowerFirst(body)+(/[.!?]$/.test(body)?'':'.'),...g.rows.slice(1).map(sentence)]);}
  else if(dateOnly(c)&&(g.rows.length===1||['encounter','admission'].includes(c.key)))push([dateWord[c.key]+label(g.stamp)+(g.rows.length>1?':':'.'),...g.rows.slice(1).map(tag)]);
  else push(['Em '+label(g.stamp)+':',...g.rows.map(e=>dateOnly(e)?tag(e):sentence(e))]);}
 push(S.loose.map(tag));
 {const d=order(S.dx,['dx','cid','differential']).map(e=>{const t=tag(e);return /^(?:hd|hipotese|hipoteses|hipotese diagnostica|hipoteses diagnosticas|hipoteses diagnosticas registradas)$/.test(e.fieldHeading)?t.replace(/^[^:]+:\s*/,'HD: '):t;});
  push([...d,...S.after.filter(e=>e.key==='reconciliation').map(e=>e.fieldHeading==='medicacoes mantidas'?'Mantidos: '+tag(e).replace(/^[^:]+:\s*/,''):tag(e)),...S.after.filter(e=>e.key!=='reconciliation').map(tag)]);}
 push(S.why.map(tag));
 const to=S.move.filter(e=>e.key==='destination'),goal=to.length===1&&connectors.get(to[0].fieldHeading)==='Encaminhamento para'&&!/\n|[.;!?].+/.test(to[0].text)?to[0]:null;
 push([...order(S.move.filter(e=>e!==goal),['urgency','resource','origin','request','regulation','destination','receiver','transport','logistics','attachments']).map(tag),'Encaminho para '+(goal?goal.text.replace(/[.;,]+$/,'')+', para ':'')+'continuidade dos cuidados.']);
 push(S.author.map(tag));
 return out;
}
function formatChronological(raw,id,options={}){
 const t=byId.get(id),mode=options.format||'estruturado';
 if(!t||!formats.some(f=>f.id===mode))throw Error('Selecione um tipo e um formato de relatório.');
 if(!raw.trim()&&!(t.kind==='coletivo'&&options.manual?.trim()))throw Error('Cole um trecho do prontuário antes de gerar.');
 parse(raw);const source=splitEvents(raw).map(e=>e.key==='consent'&&e.fieldHeading==='acompanhante'&&t.sections.includes('companion')?{...e,key:'companion'}:e),kind=t.kind,internal=t.group==='Registros internos do prontuário';
 const showCid=!!options.includeCid&&kind!=='restrito'&&kind!=='coletivo';
 const allowed=relevantSections(t);
 const skippedKeys=new Set(['patient','age','birth','cpf']);
 const isNarrative=mode==='resumido'||mode==='livre';
 const who=(k)=>source.find(e=>e.key===k)?.text.split('\n').find(l=>!hiddenId.test(l)&&!cidLine.test(l)&&!blankValue(l))?.trim();
 const isDocument=kind!=='coletivo';
 const freeText=mode==='livre',clinicalReport=kind==='assistencial',freeClinical=freeText&&clinicalReport;
 const cidCode=/\s*[([]?\s*\bCID(?:\s*[-–]?\s*(?:10|11))?\s*[:=–-]?\s*[A-Z][0-9]{2}(?:\.?[0-9A-Z]{1,2})?\b\s*[)\]]?/giu;
 const moment=id==='transferencia'?titleMoment(raw,source,options.now||new Date()):null,letter=id==='transferencia'&&freeText;
 const parts=[id==='transferencia'?'RELATÓRIO MÉDICO DE TRANSFERÊNCIA INTER-HOSPITALAR - '+moment.text:t.label.replace(/\s*\(minuta\)\s*$/i,'').toLocaleUpperCase('pt-BR')];
 // Template notes and review lists stay on screen (hint/note), never in the document.
 if(isDocument){
  const cpfValue=options.includeCpf&&kind!=='restrito'&&/[0-9]/.test(who('cpf')||'')?who('cpf').replace(/[^0-9.\- ]/g,'').trim():'';
  const identity=[];
  if(freeClinical){
   const line=[who('patient')&&'Paciente: '+who('patient').replace(/[.;,]+$/,''),who('age')&&(who('patient')?'':'Idade: ')+who('age').replace(/[.;,]+$/,''),who('birth')&&'nascimento em '+who('birth').replace(/[.;,]+$/,''),cpfValue&&'CPF '+cpfValue].filter(Boolean).join(', ');
   if(line&&!letter)identity.push(upperFirst(line)+'.');
  }else{
   // Relatório assistencial: só o que foi informado. Documento formal: Paciente e CPF são campos do art. 2º da CFM 2.381/2024 e ficam para preencher.
   if(who('patient')||!clinicalReport)identity.push('Paciente: '+(who('patient')||'____________________'));
   if(cpfValue||!clinicalReport)identity.push('CPF do paciente (quando houver): '+(cpfValue||'____________________'));
   if(clinicalReport&&who('age'))identity.push('Idade registrada: '+who('age'));
   if(clinicalReport&&who('birth'))identity.push('Data de nascimento informada: '+who('birth'));
  }
  if(identity.length)parts.push(identity.join('\n'));
 }
 const fallback=kind==='assistencial'&&!source.some(e=>allowed.has(e.key)&&!anchorKeys.has(e.key));
 let unclassified=false;
 const identityLeft=e=>{ // segunda informação de identidade não some
  const first=source.find(x=>x.key===e.key);
  const rest=(e===first?e.text.split('\n').slice(e.text.split('\n').findIndex(l=>l.trim()===who(e.key))+1):e.text===first.text?[]:e.text.split('\n')).filter(l=>l.trim());
  return rest.join('\n');
 };
 const attributable=source.map(e=>freeClinical&&['patient','age','birth'].includes(e.key)?{...e,key:'sourceNote',text:identityLeft(e),fieldHeading:'',stamp:null}:e).filter(e=>{
  if(!e.text)return false;
  if(freeClinical&&e.text.split('\n').every(l=>notInformed.test(normalize(l.includes(':')&&e.prefixed?l.slice(l.indexOf(':')+1):l))))return false;
  if(e.key==='sourceNote'){const ok=kind==='assistencial'&&(freeText||options.includeUnclassified||fallback||!!e.stamp);if(!ok)unclassified=true;return ok;}
  if(skippedKeys.has(e.key)||kind==='coletivo')return false;
  if(e.key==='cid')return showCid;
  if(freeClinical)return true; // relato assistencial em texto livre: nada do que foi informado some
  if(e.key==='dx'&&['circunstanciado','internacao-circunstanciado'].includes(t.id)&&!showCid)return false;
  if(e.key==='author')return internal||clinicalReport;
  if(e.key==='companion'&&kind==='restrito')return allowed.has('companion');
  if(kind==='restrito'&&e.key==='reason'&&!['escolar','atestado-saude'].includes(t.id))return false;
  return allowed.has(e.key);
 }).map(e=>({...e,text:e.text.split('\n').map(l=>clinicalReport&&!showCid&&e.key!=='cid'&&cidLine.test(l)&&l.replace(cidCode,'').replace(/[\s:;,.–-]+/g,'')?l.replace(cidCode,'').trim():l).filter(l=>(showCid||!(cidLine.test(l)||(clinicalReport&&bareCid.test(l)&&source.some(x=>x.key==='cid'))))&&(kind==='assistencial'||!hiddenId.test(l))).join('\n').trim()})).filter(e=>e.text);
 if(options.manual?.trim())attributable.push({key:'manual',text:options.manual.trim(),stamp:null,index:source.length});
 const essential=new Set([...t.required,...detailedKeys,'weight','systems','neuro','injury','consent','author','origin','regulation','transport','resource','findingLocal','companion','equipment','alternatives','goals','oncology','reason','destination','encounter','admission','examDate','discharge','dx','course','treatment','support','instructions','follow','pending','alarms','function','prognosis','authorized','cid','allergies','background','vitals','meds','history','exam','manual','sourceNote','procedure','findings','labs','urgency','response','medicationsGiven','examReport','logistics']);
 let omitted=0;
 const presented=attributable.filter(e=>{
  const keep=mode!=='resumido'||essential.has(e.key)||(clinicalReport&&e.key==='complaint');
  if(!keep)omitted++;return keep;
 });
 const compare=(a,b)=>a.stamp.dayKey.localeCompare(b.stamp.dayKey)||(a.stamp.time===null)-(b.stamp.time===null)||(a.stamp.time||'').localeCompare(b.stamp.time||'')||a.index-b.index;
 const dated=presented.filter(e=>e.stamp).sort(compare);
 const nondated=presented.filter(e=>!e.stamp).sort((a,b)=>a.index-b.index);
 function textLine(e){
  return dateOnly(e)?dateWord[e.key]+e.stamp.display+(e.stamp.time?' às '+e.stamp.time:'')+'.':sentence(e);
 }
 const labelDate=s=>s.display+(s.time?' às '+s.time:'');
 const groups=[];
 for(const e of dated){const stamp=labelDate(e.stamp);if(groups.at(-1)?.label===stamp)groups.at(-1).rows.push(e);else groups.push({label:stamp,rows:[e]});}
 // Assistencial: a falta de data não vira texto. Só separa quando há registros datados antes, para não herdarem a data deles.
 if(nondated.length)groups.push({label:!clinicalReport?'Registros sem data explícita':dated.length?'Demais registros':'',rows:nondated,undated:true});
 if(letter&&(presented.length||who('patient')||who('age')||who('birth')))parts.push(...transferLetter(presented.map(e=>sexOf(raw)&&e.key==='sourceNote'&&sexLine.test(e.text)?{...e,text:e.text.split('\n').filter(l=>!sexLine.test(l)).join('\n').trim()}:e).filter(e=>e.text),raw,{sex:sexOf(raw),patient:who('patient')?.replace(/[.;,]+$/,''),age:who('age')?.replace(/[.;,]+$/,''),birth:who('birth')?.replace(/[.;,]+$/,''),cpf:options.includeCpf&&/[0-9]/.test(who('cpf')||'')?who('cpf').replace(/[^0-9.\- ]/g,'').trim():''}));
 else for(const g of groups){
  const attribution=!internal||clinicalReport?'':g.undated
   ?'Vincular data, hora, autoria, CRM/UF e assinatura a cada avaliação sem data.'
   :g.rows.some(e=>e.key==='author')
    ?'Conferir vínculo da autoria, CRM/UF e assinatura com a avaliação.'
    :'Autor da avaliação, CRM/UF e assinatura: ____________________.';
  if(isNarrative){
   // Data do atendimento, sozinha, vira a abertura do parágrafo em vez de uma frase repetida.
   const opening=g.undated?null:g.rows.find(e=>dateOnly(e)&&['encounter','admission'].includes(e.key)||(dateOnly(e)&&g.rows.length===1));
   let rows=g.rows.filter(e=>e!==opening);
   if(!rows.length){parts.push(dateWord[opening.key]+g.label+'.');continue;}
   const lead=g.undated?'':(opening?dateWord[opening.key]:'Em ')+g.label+': ';
   if(mode==='resumido'){parts.push(lead+rows.map(textLine).join(' '));continue;}
   // Mantém a ordem do original; só o encaminhamento (origem, motivo, destino) e a autoria vão para o fim do mesmo registro.
   const last=k=>['origin','reason','destination','urgency','resource'].includes(k)?1:k==='author'?2:0;
   rows=rows.map((e,i)=>({e,i})).sort((x,y)=>last(x.e.key)-last(y.e.key)||x.i-y.i).map(x=>x.e);
   const theme=k=>['admission','encounter','chiefSource','consent','complaint','history','onset','baseline','background','allergies','negatives','meds','vaccines','growth','neo','sourceNote'].includes(k)?'history':
    ['weight','exam','vitals','systems','neuro','findingLocal','injury','analgesia'].includes(k)?'exam':
    ['treatment','medicationsGiven','support','devices','procedure','findings','reconciliation'].includes(k)?'care':
    ['labs','examReport','compare','examDate'].includes(k)?'tests':
    ['course','response','statusDischarge','dx','differential','plan','surveillance','instructions','follow','alarms','pending','limits'].includes(k)?'assessment':
    ['reason','decision','origin','destination','urgency','resource','request','regulation','receiver','transport','logistics','attachments'].includes(k)?'transfer':k==='author'?k:'';
   const paragraphs=[];
   for(const row of rows){const k=theme(row.key),line=textLine(row);if(paragraphs.length&&(!k||paragraphs.at(-1).k===k))paragraphs.at(-1).text+=' '+line;else paragraphs.push({k,text:line});}
   parts.push(lead+paragraphs.map(p=>p.text).join('\n\n'));
  }
  else if(mode==='topicos')parts.push(g.rows.map(e=>'• '+(!g.undated?g.label+' | ':clinicalReport?'':'Sem data explícita | ')+topicLabel(e.key)+': '+e.text.replace(/\s*\n\s*/g,' ')).join('\n')+(attribution?'\n'+attribution:''));
  else parts.push((g.label?g.label+'\n':'')+g.rows.map(e=>topicLabel(e.key)+':\n'+e.text).join('\n\n')+(attribution?'\n\n'+attribution:''));
 }
 const documentedValue=e=>e.text.split('\n').some(l=>{
  const colon=l.indexOf(':');
  const value=colon>0&&normalize(l.slice(0,colon))===e.fieldHeading?l.slice(colon+1).trim():l.trim();
  return !!value&&!blankValue(value)&&!/^(?:nao informad[oa]s?|nao consta|sem registro|ignorad[oa]|desconhecid[oa]|nao documentad[oa])[.!]?$/u.test(normalize(value));
 });
 const supplied=new Set(presented.filter(documentedValue).map(e=>e.key));
 if(t.id==='acompanhante-pediatrico'){
  if(!supplied.has('companion'))parts.push('Nome do(a) acompanhante: ____________________.');
  if(!supplied.has('period'))parts.push('Quantidade de dias de acompanhamento constatado: ____________________.');
  parts.push('Referência: Resolução CFM 2.381/2024, art. 4º, II; Parecer CRM-MG nº 195/2019 (Processo-consulta nº 175/2019).');
 }
 if(who('patient'))supplied.add('patient');
 const missing=[...(isDocument&&!supplied.has('patient')?['Identificação do paciente']:[]),...t.required.filter(k=>!supplied.has(k)).map(topicLabel)];
 // Optional gaps are never filled with clinical assertions, nor required for export.
 // These are a separate, conditional review of only the chosen document's purpose.
 const sharedChecks={
  'Urgência e emergência':['decision','response','statusDischarge','alarms','pending'],
  'Internação hospitalar':['decision','response','surveillance','reconciliation','pending'],
  'Ambulatório e atenção primária':['onset','baseline','decision','follow','pending'],
  'Pediatria e neonatologia':['growth','baseline','caregiver','follow','alarms'],
  'Terapia intensiva':['devices','response','surveillance','statusDischarge','pending'],
  'Especialidades e pareceres':['compare','limits','decision','function','pending'],
  'Saúde ocupacional e esportiva':['activity','function','limits','follow','authorized'],
  'Previdenciário e judicial':['activity','function','limits','prognosis','rationale'],
  'Documentos e continuidade do cuidado':['decision','reconciliation','instructions','follow','pending'],
  'Registros internos do prontuário':['chiefSource','negatives','response','decision','surveillance']
 };
 const check=(profileChecks[id]||sharedChecks[t.group]||[]).filter(k=>allowed.has(k)&&!supplied.has(k)&&!t.required.includes(k));
 const review=mode!=='resumido'&&kind!=='restrito'&&kind!=='coletivo'?check.slice(0,5).map(k=>attentionLabels[k]||topicLabel(k)): [];
 // Assistencial: sem campo vazio. Documento formal: identificação do médico, data, contato, endereço e assinatura (CFM 2.381/2024, art. 2º).
 if(isDocument&&!clinicalReport)parts.push('Local e data de emissão: ____________________\nNome do(a) médico(a): ____________________\nCRM/UF: ____________________ · RQE (se houver): ____________________\nContato profissional (telefone ou e-mail): ____________________\nEndereço profissional: ____________________\nAssinatura do(a) médico(a): ____________________');
 return {text:parts.join('\n\n'),missing,review,omitsMissingFromBody:clinicalReport,titleFromHistory:moment?moment.fromHistory:null,empty:presented.length===0,
  formalBlanks:isDocument&&!clinicalReport?parts.join('\n').split('\n').flatMap(l=>l.split(' · ')).filter(l=>/_{3,}/.test(l)).map(l=>l.replace(/:?\s*_{3,}\.?.*$/,'').trim()):[],
  leftOut:[...new Set(source.filter(e=>e.text&&!skippedKeys.has(e.key)&&!['sourceNote','cid','author'].includes(e.key)&&!attributable.some(x=>x.index===e.index)).map(e=>topicLabel(e.key)))],
  hiddenCid:clinicalReport&&!showCid&&source.some(e=>cidLine.test(e.text)||e.key==='cid'),recognized:supplied.size,unclassified,kind,omitted,dated:dated.length,undated:nondated.length};
}
// Search the document catalogue only; never inspect patient text or output.
const searchAlias = {
 urgencia:'PA UPA pronto atendimento PS pronto socorro', 'alta-ps':'PA UPA PS pronto atendimento emergência alta médica',
 alta:'sumário de alta epicrise alta médica hospital', 'alta-uti':'UTIP UTIN terapia intensiva cuidados intensivos alta',
 transferencia:'remoção transporte inter hospitalar regulação vaga hospital referência',
 'referencia-hospital':'encaminhamento transferência hospital referência serviço receptor',
 encaminhamento:'referência encaminhar especialidade especialista guia referência interconsulta',
 'referencia-ortopedia':'encaminhamento ortopedista ortopédico ortopedia trauma lesão',
 'referencia-cirurgia-geral':'encaminhamento cirurgião geral parecer cirúrgico',
 contrarreferencia:'retorno UBS posto atenção básica ESF referência inversa',
 'atencao-primaria':'UBS posto saúde atenção básica ESF',
 'atencao-domiciliar':'home care atenção domiciliar visita casa',
 'boletim-uti':'UTIP centro terapia intensiva CTI boletim intensivismo intensivista',
 neonatal:'UTIN recém nascido recém-nascido RN cuidado neonatal bebê prematuro',
 'enfermaria-ped':'internação evolução pediatria criança enfermaria',
 'anamnese-exame-ped':'pediatria consulta pediátrica semiologia história exame físico criança anamnese',
 'exame-por-sistemas':'semiologia exame clínico avaliação física exame segmentar cabeça aos pés',
 'neuro-tce':'trauma craniano neuro neurologia exame cabeça traumatismo cranioencefálico',
 'reavaliacao-clinica':'propedêutica reexame revisão clínica resultado exame',
 acompanhante:'atestado acompanhante responsável mãe pai cuidador acompanhamento',
 'acompanhante-pediatrico':'atestado acompanhante mãe pai responsável cuidador criança filho',
 'acompanhante-gestante':'atestado acompanhante acompanhante pré-natal gravidez',
 comparecimento:'comprovante declaração presença atendimento horas',
 afastamento:'licença repouso dispensa atestado trabalho afastar',
 'afastamento-escolar':'licença repouso dispensa faltas aluno escola atestado',
 ambulatorio:'consulta ambulatório consultório atendimento eletivo',
 admissao:'admissão internação história hospitalar nota de entrada',
 'solicitacao-internacao':'admissão pedido vaga AIH hospital leito',
 'internacao-circunstanciado':'internação relato detalhado evolução alta hospital',
 circunstanciado:'relatório detalhado história evolução prognóstico',
 'laudo-exame':'resultado laudo exames complementares registro',
 geral:'relatório livre narrativa geral história',
 'do-subsidio':'DO falecimento morte óbito evolução final minuta',
 'evolucao-final':'falecimento morte óbito evolução final',
 beneficio:'INSS auxílio previdência incapacidade benefício',
 pericia:'INSS avaliação perícia junta judicial',
 bpc:'LOAS benefício prestação continuada funcionalidade',
 'pre-esporte':'pré participação aptidão teste esportiva pré-participação',
 esporte:'atestado exercício atividade física esporte aptidão',
 'o2-domiciliar':'O2 oxigênio oxigenio oxigenoterapia casa',
 'procedimento':'técnica intervenção pós procedimento',
 'tiss-spsadt':'convênio plano de saúde guia exames procedimento SADT',
 'sus-apac':'SUS APAC alta complexidade procedimento exame',
 ceaf:'LME alto custo farmácia especializada medicamento',
};
const alpha = new Intl.Collator('pt-BR',{sensitivity:'base',numeric:true});
const searchWords=s=>String(s??'').normalize('NFD').replace(/\p{M}+/gu,'').toLowerCase().match(/[a-z0-9]+/g)||[];
const searchStop=new Set(['de','da','das','do','dos','e','em','ao','aos','a','as','o','os','para','por','um','uma']);
const sortedTemplates=[...T].sort((a,b)=>alpha.compare(a.label,b.label)||alpha.compare(a.id,b.id));
const searchIndex=sortedTemplates.map(t=>({t,words:[...new Set(searchWords([t.label,t.id,t.group,searchAlias[t.id]].join(' ')))]}));
function nearWord(a,b){
 if(a===b||b.startsWith(a))return true;
 if(a.length<5||b.length<4||Math.abs(a.length-b.length)>1)return false;
 if(a.length===b.length){
  const d=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])d.push(i);
  return d.length===1||(d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]]);
 }
 if(a.length>b.length)[a,b]=[b,a];
 let i=0;while(i<a.length&&a[i]===b[i])i++;
 return a.slice(i)===b.slice(i+1);
}
function searchTemplates(query=''){
 const terms=searchWords(String(query).slice(0,120)).filter(x=>!searchStop.has(x));
 return searchIndex.filter(({words})=>terms.every(q=>words.some(w=>nearWord(q,w)))).map(({t})=>t);
}
return {fields:F,templates:T,groups,searchTemplates,parse,format,formatChronological,readDate,splitEvents,formats,maxLength};
});
