// No clinical data are fetched externally. Reviewed, bounded derivations from the attached workbook.
export const registered = {
 'b416-1':{rule:'para',pick:[['p2084',32,'mL']],src:['Base!B416/K416','Catálogo ANVISA Completo (555)!G413/M413','Base Seleção Apresentações!A2084:C2084'],review:'Via oral, após conferir idade, alergia, risco hepático e outros produtos com paracetamol. A planilha diverge no teto diário (60 ou 75 mg/kg); a conferência usa o menor teto e não automatiza gotas.'},
 'b286-1':{rule:'ibu',pick:[['p1433',20,'mL'],['p1434',30,'mL']],src:['Base!B286/K286','Catálogo ANVISA Completo (555)!G284/M284','Base Seleção Apresentações!A1433:C1434'],review:'Usar apenas na indicação informada, quando necessário. Confirmar tolerância e hidratação, função renal, antecedente de reação a AINEs e risco de sangramento. Gotas não convertidas por divergência de gotejadores.'},
 'b341-1':{rule:'lora',pick:[['p1682',1,'mL'],['p1683',1,'mL']],src:['Base!B341/K341','Base Seleção Apresentações!A1682:C1683'],review:'Xarope via oral. Rinite alérgica ou urticária crônica conforme a indicação registrada; reavaliar se uso prolongado. Não importar a duração de outro diagnóstico.'},
 'b42-1':{rule:'oma',pick:[['p172',50,'mL'],['p173',80,'mL'],['p174',100,'mL']],src:['Base!B42/K42','Motor de cálculo!B42/AC42/AU42','Catálogo 1.500 Diagnósticos PDF!B1014:I1014','Matriz 10.000 Esquemas (1500Dx)!A6059:V6059','Base Seleção Apresentações!A172:C174'],review:'Amoxicilina via oral somente se antibiótico indicado na avaliação da otite média aguda. Conferir alergia, necessidade de ajuste renal e concentração depois de reconstituir conforme o frasco.'},
 'b42-4':{rule:'pne',pick:[['p172',50,'mL'],['p173',80,'mL'],['p174',100,'mL']],src:['Base!E42/N42','Motor de cálculo!E42/AF42/AX42','Base Seleção Apresentações!A172:C174'],review:'Somente pneumonia comunitária típica, não complicada e ambulatorial, a partir de 3 meses, conforme o cenário da base. Reavaliar se piorar ou não responder.'},
 'b405-3':{rule:'gea',pick:[['p2009',0.8,'mL'],['p2024',0.4,'mL']],src:['Base!D405/M405','Base Seleção Apresentações!A2009:C2009 e A2024:C2024'],review:'Dose oral única para facilitar reidratação em caso selecionado. Conferir QT, interações, eletrólitos, suspeita de obstrução e diarreia predominante. A ficha veda cópia como esquema domiciliar repetido.'},
};
export const diagnostic={
 'DX-1010':[{id:'b42-1',label:'Tratamento etiológico, quando antibiótico estiver indicado'},{id:'b286-1',label:'Controle sintomático de dor ou febre, se necessário'}],
 'DX-1360':[{id:'b341-1',label:'Controle sintomático da rinite alérgica'}],
 'DX-1361':[{id:'b341-1',label:'Controle sintomático da rinite alérgica'}],
};
export const clinicalReview = Object.freeze({
 'b416-3': Object.freeze({
  ruleId:'posologia-paracetamol-neonatal-100',
  classification:'missing-rule-data',
  release:'do-not-release',
  headline:'Febre neonatal: avaliação urgente, não posologia domiciliar.',
  context:'Em menores de 3 meses, temperatura de 38 °C ou mais indica alto risco de doença grave. A melhora da febre após antitérmico não exclui doença grave.',
  prerequisites:'Para analgesia neonatal, uma prescrição assistencial exige protocolo neonatal aplicável, idade gestacional ao nascer, idade pós-natal em dias e idade pós-menstrual. Conferir peso atual, indicação, horário e quantidade de todas as doses nas últimas 24 horas, contraindicações, produto, via e graduação da seringa. Este formulário só coleta anos e meses completos.',
  presentation:'A apresentação p2083 (“Solução 100 mg/mL”) carece de identificação do produto e da via. A suspensão oral brasileira de 100 mg/mL e a solução para infusão de 10 mg/mL têm usos e concentrações distintos. Não usar o volume ou a seringa de outra apresentação, nem converter em gotas. A linha original da planilha aparece abaixo como referência, não como instrução.',
  sources:Object.freeze([
   ['NICE NG143 · febre em menores de 3 meses','https://www.nice.org.uk/guidance/ng143/chapter/Recommendations#assessment-of-risk-of-serious-illness'],
   ['Queensland Health · paracetamol neonatal, revisão de 2026','https://www.health.qld.gov.au/__data/assets/pdf_file/0028/994231/nmq-paracetamol.pdf'],
   ['Kenvue · suspensão oral brasileira de 100 mg/mL e acesso à bula','https://www.tylenol.com.br/produtos/infantil/tylenol-bebe']
  ].map(Object.freeze))
 })
});
const qty=s=>{let t=String(s??'').trim().replace(',','.');return /^\d+(?:\.\d+)?$/.test(t)?Number(t):NaN};
export function patient(weight,years,months){const w=qty(weight), y=qty(years),m=qty(months);return w>=0.5&&w<=150&&Number.isInteger(y)&&y>=0&&y<18&&Number.isInteger(m)&&m>=0&&m<12?{w,age:y*12+m}:null}
const err=(why)=>({why});
// Alertas (nunca travam): nível 'aviso', 'teto' ou 'critico'. Só para a tela; não entram em family() nem na cópia.
const fmtA=(n,max=2)=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:max}).format(n);
function alertaTeto(valor,max,w,unid,rotulo){if(!(max>0)||!(valor>max+1e-8))return null;const kg=w>0?valor/w:NaN,mult=valor/max;
 return mult>=2?{nivel:'critico',texto:`CRÍTICO: ${fmtA(kg,3)} mg/kg${unid==='mg/24 h'?'/dia':'/dose'} = ${mult.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})}× o máximo (${fmtA(max,1)} ${unid}) · ${rotulo}`}
  :{nivel:'teto',texto:`${rotulo} acima do teto: ${fmtA(max,1)} ${unid} (calculado ${fmtA(valor,1)} ${unid}${Number.isFinite(kg)?' = '+fmtA(kg,3)+' mg/kg':''})`};}
