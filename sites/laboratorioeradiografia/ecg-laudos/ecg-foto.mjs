// Recognizes printed machine values, not waveform morphology. Keep the
// allowlist closed; raw OCR text can contain names and is never reported.
const rules = {
  fc: {label:"FC ventricular", tag:"(?:F\\.?\\s*C\\.?|FREQ(?:UENCIA)?\\.?\\s*(?:CARDIACA|VENTRICULAR)|VENT(?:RICULAR)?\\.?\\s*RATE|HEART\\s*RATE|HR)", unit:"BPM", min:15,max:350, show:"bpm"},
  pr: {label:"PR", tag:"(?:(?:INTERVALO\\s+)?P[- ]?R(?:\\s+INTERVAL)?)", unit:"MS", min:30,max:1000,show:"ms"},
  qrs: {label:"Duração do QRS",tag:"(?:(?:DURACAO\\s+(?:DO\\s+)?)?QRS(?:\\s+DURATION|\\s+DUR\\.?)?)",unit:"MS",min:15,max:500,show:"ms"},
  qt: {label:"QT",tag:"(?:(?:INTERVALO\\s+)?QT(?:\\s+INTERVAL)?)",unit:"MS",min:100,max:1200,show:"ms"},
  qtc: {label:"QTc",tag:"QTC",unit:"MS",min:100,max:1500,show:"ms"},
  rr: {label:"RR impresso", tag:"(?:(?:INTERVALO\\s+)?R[- ]?R(?:\\s+INTERVAL)?)",unit:"MS",min:150,max:4000,show:"ms"},
  pDuration: {label:"Duração de P",tag:"(?:DURACAO\\s+(?:DA\\s+ONDA\\s+|DE\\s+)?P|P\\s+(?:WAVE\\s+)?DURATION|P\\s+DUR\\.?)",unit:"MS",min:10,max:350,show:"ms"},
  qtcBazett: {label:"QTc Bazett impresso",tag:"QTC\\s*(?:BAZETT|[(]BAZETT[)])",unit:"MS",min:100,max:1500,show:"ms"},
  qtcFridericia: {label:"QTc Fridericia impresso",tag:"QTC\\s*(?:FRIDERICIA|[(]FRIDERICIA[)])",unit:"MS",min:100,max:1500,show:"ms"},
  axisP: {label:"Eixo de P",tag:"(?:EIXO\\s+(?:DE\\s+)?P|P\\s+AXIS)",unit:"(?:°|DEG(?:REES)?|GRAUS)",min:-180,max:180,show:"°"},
  axisQrs: {label:"Eixo de QRS",tag:"(?:EIXO\\s+(?:DE\\s+)?QRS|QRS\\s+AXIS)",unit:"(?:°|DEG(?:REES)?|GRAUS)",min:-180,max:180,show:"°"},
  axisT: {label:"Eixo de T",tag:"(?:EIXO\\s+(?:DE\\s+)?T|T\\s+AXIS)",unit:"(?:°|DEG(?:REES)?|GRAUS)",min:-180,max:180,show:"°"},
  speed: {label:"Velocidade impressa",tag:"(?:VELOCIDADE|SPEED)",unit:"MM\\s*/\\s*S",min:5,max:100,show:"mm/s"},
  gain: {label:"Ganho impresso",tag:"(?:GANHO|GAIN|SENSITIVITY)",unit:"MM\\s*/\\s*MV",min:1,max:50,show:"mm/mV"},
}         ;
                            
                                                                                
                                                    
const fmt=new Intl.NumberFormat("pt-BR",{maximumFractionDigits:2});
const clean=(s       )=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\u2212/g,"-").toUpperCase().trim();

