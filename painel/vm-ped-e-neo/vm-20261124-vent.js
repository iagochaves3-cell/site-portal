// Aritmética, não prescrição nem ajuste de ventilador. Entradas sem identidade de paciente.
// Todas as funções são determinísticas e não guardam estado nem arredondam intermediários.
const field=(id,label,unit)=>({id,label,unit});
const cond=(id,label)=>({id,label});
const F={
 weight:field('weight','Peso explicitamente escolhido','kg'), target:field('target','VT ponderal informado','mL/kg'),
 vt:field('vt','Volume corrente do ciclo','mL'), ve:field('ve','VT expirado','mL'), vi:field('vi','VT inspirado','mL'),
 dead:field('dead','Espaço morto para o mesmo ciclo','mL'), rate:field('rate','Frequência respiratória total','irpm'),
 ti:field('ti','Tempo inspiratório','s'), plat:field('plat','Pressão de platô','cmH₂O'),
 peep:field('peep','PEEP total, não a programada','cmH₂O'), pip:field('pip','Pressão inspiratória de pico','cmH₂O'),
 flow:field('flow','Fluxo inspiratório constante','L/s'), compliance:field('compliance','Complacência','mL/cmH₂O'),
 resistance:field('resistance','Resistência','cmH₂O/(L/s)'), fio2:field('fio2','FiO₂ em porcentagem (ex.: 60, não 0,60)','%'),
 map:field('map','Pressão média das vias aéreas','cmH₂O'), pao2:field('pao2','PaO₂ de amostra arterial','mmHg'),
 spo2:field('spo2','SpO₂ em porcentagem','%'), height:field('height','Altura ou comprimento medido','cm')
};
const stat=cond('passiveOcclusions','Sem esforço relevante, platô e PEEP total obtidos por oclusões válidas, sem fuga relevante.');
const resistance=cond('constantFlow','Fluxo inspiratório constante no ciclo medido, platô válido e sem esforço ou fuga relevantes.');
const cycle=cond('matchedCycle','As medidas são do mesmo ciclo ou de uma janela estável e comparável.');
const arterial=cond('arterial','O valor informado é PaO₂ arterial; medidas e suporte são contemporâneos.');
const pulse=cond('pulse','Sinal de oximetria confiável e medidas contemporâneas. Este índice não classifica PARDS sozinho.');
const pair=(value,substituted,reverse)=>({value,substituted,reverse});
const show=x=>Number.isFinite(x)?String(Number(x.toPrecision(12))).replace('.',','):String(x);
const p=(x,label)=>{if(x<=0)throw Error(label+' deve ser maior que zero.');return x;};
const nn=(x,label)=>{if(x<0)throw Error(label+' não pode ser negativo.');return x;};
const hi=(x,upper,label)=>{if(x>upper)throw Error(label+' está fora da faixa.');return x;};
const fr=x=>p(x,'Frequência respiratória');
const fi=x=>{if(x<21||x>100)throw Error('Informe FiO₂ na faixa de 21 a 100 em porcentagem.');return x/100;};
const sp=x=>p(hi(x,100,'SpO₂'),'SpO₂');
const delta=({plat,peep})=>p(nn(plat,'Platô')-nn(peep,'PEEP total'),'Diferença entre platô e PEEP total');
const time=({rate,ti})=>{const c=60/fr(rate);if(ti<=0||ti>=c)throw Error('Ti deve ser maior que zero e menor que o tempo total do ciclo.');return [c,c-ti];};
const num=(raw)=>{
 if(typeof raw==='number'){if(Number.isFinite(raw))return raw;throw Error('Informe número finito.');}
 if(typeof raw!=='string'||!/^[-+]?\d+(?:[.,]\d+)?$/.test(raw.trim()))throw Error('Informe um número sem separador de milhares, sem unidade e sem notação científica.');
 const n=Number(raw.trim().replace(',','.'));if(!Number.isFinite(n))throw Error('Informe número finito.');return n;
};
const def=(id,title,formula,unit,inputs,conditions,run)=>({id,title,formula,unit,inputs,conditions,run});
const rules=[
 def('vt-abs','Volume corrente absoluto','peso × VT-alvo','mL',[F.weight,F.target],[],({weight:w,target:t})=>{const z=p(w,'Peso')*p(t,'VT-alvo');return pair(z,show(w)+' × '+show(t),'VT ponderal = '+show(z/w)+' mL/kg');}),
 def('vt-kg','Volume corrente ponderal','VT ÷ peso','mL/kg',[F.vt,F.weight],[],({vt:v,weight:w})=>{const z=p(v,'VT')/p(w,'Peso');return pair(z,show(v)+' ÷ '+show(w),'VT absoluto = '+show(z*w)+' mL');}),
 def('ve','Ventilação-minuto','VT expirado × FR total ÷ 1.000','L/min',[F.ve,F.rate],[cycle],({ve:v,rate:r})=>{const z=p(v,'VT expirado')*fr(r)/1000;return pair(z,show(v)+' × '+show(r)+' ÷ 1.000','VT expirado = '+show(z*1000/r)+' mL');}),
 def('va','Ventilação alveolar','(VT expirado − espaço morto) × FR total ÷ 1.000','L/min',[F.ve,F.dead,F.rate],[cycle],({ve:v,dead:d,rate:r})=>{if(nn(d,'Espaço morto')>p(v,'VT expirado'))throw Error('Espaço morto não pode exceder o VT expirado.');const z=(v-d)*fr(r)/1000;return {...pair(z,'('+show(v)+' − '+show(d)+') × '+show(r)+' ÷ 1.000','VT expirado = '+show(z*1000/r+d)+' mL'),...(z===0?{notice:'Espaço morto igual ao VT expirado: zero matemático, confira as medidas.'}:{})};}),
 def('cycle','Tempo total do ciclo','60 ÷ FR','s',[F.rate],[],({rate:r})=>{const z=60/fr(r);return pair(z,'60 ÷ '+show(r),'FR = '+show(60/z)+' irpm');}),
 def('te','Tempo expiratório','(60 ÷ FR) − Ti','s',[F.rate,F.ti],[],(d)=>{const [c,z]=time(d);return pair(z,'(60 ÷ '+show(d.rate)+') − '+show(d.ti),'Ti = '+show(c-z)+' s');}),
 def('ie','Relação inspiração/expiração','Ti : Te, normalizada para 1 : Te/Ti','razão',[F.rate,F.ti],[],(d)=>{const [c,t]=time(d),z=t/d.ti;return {...pair(z,show(d.ti)+' : '+show(t),'Ti = '+show(c/(1+z))+' s; Te = '+show(c-c/(1+z))+' s'),display:'1 : '+show(z)};}),
 def('dp','Driving pressure estática','Pplat − PEEP total','cmH₂O',[F.plat,F.peep],[stat],d=>{const z=delta(d);return pair(z,show(d.plat)+' − '+show(d.peep),'Pplat = '+show(z+d.peep)+' cmH₂O');}),
 def('crs','Complacência estática','VT ÷ (Pplat − PEEP total)','mL/cmH₂O',[F.vt,F.plat,F.peep],[stat,cycle],d=>{const dp=delta(d),z=p(d.vt,'VT')/dp;return pair(z,show(d.vt)+' ÷ ('+show(d.plat)+' − '+show(d.peep)+')','VT = '+show(z*dp)+' mL');}),
 def('resistance','Resistência inspiratória','(PIP − Pplat) ÷ fluxo em L/s','cmH₂O/(L/s)',[F.pip,F.plat,F.flow],[resistance,cycle],d=>{const z=nn(nn(d.pip,'PIP')-nn(d.plat,'Platô'),'Diferença entre PIP e platô')/p(d.flow,'Fluxo');return pair(z,'('+show(d.pip)+' − '+show(d.plat)+') ÷ '+show(d.flow),'PIP = '+show(z*d.flow+d.plat)+' cmH₂O');}),
 def('tau','Constante de tempo teórica','resistência × (complacência ÷ 1.000)','s',[F.resistance,F.compliance],[cond('comparable','Resistência e complacência são aplicáveis à mesma avaliação estável.')],d=>{const z=p(d.resistance,'Resistência')*p(d.compliance,'Complacência')/1000;return pair(z,show(d.resistance)+' × ('+show(d.compliance)+' ÷ 1.000)','Complacência = '+show(z*1000/d.resistance)+' mL/cmH₂O');}),
 def('oi','Índice de oxigenação','FiO₂ decimal × pressão média × 100 ÷ PaO₂','índice',[F.fio2,F.map,F.pao2],[arterial],d=>{const n=fi(d.fio2)*p(d.map,'Pressão média')*100,z=n/p(d.pao2,'PaO₂');return pair(z,show(d.fio2/100)+' × '+show(d.map)+' × 100 ÷ '+show(d.pao2),'PaO₂ = '+show(n/z)+' mmHg');}),
 def('osi','Índice de saturação de oxigênio','FiO₂ decimal × pressão média × 100 ÷ SpO₂ (%)','índice',[F.fio2,F.map,F.spo2],[pulse],d=>{const n=fi(d.fio2)*p(d.map,'Pressão média')*100,z=n/sp(d.spo2);return pair(z,show(d.fio2/100)+' × '+show(d.map)+' × 100 ÷ '+show(d.spo2),'SpO₂ = '+show(n/z)+' %');}),
 def('pf','Relação PaO₂/FiO₂','PaO₂ ÷ FiO₂ decimal','mmHg',[F.pao2,F.fio2],[arterial],d=>{const f=fi(d.fio2),z=p(d.pao2,'PaO₂')/f;return pair(z,show(d.pao2)+' ÷ '+show(f),'PaO₂ = '+show(z*f)+' mmHg');}),
 def('sf','Relação SpO₂/FiO₂','SpO₂ (%) ÷ FiO₂ decimal','índice',[F.spo2,F.fio2],[pulse],d=>{const f=fi(d.fio2),z=sp(d.spo2)/f;return pair(z,show(d.spo2)+' ÷ '+show(f),'SpO₂ = '+show(z*f)+' %');}),
 def('leak','Vazamento ventilatório','(VT inspirado − VT expirado) ÷ VT inspirado × 100','%',[F.vi,F.ve],[cycle],d=>{const i=p(d.vi,'VT inspirado'),e=nn(d.ve,'VT expirado');if(e>i)throw Error('VT expirado maior que o inspirado; confira sensores, janela e medições.');const z=(i-e)/i*100;return pair(z,'('+show(i)+' − '+show(e)+') ÷ '+show(i)+' × 100','VT expirado = '+show(i*(1-z/100))+' mL');}),
 def('bsa','Superfície corporal (Mosteller)','√[(altura × peso) ÷ 3.600]','m²',[F.height,F.weight],[],d=>{const z=Math.sqrt(p(d.height,'Altura')*p(d.weight,'Peso')/3600);return pair(z,'√[('+show(d.height)+' × '+show(d.weight)+') ÷ 3.600]','Peso = '+show(z*z*3600/d.height)+' kg');})
];
const freeze=o=>{if(o&&typeof o==='object'&&!Object.isFrozen(o)){for(const v of Object.values(o))freeze(v);Object.freeze(o);}return o;};
export const catalog=freeze(rules.map(({run,...metadata})=>metadata));
const byId=new Map(rules.map(r=>[r.id,r]));
export function calculate(id,rawInputObject={},conditionsObject={}){
 const rule=byId.get(id);
 if(!rule)return {ok:false,error:'Calculadora não identificada.'};
 try{
  if(!rawInputObject||!conditionsObject)throw Error('Entradas ausentes.');
  const input=Object.fromEntries(rule.inputs.map(f=>{
   try{return [f.id,num(rawInputObject[f.id])];}catch(e){throw Error(f.label+': '+e.message);}
  }));
  // Condição de validade não confirmada não trava o cálculo: vira alerta (só na tela).
  const alertas=rule.conditions.filter(c=>conditionsObject[c.id]!==true).map(c=>({nivel:'aviso',texto:'Condição não confirmada: '+c.label}));
  const r=rule.run(input);
  if(!Number.isFinite(r.value)||r.value<0||/Infinity|NaN/.test(r.reverse))throw Error('Resultado fora da faixa numérica representável.');
  return {ok:true,unit:rule.unit,alertas,...r,...((id==='osi'||id==='sf')&&(input.spo2<88||input.spo2>97)?{notice:'O índice é apenas aritmético; SpO₂ fora de 88–97% não se aplica aos critérios de saturação do PALICC-2.'}:{})};
 }catch(e){return {ok:false,error:e.message};}
}