// P1: a ficha neonatal (b416-3) calcula pela regra 'para'; concentrações conforme o rótulo das apresentações vinculadas.
const reviewRule={'b416-3':{rule:'para',pick:[['p2083',100,'mL'],['p2084',32,'mL']]}};
export function calculate(ind,pres,p,opts={}){
 const alerts=[],warn=(texto,nivel='aviso')=>{if(texto)alerts.push(typeof texto==='object'?texto:{nivel,texto})};
 const reviewKey = ind === clinicalReview['b416-3'].ruleId ? 'b416-3' : ind;
 const review=Object.hasOwn(clinicalReview, reviewKey)?clinicalReview[reviewKey]:null;
 if (review) {
   warn(review.headline + ' ' + review.context);
   if(pres==='p2083')warn(review.presentation);
 }
 const conf=registered[ind]??(review?reviewRule[reviewKey]:undefined),choice=conf?.pick.find(a=>a[0]===pres);
 if(!p||!Number.isFinite(p.w)||p.w<0.5||p.w>150||!Number.isInteger(p.age)||p.age<0||p.age>215)return err('Preencha peso e idade em anos e meses completos.');
 if(!conf)return err('A planilha não traz uma regra reconciliada para este esquema. A indicação permanece disponível para consulta.');
 if(!choice||choice[1]<=0)return err('A apresentação selecionada não tem conversão conferida para este esquema oral.');
 const {w,age}=p;let low,high,mg,day,interval,times,duration='',asNeeded=false,home=true,context='';
 switch(conf.rule){
 case 'para':
  if(age<3)warn('Neste ramo de febre/dor, não há cálculo domiciliar para menores de 3 meses. Febre de 38 °C ou mais nessa faixa exige avaliação urgente; para analgesia, use protocolo assistencial específico.');
  interval=opts.interval===4?4:6;day=Math.min(w*60,4000);times=4;low=w*10;high=Math.min(w*15,1000,day/times);mg=high;asNeeded=true;context='febre ou dor';break;
 case 'ibu':
  if(age<6)warn('A aba Base limita este esquema de febre e dor a partir de 6 meses.');
  interval=opts.interval===8?8:6;times=24/interval;day=w*40;low=w*5;high=Math.min(w*10,400,day/times);mg=high;asNeeded=true;context='febre ou dor';break;
 case 'lora':
  if(age<24)warn('A aba Base informa idade mínima de 2 anos.');
  interval=24;times=1;mg=age>=156||w>30?10:5;low=high=day=mg;context='controle dos sintomas alérgicos';break;
 case 'oma':
  if(age<6)warn('O esquema da aba Base começa aos 6 meses.');
  interval=12;times=2;mg=Math.min(w*45,1000);low=Math.min(w*40,1000);high=mg;day=2000;
  duration=age<24||opts.severe==='yes'?'10 dias':opts.severe==='no'?(age<72?'7 dias':'5 dias'):'';
  context='otite média aguda';break;
 case 'pne':
  if(age<3)warn('O esquema da aba Base começa aos 3 meses.');
  interval=12;times=2;low=high=mg=Math.min(w*45,1000);day=2000;duration='5 dias';context='pneumonia típica não complicada, em tratamento ambulatorial';break;
 case 'gea':
  if(age<6||w<8)warn('O ramo oral começa aos 6 meses e em 8 kg.');
  times=1;low=high=mg=day=w<=15?2:w<=30?4:8;interval=0;home=false;context='facilitar a reidratação em caso selecionado';warn('Uso em avaliação assistencial; não vira instrução domiciliar.');break;
 default:return err('Esquema sem regra numérica.');
 }
 if(![low,high,mg,day].every(Number.isFinite)||low>high)return err('Os limites da regra não comportam este resultado.');
 if(mg>high+1e-8)warn(alertaTeto(mg,high,w,'mg/dose','Dose'));
 if(mg*times>day+1e-8)warn(alertaTeto(mg*times,day,w,'mg/24 h','Dose diária'));
 const c=choice[1],vol=mg/c;
 if(!Number.isFinite(vol)||Math.abs(vol*c-mg)>1e-8)return err('Não foi possível conferir a conversão inversa.');
 const measure=qty(opts.measure),actual=measure*c;
 // P5: o volume medido fora da faixa vira alerta; só um número inválido impede a cópia.
 const measurable=opts.measure!==undefined&&/^\d+(?:[.,]\d{1,2})?$/.test(String(opts.measure).trim())&&measure>0;
 if(measurable){
  if(actual>high+1e-8)warn(alertaTeto(actual,high,w,'mg/dose','Dose conferida pelo volume'));
  else if(actual<low-1e-8&&!(opts.auto&&low-actual<=0.1*c+1e-8))warn(`Dose conferida pelo volume abaixo da faixa: ${fmtA(actual,2)} mg (faixa ${fmtA(low,2)} a ${fmtA(high,2)} mg/dose).`);
  if(actual*times>day+1e-8)warn(alertaTeto(actual*times,day,w,'mg/24 h','Dose diária conferida'));
 }
 // P7: OMA sem gravidade informada copia com 'duração: definir'.
 const durationToDefine=conf.rule==='oma'&&!duration;
 if(durationToDefine)warn('Gravidade da otite não informada: duração a definir.');
 return {mg,low,high,day,interval,times,duration,durationToDefine,asNeeded,context,home,vol,conc:c,measure:measurable?measure:null,actual:measurable?actual:null,effectiveDay:measurable?actual*times:null,copy:measurable,alerts};
}
export const fmt=(n,max=3)=>new Intl.NumberFormat('pt-BR',{maximumFractionDigits:max}).format(n);
export function family(name,label,r){
 if(!r?.copy||!r.measure)return '';
 let usage=r.asNeeded?'Se a criança tiver febre ou dor, dê':'Dê';
 let details=r.asNeeded?` Se precisar repetir, aguarde pelo menos ${r.interval} horas. Não ultrapasse ${r.times} doses em 24 horas.`:r.interval?` Repita a cada ${r.interval} horas${r.duration?' por '+r.duration:r.durationToDefine?' (duração: definir)':''}.`:' Dose única.';
 return `${name}\nApresentação: ${label.replace(/\s+/g,' ').trim()}.\n${usage} ${fmt(r.measure,2)} mL pela boca por dose.${details}`;
}
