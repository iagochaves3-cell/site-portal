// Implementação local, sem servidor: habilidade Laudo de ECG, revisão 1.0.0.
const n = new Intl.NumberFormat("pt-BR",{maximumFractionDigits:3});
const units = {dia:"dias",dias:"dias",mes:"meses","mês":"meses",meses:"meses",ano:"anos",anos:"anos",days:"dias",months:"meses",years:"anos"};
const operationalMax={dias:47482,meses:1560,anos:130};
const allowed=(value) => typeof value==="string" && /^\d{1,5}(?:[.,]\d{1,3})?$/.test(value.trim()) ? Number(value.trim().replace(",",".")) : NaN;
const lineText=(value) => typeof value==="string"?value.trim().replace(/\s+/g," "):"";
export const skillVersion="1.0.0";
export function classifyAge(value,unit) {
  const u=typeof unit==="string"&&Object.hasOwn(units,unit)?units[unit]:null;
  if(!u) return {label:"Indeterminada",status:"invalid",reason:"Unidade de idade inválida. Selecione dias, meses ou anos."};
  if(value==="")return {label:"Não informada",status:"missing",reason:"Informe a idade no momento do exame."};
  const age=allowed(value);
  if(!Number.isFinite(age)||age>operationalMax[u])return {label:"Indeterminada",status:"invalid",reason:"Idade inválida. Confira o valor e a unidade."};
  let label;
  if(u==="dias"){
    if(age<28)label="Neonatal";
    else if(age<6573)label="Pediátrica";
    else if(age>=6575)label="Adulta";
    else return {label:"Indeterminada",status:"ambiguous",reason:"Informe se já completou 18 anos; os dias isolados não resolvem este limite."};
  }else{
    if(age<1)return {label:"Indeterminada",status:"ambiguous",reason:"Informe a idade em dias para confirmar a faixa etária."};
    label=age>=(u==="meses"?216:18)?"Adulta":"Pediátrica";
  }
  return {label,status:"valid",age,unit:u,reason:""};
}
export function clinicalContext({age="",ageUnit="dias",weight="",context=""}={}) {
  const category=classifyAge(age,ageUnit);
  const kg=allowed(weight), weightOk=weight===""||(Number.isFinite(kg)&&kg>=.01&&kg<=500);
  const s=lineText(context);
  const errors=[
    ...(category.status==="invalid"||category.status==="ambiguous"?[category.reason]:[]),
    ...(!weightOk?["Peso inválido. Confira o valor em kg."]:[]),
    ...(s.length>900?["Queixa ou contexto clínico excede 900 caracteres."]:[]),
  ];
  return {category,valid:errors.length===0,errors,lines:[
    "Categoria etária: "+category.label+(category.status==="valid"?".":" ("+category.reason+")"),
    "Idade informada: "+(category.status==="valid"?n.format(category.age)+" "+category.unit:category.status==="missing"?"não informada":"a confirmar")+".",
    "Peso informado: "+(weightOk&&weight!==""?n.format(kg)+" kg":"não informado")+".",
    "Sintomas/contexto informados: "+(s.length<=900&&s?s:"não informados")+".",
    ...(category.label==="Neonatal"?["Em prematuros, confirme idade gestacional/pós-menstrual antes de aplicar referências neonatais."]:[]),
  ]};
}
export function contextualPhotoDraft(report,values) {
  const ctx=clinicalContext(values);
  const [title,...rest]=report.split("\n");
  return {context:ctx,report:[title,...ctx.lines,...rest].join("\n")};
}
