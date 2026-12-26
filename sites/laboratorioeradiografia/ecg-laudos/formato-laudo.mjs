export const reportFormats=Object.freeze([
 Object.freeze({id:"full",label:"Laudo completo e estruturado"}),
 Object.freeze({id:"line",label:"Laudo em 1 linha"}),
]);

function examStamp(date,time){
 const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(date??"");
 if(!m)return "";
 const [,y,o,d]=m;
 const test=new Date(y+"-"+o+"-"+d+"T00:00:00Z");
 if(!Number.isFinite(test.valueOf())||test.toISOString().slice(0,10)!==date)return "";
 const hour=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time??"")?time:"";
 return d+"/"+o+"/"+y+(hour?" - "+hour:"");
}

export function presentEcgReport(raw,mode,{date,time}={}){
 if(!raw)return "";
 const stamp=examStamp(date,time);
 const lines=raw.trim().split(/\r?\n/);
 const ownHeading=/^(?:LAUDO (?:DE ELETROCARDIOGRAMA|ELETROCARDIOGRÁFICO)|ECG\s*·\s*Rascunho.*)$/iu.test(lines[0]??"");
 if(mode!=="line"){
  if(!stamp)return raw;
  // Only add the supplied time to the full editor's existing exam date.
  const result=lines.map(line=>/^Data do exame:/i.test(line)?"Data do exame: "+stamp+".":line);
  if(result.every(line=>!/^Data do exame:/i.test(line)))result.splice(ownHeading?1:0,0,"Data do exame: "+stamp+".");
  return result.join("\n");
 }
 const parts=[];
 let label="";
 for(const line of ownHeading?lines.slice(1):lines){
  const clean=line.replace(/\s+/g," ").trim();
  if(!clean||/^DESCRIÇÃO$/iu.test(clean)||(stamp&&/^Data do exame:/i.test(clean)))continue;
  if(/^(CONCLUSÃO|Conferência da leitura)$/iu.test(clean)){
    label=/^CONCLUSÃO$/iu.test(clean)?"Conclusão: ":"Conferência: ";
    continue;
  }
  parts.push(label+clean);
  label="";
 }
 if(!parts.length)return "";
 const review=/rascunho/i.test(lines[0])?" Rascunho para revisão profissional.":"";
 return "ECG"+(stamp?" ("+stamp+")":"")+": "+parts.join(" ")+review;
}
