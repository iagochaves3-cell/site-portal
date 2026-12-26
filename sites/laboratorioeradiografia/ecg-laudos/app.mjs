import {preparePhoto} from './fototeca.mjs';
import {presentEcgReport} from './formato-laudo.mjs';
import {localMode,appendTraceReview} from './laudar-local.mjs';
import {reviewLabel,reviewRequired,reviewRule,reviewAvailability,sources,reviewedReferences} from './ecg-referencias.mjs';
import { readEcgImage as scanPhoto } from './ecg-foto-browser.mjs';
import { clinicalContext } from './ecg-skill.mjs';
import { pdf, docx } from './export.mjs';
import { inspectTrace, reconcile } from './workflow.mjs';
import { calculateIntervals, calculateGrid, generateReport, formatNumber } from './ecg.mjs';
const $ = id => document.getElementById(id);
const sections = [
  ['02','Dados e registro',[
    {name:'patientName',label:'Identificação do paciente (opcional)',wide:true,placeholder:'Nome ou identificação'},
    {name:'sex',label:'Sexo registrado',options:[['','Não informado'],['F','Feminino'],['M','Masculino'],['other','Outro / não especificado']]},
    {name:'examDate',label:'Data do exame',type:'date'},
    {name:'examTime',label:'Hora do exame (opcional)',type:'time'},
    {name:'quality',label:'Qualidade técnica',options:[['','Não informada'],['Adequada para análise','Adequada para análise'],['Limitada por artefatos','Limitada por artefatos'],['Registro incompleto','Registro incompleto'],['Inadequada para análise','Inadequada para análise']]},
    {name:'leads',label:'Derivações disponíveis',wide:true,placeholder:'Ex.: 12 derivações',suggestions:['12 derivações','6 derivações','3 derivações','Derivação única']},
    {name:'speedMmS',label:'Velocidade do traçado',options:[['','Conferir no exame'],['25','25 mm/s'],['50','50 mm/s']]},
    {name:'gainMmMv',label:'Ganho do traçado',options:[['','Conferir no exame'],['5','5 mm/mV'],['10','10 mm/mV'],['20','20 mm/mV']]}
  ]],
  ['03','Ritmo e medidas',[
    {name:'rhythm',label:'Ritmo',placeholder:'Selecione ou descreva',suggestions:['Sinusal','Fibrilação atrial','Flutter atrial','Juncional','Atrial ectópico','Estimulado por marca-passo','Ritmo não definido']},
    {name:'rhythmRegularity',label:'Regularidade',options:[['','Não informada'],['regular','Regular'],['irregular','Irregular']]},
    {name:'heartRate',label:'Frequência cardíaca',numeric:true,unit:'bpm'},
    {name:'rrMs',label:'RR medido',numeric:true,unit:'ms',placeholder:'Opcional'},
    {name:'prMs',label:'Intervalo PR',numeric:true,unit:'ms'},
    {name:'qrsMs',label:'Duração do QRS',numeric:true,unit:'ms'},
    {name:'qtMs',label:'Intervalo QT',numeric:true,unit:'ms'},
    {name:'axis',label:'Eixo do QRS',placeholder:'Graus ou descrição'}
  ]],
  ['04','Descrição e conclusão',[
    {name:'pWave',label:'Onda P',wide:true,placeholder:'Morfologia e relação com o QRS',suggestions:['Morfologia e orientação preservadas, precedendo cada QRS','Ausência de ondas P identificáveis']},
    {name:'qrsMorphology',label:'Morfologia do QRS',wide:true,placeholder:'Progressão de R, ondas Q, condução e outros achados',suggestions:['Morfologia preservada e progressão de R adequada','Bloqueio de ramo direito','Bloqueio de ramo esquerdo']},
    {name:'st',label:'Segmento ST',wide:true,placeholder:'Descreva o achado e as derivações',suggestions:['Sem desvios significativos do segmento ST']},
    {name:'tWave',label:'Onda T',wide:true,placeholder:'Descreva o achado e as derivações',suggestions:['Morfologia e orientação preservadas']},
    {name:'previousComparison',label:'Comparação com exame anterior',wide:true,placeholder:'Preencha somente se houver comparação'},
    {name:'notes',label:'Outras observações',wide:true,type:'textarea',placeholder:'Limitações e achados adicionais'},
    {name:'conclusion',label:'Conclusão médica',wide:true,type:'textarea',placeholder:'Registre sua conclusão a partir do conjunto do exame'},
    {name:'reviewerName',label:'Nome do responsável (opcional)',placeholder:'Preenchimento pelo profissional'},
    {name:'reviewerRegistration',label:'Registro profissional (opcional)',placeholder:'CRM / UF'}
  ]]
];
function makeField(config) {
  const label=document.createElement('label'); label.className='field'+(config.wide?' wide':''); label.htmlFor='field-'+config.name;
  const title=document.createElement('span');title.textContent=config.label;label.append(title);
  const control=document.createElement(config.options?'select':config.type==='textarea'?'textarea':'input');
  control.name=config.name;control.id='field-'+config.name;
  if(config.options) for(const [value,text] of config.options){const option=document.createElement('option');option.value=value;option.textContent=text;control.append(option);}
  else { if(config.type==='textarea'){control.rows=config.name==='conclusion'?3:2;control.maxLength=4000;}else {control.type=config.type||'text';control.maxLength=700;}control.placeholder=config.placeholder||'—';if(config.numeric)control.inputMode='decimal'; }
  if(config.suggestions){const list=document.createElement('datalist');list.id='list-'+config.name;for(const value of config.suggestions){const option=document.createElement('option');option.value=value;list.append(option);}control.setAttribute('list',list.id);label.append(list);}
  if(config.unit){const wrapper=document.createElement('div');wrapper.className='unit-input';const unit=document.createElement('small');unit.textContent=config.unit;wrapper.append(control,unit);label.append(wrapper);}else label.append(control);
  return label;
}
const initial = document.createElement('section');
initial.className = 'card';
initial.innerHTML = '<div class="section-heading"><div><span class="number">02</span><h2>Idade, peso e sintomas</h2></div></div><div class="fields"></div><p id="ecg-population" role="status"></p>';
for (const field of [
 {name:'ageValue',label:'Idade',numeric:true},{name:'ageUnit',label:'Unidade da idade',options:[['years','Anos'],['months','Meses'],['days','Dias']]},
 {name:'weight',label:'Peso',numeric:true,unit:'kg'},{name:'clinicalContext',label:'Sintomas',type:'textarea',wide:true,placeholder:'Descreva os sintomas ou informe “sem sintomas”'}
]) initial.querySelector('.fields').append(makeField(field));
$('initial-context').append(initial);
for(const [number,title,fields] of sections){const card=document.createElement('section');card.className='card';card.id='section-'+number;const heading=document.createElement('div');heading.className='section-heading';heading.innerHTML=`<div><span class="number">${number}</span><h2>${title}</h2></div>`;const grid=document.createElement('div');grid.className='fields';for(const field of fields)grid.append(makeField(field));card.append(heading,grid);$('form-sections').append(card);}
const metrics=document.createElement('div');metrics.innerHTML='<div class="qtc" aria-live="polite"><div><span>QTc · Bazett</span><output id="qtc-bazett">—</output></div><div><span>QTc · Fridericia</span><output id="qtc-fridericia">—</output></div></div><p id="rr-base" class="helper"></p><div class="check-row"><label><input type="checkbox" name="wideQrs">QRS largo identificado</label><label><input type="checkbox" name="ventricularPacing">Estimulação ventricular</label></div><details class="grid-helper"><summary>Converter medidas do papel</summary><p class="helper">Use distâncias físicas em mm e confira a calibração acima. O zoom da imagem não serve como escala.</p><div id="grid-fields" class="fields"></div><p id="grid-results" class="grid-output" aria-live="polite"></p></details>';$('section-03').append(metrics);
for(const field of [{name:'rrMm',label:'Distância RR (mm)'},{name:'durationMm',label:'Duração (mm)'},{name:'amplitudeMm',label:'Amplitude (mm)'}])$('grid-fields').append(makeField({...field,numeric:true}));
const form=$('ecg-form'),editor=$('report-text');
const referenceCheck=$('reference-reviewed');
$('laudar-local-mode').textContent=localMode;
const hasReviewedReferences=()=>reviewedReferences(referenceCheck.checked);
$('reference-label').textContent=reviewLabel;
$('reference-rule').textContent=reviewRule;
$('reference-availability').textContent=reviewAvailability;
for(const source of sources){
 const li=document.createElement('li'),link=document.createElement('a');
 link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=source.label;
 li.append(link,document.createTextNode(' · '+source.kind+': '+source.scope));
 $('ecg-references-list').append(li);
}

