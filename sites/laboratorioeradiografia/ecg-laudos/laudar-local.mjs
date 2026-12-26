// Implementação local do roteiro Laudar ECG. Não interpreta ondas ou chama APIs.
export const LAUDAR_RELEASE="1.0.0";
export const localMode="Laudar ECG integrado · processamento neste navegador";
export const previousBlock="O anexo selecionado é anterior. Selecione o exame atual para gerar o laudo.";
const trim=(text)=>typeof text==="string"?text.trim().replace(/\s+/g," "):"";

// Não inferir a cobertura por contagem de anexos ou de páginas.
export function traceReviewNotes({coverage,leads,unreadable,comparison,printed=false}={}){
 const items=[];
 const visible=trim(leads),unavailable=trim(unreadable),compare=trim(comparison);
 if(visible)items.push("Derivações legíveis informadas: "+visible+".");
 if(coverage==="partial")items.push("Traçado parcial: a conclusão se limita às derivações legíveis; o exame não pode ser declarado globalmente normal.");
 if(unavailable)items.push("Páginas, anexos ou trechos não avaliáveis: "+unavailable+".");
 if(printed)items.push("Proveniência: transcrição de valores impressos; não são medidas feitas no traçado.");
 if(compare)items.push("Comparação informada pelo profissional (não automática): "+compare+".");
 return items;
}
export function appendTraceReview(report,scope){
 const items=traceReviewNotes(scope);
 return report&&items.length?[report,"","Conferência da leitura",...items].join("\n"):report;
}