export function linesFromTsv(tsv       )          {
  const lines=new Map                ();
  for(const row of tsv.split("\n").slice(1,16001)){
    const p=row.split("\t");
    if(p.length!==12||p[0]!=="5"||!p[11].trim()||!p[10].trim()||!/^\d+(?:\.\d+)?$/.test(p[10]))continue;
    const confidence=Number(p[10]);
    if(confidence>100)continue;
    const key=p.slice(1,5).join(":");
    const previous=lines.get(key);
    lines.set(key,{text:previous?previous.text+" "+p[11]:p[11],confidence:Math.min(previous?.confidence??100,confidence)});
  }
  return [...lines.values()];
}
export function parsePhotoOcr(lines          )              {
  const candidates=new Map                 ();
  const conflicts=new Set     ();
  const add=(key    ,value       )=>{
    const r=rules[key];
    if(!Number.isFinite(value)||value<r.min||value>r.max){conflicts.add(key);return;}
    if(!candidates.has(key))candidates.set(key,new Set());
    candidates.get(key) .add(value);
  };
  const decimal="[+-]?\\d{1,4}(?:[.,]\\d{1,2})?";
  for(const row of lines){
    if(!Number.isFinite(row.confidence)||row.confidence<88||row.confidence>100||row.text.length>160)continue;
    const s=clean(row.text);
    if(!s)continue;
    const pair=s.match(new RegExp("^QT\\s*/\\s*QTC\\s*[:=]?\\s*("+decimal+")\\s*/\\s*("+decimal+")\\s*MS$"));
    if(pair){add("qt",Number(pair[1].replace(",",".")));add("qtc",Number(pair[2].replace(",",".")));continue;}
    const calibration=s.match(/^(?:VELOCIDADE\s*:?\s*)?(\d{1,2}(?:[.,]\d{1,2})?)\s*MM\s*\/\s*S\s*[,;|]?\s*(?:GANHO\s*:?\s*)?(\d{1,2}(?:[.,]\d{1,2})?)\s*MM\s*\/\s*MV$/);
    if(calibration){add("speed",Number(calibration[1].replace(",",".")));add("gain",Number(calibration[2].replace(",",".")));continue;}
    const axes=s.match(new RegExp("^(?:EIXOS?\\s+)?P\\s*/\\s*QRS\\s*/\\s*T(?:\\s+AXES)?\\s*[:=]?\\s*("+decimal+")\\s*/\\s*("+decimal+")\\s*/\\s*("+decimal+")\\s*(?:°|DEG(?:REES)?|GRAUS)$"));
    if(axes){(["axisP","axisQrs","axisT"]         ).forEach((k,i)=>add(k,Number(axes[i+1].replace(",","."))));continue;}
    for(const key of Object.keys(rules)         ){
      const r=rules[key];
      const match=s.match(new RegExp("^"+r.tag+"\\s*[:=]?\\s*("+decimal+")\\s*"+r.unit+"$"));
      if(match)add(key,Number(match[1].replace(",",".")));
    }
  }
  const values                        ={};
  for(const [key,vals] of candidates){
    if(vals.size!==1)conflicts.add(key);
    if(!conflicts.has(key))values[key]=[...vals][0];
  }
  if(values.qt!==undefined&&values.qrs!==undefined&&values.qt<=values.qrs){
    conflicts.add("qt"); conflicts.add("qrs");delete values.qt;delete values.qrs;
  }
  return {values,conflicts:[...conflicts]};
}
export function photoEcgDraft({values:v,conflicts}              )                               {
  const val=(k    )=>v[k]===undefined?null:rules[k].label+" "+fmt.format(v[k] )+" "+rules[k].show;
  // At least one ventricular interval and two measurements altogether.
  // This is only an extraction filter, not proof of ECG identity or accuracy.
  const usable=(v.qrs!==undefined||v.qt!==undefined)&&[v.fc,v.pr,v.qrs,v.qt,v.qtc].filter(x=>x!==undefined).length>=2;
  const row=(keys      )=>keys.map(val).filter(Boolean).join("; ")||"não avaliável pela foto.";
  const report=[
    "ECG · Rascunho estruturado para conferência profissional",
    "Origem: foto; transcrição automatizada dos valores impressos pelo aparelho. Não são medidas feitas no traçado.",
    ...(usable?[]:["Não foi possível confirmar medidas impressas suficientes. Use uma foto mais nítida ou a revisão manual."]),
    "Qualidade diagnóstica: não verificada automaticamente. Conferir a presença das 12 derivações, a calibração e a legibilidade do traçado.",
    "1. Técnica: "+(usable?row(["speed","gain"]):"não avaliável pela foto.")+" Derivações, posicionamento, artefatos e qualidade do traçado: não avaliados pelo OCR.",
    "2. Frequência e ritmo: "+(usable?row(["fc","rr"]):"FC não avaliável.")+" Ritmo e regularidade: não avaliados.",
    "3. Onda P e condução AV: "+(usable?row(["pDuration","pr"]):"PR não avaliável.")+" Morfologia de P e relação P–QRS: não avaliadas.",
    "4. Despolarização ventricular: "+(usable?row(["qrs"]):"duração do QRS não avaliável.")+" Morfologia, progressão de R, ondas Q e voltagens: não avaliadas.",
    "5. Eixos frontais: "+(usable?row(["axisP","axisQrs","axisT"]):"não avaliáveis pela foto."),
    "6. Repolarização: "+(usable?row(["qt","qtc","qtcBazett","qtcFridericia"]):"QT/QTc não avaliáveis.")+(usable&&v.qtc!==undefined?" QTc genérico: método do aparelho não verificado.":"")+" Segmento ST, ondas T e U: não avaliados.",
    "7. Revisão do traçado original: arritmias e ectopias, bloqueios, pré-excitação, sobrecargas e padrões de ST-T exigem leitura direta; não foram avaliados.",
    "8. Comparação com ECG anterior: não realizada. Referências por idade e contexto: não aplicadas automaticamente.",
    ...(conflicts.length?["Valores omitidos por leitura conflitante ou incoerente: "+conflicts.map(k=>rules[k].label).join(", ")+"."]:[]),
    "9. Conclusão: não emitida. Conferir as medidas no exame original e interpretar conforme idade, contexto clínico e qualidade do traçado. A ausência de achados neste rascunho não equivale a ECG normal.",
  ].join("\n");
  return {report,usable};
}