let generatedSnapshot=null,generatedText='',fileURL=null,selectedFile=null,ocr=null,scanController=null,invalidTrace=false,approvedSnapshot=null,approvedText='',traceRequest=0,traceRevision=0,tracePending=false,generatedTraceRevision=0,toastTimer,confirmationResolve;
function contextInfo(d){return clinicalContext({age:d.ageValue,ageUnit:d.ageUnit,weight:d.weight,context:d.clinicalContext});}
function readData(){const d=Object.fromEntries(new FormData(form).entries()); d.population=({Neonatal:'neonatal',Pediátrica:'pediatric',Adulta:'adult'})[contextInfo(d).category.label]??'';d.wideQrs=form.elements.wideQrs.checked;d.ventricularPacing=form.elements.ventricularPacing.checked;return d;}
function snapshot(){return JSON.stringify([readData(),traceRevision]);}
function hasFormData(){return [...form.elements].some(e=>e.name&&!['ageUnit','reportFormat','referenceReviewed'].includes(e.name)&&(e.type==='checkbox'?e.checked:e.value.trim()));}
function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>{$('toast').hidden=true;},4500);}
function outputMeasure(id,value){const node=$(id);node.replaceChildren();if(value===null||!Number.isFinite(value)){node.textContent='—';return;}node.append(document.createTextNode(formatNumber(value)));const unit=document.createElement('small');unit.textContent='ms';node.append(unit);}
function messages(id,list,tag){const node=$(id);node.replaceChildren();for(const value of list){const e=document.createElement(tag);e.textContent=value;node.append(e);}}
const staleReport=()=>generatedSnapshot!==null&&generatedSnapshot!==snapshot();
const exportReady=()=>hasReviewedReferences()&&!!editor.value.trim()&&!staleReport()&&!tracePending&&!invalidTrace&&approvedSnapshot===snapshot()&&approvedText===editor.value;
function refreshState(){
 const present=!!editor.value.trim(),stale=staleReport(),ready=exportReady();
 $('generate-report').disabled=tracePending;
 $('generate-reviewed').disabled=tracePending||invalidTrace;
 for(const id of ['copy-full','copy-line','print-report','download-txt','download-pdf','download-docx'])$(id).disabled=!ready;
 $('stale-message').hidden=!stale;
 $('report-state').textContent=tracePending?'Conferindo anexo':invalidTrace?'Arquivo inválido':stale?'Revisão necessária':!present?'Aguardando dados':ready?'Conferência profissional registrada':'Rascunho — exportação indisponível';
}
function refreshCalculations(showChecks=hasFormData()){
  const data=readData(),intervals=calculateIntervals(data),grid=calculateGrid(data),report=hasReviewedReferences()?generateReport(data):{errors:[],warnings:[]};
  const info=contextInfo(data);
  $('ecg-population').textContent=info.category.status==='valid'?info.category.label:info.category.reason;
  outputMeasure('qtc-bazett',intervals.QTcBazett);outputMeasure('qtc-fridericia',intervals.QTcFridericia);
  $('rr-base').textContent=intervals.rrMs===null?'Informe QT e FC ou RR para calcular o QTc.':`Base do cálculo: RR ${formatNumber(intervals.rrMs)} ms, ${intervals.rrSource==='measured'?'medido e informado':'estimado a partir da FC'}.`;
  const values=[];if(grid.rrMs!==null)values.push(`RR: ${formatNumber(grid.rrMs)} ms · FC: ${formatNumber(grid.heartRate)} bpm`);if(grid.durationMs!==null)values.push(`Duração: ${formatNumber(grid.durationMs)} ms`);if(grid.amplitudeMv!==null)values.push(`Amplitude: ${formatNumber(grid.amplitudeMv,3)} mV`);
  $('grid-results').textContent=values.join(' | ')||grid.warnings.join(' ')||'Selecione a calibração e informe uma medida.';
  const invalid={...intervals.fieldErrors,...grid.fieldErrors};for(const e of form.elements){if(!e.name)continue;if(invalid[e.name]){e.setAttribute('aria-invalid','true');e.setAttribute('aria-describedby','validation-errors');}else{e.removeAttribute('aria-invalid');e.removeAttribute('aria-describedby');}}
  const errors=[...new Set([...report.errors,...grid.errors])],warnings=[...new Set([...report.warnings,...grid.warnings])];messages('validation-errors',errors,'p');messages('warnings-list',warnings,'li');$('checks-panel').hidden=!showChecks||(!errors.length&&!warnings.length);refreshState();return {report,errors};
}
function confirmAction(title,message,accept){$('confirm-title').textContent=title;$('confirm-message').textContent=message;$('confirm-accept').textContent=accept;$('confirm-dialog').showModal();$('confirm-cancel').focus();return new Promise(resolve=>{confirmationResolve=resolve;});}
function closeConfirmation(accepted){$('confirm-dialog').close();confirmationResolve?.(accepted);confirmationResolve=undefined;}
$('confirm-cancel').addEventListener('click',()=>closeConfirmation(false));$('confirm-accept').addEventListener('click',()=>closeConfirmation(true));$('confirm-dialog').addEventListener('cancel',e=>{e.preventDefault();closeConfirmation(false);});
function changeExamination(event){
 if(['patientName','ageValue','ageUnit','weight','clinicalContext','examDate','examTime','sex'].includes(event.target.name))referenceCheck.checked=false;
 if(event.target!==$('trace-reviewed')&&event.target!==$('report-format'))$('trace-reviewed').checked=false;
 approvedSnapshot=null;
 refreshCalculations();
}
form.addEventListener('input',changeExamination);form.addEventListener('change',changeExamination);
form.addEventListener('submit',async event=>{
 event.preventDefault();if(event.submitter?.disabled||$('confirm-dialog').open)return;
 if(!hasReviewedReferences()){toast(reviewRequired);referenceCheck.focus();return;}
 const reviewed=event.submitter?.id==='generate-reviewed';
 const examined=snapshot(),{report,errors}=refreshCalculations(true),data=readData(),info=contextInfo(data);
 if(!reviewed&&(!selectedFile||selectedFile.mime==='application/pdf'||invalidTrace)){toast('Anexe uma foto válida do ECG. PDFs estão disponíveis para conferência manual.');return;}
 if(!reviewed&&!info.valid){toast('Confira os dados demográficos informados. Campos ausentes podem ficar em branco.');return;}
 if(reviewed&&(!info.valid||!$('trace-reviewed').checked||!data.conclusion?.trim()||!data.quality||data.quality==='Inadequada para análise'||invalidTrace)){
  toast('Para liberar a exportação, confira o traçado, informe a qualidade técnica e registre sua conclusão.');return;
 }

 if(errors.length){toast('Confira os valores indicados antes de montar o laudo.');$('checks-panel').scrollIntoView({behavior:'smooth',block:'center'});return;}
 const evidence=ocr?.usable?ocr.report:(ocr?.report??'Medidas impressas insuficientes ou não lidas. Use a revisão profissional do traçado original.');
 const coverage=data.quality==="Registro incompleto"?"partial":undefined;
 const raw=reviewed
  ? appendTraceReview(report.full.replace('\nDESCRIÇÃO\n', '\n'+[...info.lines,'','DESCRIÇÃO',''].join('\n')),{coverage})
  : appendTraceReview(['ECG · Rascunho para revisão profissional',...info.lines,'',evidence].join('\n'),{coverage,leads:data.leads,printed:Boolean(ocr?.usable)});
 const fresh=presentEcgReport(raw,$('report-format').value,{date:data.examDate,time:data.examTime});

 if(generatedSnapshot!==null&&generatedTraceRevision!==traceRevision){
  if(!await confirmAction('O anexo do exame mudou','As medidas são manuais. Confirme que elas e a conclusão correspondem ao exame atual antes de atualizar o laudo.','Confirmar conferência'))return;
  if(tracePending||snapshot()!==examined){toast('O exame mudou. Revise e monte de novo.');return;}
 }
 let next=reconcile(generatedText,editor.value,fresh);
 if(generatedSnapshot!==null&&next.conflict){
  if(!await confirmAction('Há edições nos mesmos trechos','Suas edições permanecem no editor. Copie manualmente o trecho que deseja preservar ou cancele. “Substituir texto” usa os campos atuais e descarta as edições manuais conflitantes.','Substituir texto'))return;
  if(tracePending||snapshot()!==examined){toast('O exame mudou. Revise e monte de novo.');return;}
  next={text:fresh,conflict:false};
 }
 editor.value=next.text;generatedText=fresh;generatedSnapshot=examined;generatedTraceRevision=traceRevision;
 approvedSnapshot=reviewed?examined:null;approvedText=reviewed?editor.value:'';
 editor.hidden=false;$('report-empty').hidden=true;refreshState();toast(reviewed?'Laudo atualizado com a conferência informada.':'Rascunho preparado. A conclusão depende da revisão profissional.');
 if(window.matchMedia('(max-width:780px)').matches)$('report-state').scrollIntoView({behavior:'smooth',block:'start'});
});
editor.addEventListener('input',()=>{approvedSnapshot=null; $('trace-reviewed').checked=false; refreshState();});
async function copyReport(oneLine){if(!exportReady())return;const text=oneLine?editor.value.replace(/\s+/g,' ').trim():editor.value;if(!text.trim())return;try{await navigator.clipboard.writeText(text);}catch{const temp=document.createElement('textarea');temp.value=text;temp.className='copy-fallback';document.body.append(temp);temp.select();const ok=document.execCommand('copy');temp.remove();if(!ok){editor.focus();editor.select();toast('Selecione e copie o texto com o comando do seu dispositivo.');return;}}toast(oneLine?'Laudo copiado em uma linha.':'Laudo completo copiado.');}
$('copy-full').addEventListener('click',()=>copyReport(false));$('copy-line').addEventListener('click',()=>copyReport(true));
function preparePrint(){$('print-text').textContent=exportReady()?editor.value:'Nenhum laudo atualizado para imprimir. Confira os campos e reconcilie o texto.';}
window.addEventListener('beforeprint',preparePrint);window.addEventListener('afterprint',()=>{$('print-text').textContent='';});
$('print-report').addEventListener('click',()=>{if(!exportReady())return;preparePrint();window.print();});
for(const [extension,type,bytes] of [
 ['txt','text/plain;charset=utf-8',text=>text],
 ['pdf','application/pdf',text=>pdf(text,globalThis.ReportFont).bytes],
 ['docx','application/vnd.openxmlformats-officedocument.wordprocessingml.document',docx]
])$('download-'+extension).addEventListener('click',()=>{
 if(!exportReady())return;
 try{const url=URL.createObjectURL(new Blob([bytes(editor.value)],{type}));const a=document.createElement('a');a.href=url;a.download='laudo-ecg.'+extension;a.click();setTimeout(()=>URL.revokeObjectURL(url),15000);toast('Arquivo gerado localmente.');}
 catch(e){toast(e.message);}
});
function removeTrace() {referenceCheck.checked=false;traceRequest++;scanController?.abort();scanController=null;ocr=null;invalidTrace=false;approvedSnapshot=null;$('trace-reviewed').checked=false;$('ocr-status').textContent='Valores impressos nítidos podem ser transcritos localmente. PDF disponível para revisão manual.';tracePending=false;if(selectedFile)traceRevision++;$('trace-preview').replaceChildren();$('expanded-trace').replaceChildren();if(fileURL)URL.revokeObjectURL(fileURL);fileURL=null;selectedFile=null;$('trace-file').value='';$('trace-view').hidden=true;$('dropzone').hidden=false;$('file-name').textContent='';if($('trace-dialog').open)$('trace-dialog').close();refreshState();}
function makePreview(expanded=false){const box=document.createElement('div');if(!selectedFile||!fileURL)return box;if(selectedFile.mime==='application/pdf'){const object=document.createElement('object');object.type='application/pdf';object.data=fileURL;object.setAttribute('aria-label','PDF local do traçado de ECG');const link=document.createElement('a');link.href=fileURL;link.target='_blank';link.rel='noopener';link.className='pdf-link';link.textContent='Abrir PDF local em outra janela';box.append(object,link);}else{const image=document.createElement('img');image.alt='Traçado de ECG selecionado para conferência visual';image.src=fileURL;if(expanded)image.style.width=`${$('trace-zoom').value}%`;image.addEventListener('error',()=>toast('Não foi possível exibir essa imagem. Confira o arquivo.'));box.append(image);}return box;}
async function openTrace(file){
 if(!file)return;
 removeTrace();
 const request=++traceRequest;tracePending=true;traceRevision++;refreshState();
 $('ocr-status').textContent='Conferindo arquivo no navegador…';$('trace-file').value='';

 let nextURL;
 try{
  file=await preparePhoto(file,30*1024*1024);
  if(request!==traceRequest)return;
  const mime=await inspectTrace(file);
  if(request!==traceRequest)return;
  nextURL=URL.createObjectURL(file.type===mime?file:file.slice(0,file.size,mime));
  if(mime!=='application/pdf'){const test=new Image();test.src=nextURL;await test.decode();}
  if(request!==traceRequest)return;
  selectedFile={file,mime};fileURL=nextURL;nextURL=null;
  $('file-name').textContent=file.name;$('trace-preview').replaceChildren(makePreview());$('trace-view').hidden=false;
  if(mime==='application/pdf'){$('ocr-status').textContent='PDF aberto. Confira o traçado manualmente; a leitura automática usa fotos PNG, JPEG ou WebP.';return;}
  $('ocr-status').textContent='Transcrevendo valores impressos localmente…';
  scanController=new AbortController();
  try {
   const result=await scanPhoto(file,scanController.signal);
   if(request!==traceRequest)return;
   ocr=result;
   $('ocr-status').textContent=result.usable?'Valores impressos transcritos para conferência. Não foram medidos no traçado.':'Não foi possível confirmar medidas impressas suficientes. Envie uma foto mais nítida ou confira o traçado manualmente.';
  } catch(error) {
   if(request===traceRequest)$('ocr-status').textContent=error.message;
  }
 }catch(e){if(request===traceRequest){invalidTrace=true;$('ocr-status').textContent='Arquivo ilegível ou inválido. Selecione outro traçado.';toast(e instanceof Error&&e.name==='Error'?e.message:'Não foi possível ler o arquivo. Confira o formato e a integridade.');}}
 finally{if(nextURL)URL.revokeObjectURL(nextURL);if(request===traceRequest){tracePending=false;refreshState();}}
}
$('trace-file').addEventListener('change',event=>openTrace(event.target.files?.[0]));$('remove-trace').addEventListener('click',removeTrace);$('dropzone').addEventListener('dragover',e=>{e.preventDefault();$('dropzone').classList.add('dragging');});$('dropzone').addEventListener('dragleave',()=>$('dropzone').classList.remove('dragging'));$('dropzone').addEventListener('drop',e=>{e.preventDefault();$('dropzone').classList.remove('dragging');openTrace(e.dataTransfer.files?.[0]);});
$('expand-trace').addEventListener('click',()=>{if(!selectedFile)return;$('trace-zoom').value='100';$('zoom-value').textContent='100%';$('trace-zoom').disabled=selectedFile.mime==='application/pdf';$('expanded-trace').replaceChildren(makePreview(true));$('trace-dialog').showModal();});$('trace-zoom').addEventListener('input',e=>{$('zoom-value').textContent=`${e.target.value}%`;const image=$('expanded-trace').querySelector('img');if(image)image.style.width=`${e.target.value}%`;});
$('clear-exam').addEventListener('click',async()=>{if((hasFormData()||editor.value||selectedFile)&&!await confirmAction('Iniciar um novo exame?','Os campos, o arquivo e o texto deste exame serão removidos da sessão. Copie ou imprima antes de continuar.','Limpar exame'))return;form.reset();removeTrace();editor.value='';editor.hidden=true;$('report-empty').hidden=false;generatedSnapshot=null;generatedText='';$('print-text').textContent='';refreshCalculations(false);window.scrollTo({top:0,behavior:'smooth'});toast('Exame limpo. Você pode iniciar um novo laudo.');});
$('sources-open').addEventListener('click',()=>$('sources-dialog').showModal());document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>$(button.dataset.close).close()));
window.addEventListener('pagehide',()=>{form.reset();removeTrace();editor.value='';editor.hidden=true;$('report-empty').hidden=false;generatedSnapshot=null;generatedText='';$('print-text').textContent='';refreshCalculations(false);});
window.addEventListener('beforeunload',event=>{if(hasFormData()||editor.value||selectedFile){event.preventDefault();event.returnValue='';}});
refreshCalculations(false);
