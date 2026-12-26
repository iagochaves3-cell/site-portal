import {linesFromTsv,parsePhotoOcr,photoEcgDraft} from "./ecg-foto.mjs";

                  
                                                               
                                                                                                  
                               
  
                                                                                                           
const base="/ecg-ocr-v1";
let library                             ;
function loadEngine()                   {
  if(library)return library;
  const get=()=> (window                                   ).Tesseract;
  library=new Promise           ((resolve,reject)=>{
    const script=document.createElement("script");
    script.src=base+"/tesseract.min.js";
    script.addEventListener("load",()=>{const api=get();if(api)resolve(api);else reject(Error("Motor de leitura indisponível."));},{once:true});
    script.addEventListener("error",()=>{script.remove();reject(Error("Motor de leitura indisponível."));},{once:true});
    document.head.append(script);
  }).catch(error=>{library=undefined;throw error;});
  return library;
}
function crop(image            ,ratio       ){
  const rows=Math.ceil(image.height*ratio);
  const scale=Math.min(1,2800/Math.max(image.width,rows));
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.floor(image.width*scale));
  canvas.height=Math.max(1,Math.floor(rows*scale));
  const ctx=canvas.getContext("2d",{alpha:false});
  if(!ctx)throw Error("O navegador não conseguiu preparar a imagem.");
  ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(image,0,0,image.width,rows,0,0,canvas.width,canvas.height);
  return canvas;
}
export async function readEcgImage(photo     ,signal            ){
  let worker                    ;
  let bitmap                      ;
  let stopped=false;
  let timer=0;
  let removeAbort=()=>{};
  let failWorker                  =()=>{};
  const run=async()=>{
    signal.throwIfAborted();
    bitmap=await createImageBitmap(photo);
    if(stopped){bitmap.close();throw Error("Leitura cancelada.");}
    if(Math.min(bitmap.width,bitmap.height)<300||bitmap.width*bitmap.height>45000000)
      throw Error("Use uma imagem nítida com pelo menos 300 pixels no lado menor e até 45 megapixels.");
    const api=await loadEngine();
    if(stopped)throw Error("Leitura cancelada.");
    const local=(path       )=>new URL(base+path,window.location.origin).href;
    const active=await api.createWorker("eng",1,{
      workerPath:local("/worker.min.js"),corePath:local("/tesseract-core-lstm.wasm.js"),
      langPath:local(""),workerBlobURL:false,cacheMethod:"none",errorHandler:(e        )=>failWorker(e),
    });
    if(stopped){void active.terminate().catch(()=>{});throw Error("Leitura cancelada.");}
    worker=active;
    await active.setParameters({tessedit_pageseg_mode:"11"});
    const first=await active.recognize(crop(bitmap,1),{},{tsv:true});
    const lines=linesFromTsv(first.data.tsv);
    if(stopped)throw Error("Leitura cancelada.");
    // Separate pass to catch dense and multi-column printer headers.
    await active.setParameters({tessedit_pageseg_mode:"6"});
    const top=await active.recognize(crop(bitmap,.42),{},{tsv:true});
    return photoEcgDraft(parsePhotoOcr([...lines,...linesFromTsv(top.data.tsv)]));
  };
  const interrupted=new Promise       ((_,reject)=>{
    failWorker=()=>reject(Error("A leitura local falhou. Tente outra foto ou revise manualmente."));
    const abort=()=>reject(Error("Leitura cancelada."));
    signal.addEventListener("abort",abort,{once:true});
    removeAbort=()=>signal.removeEventListener("abort",abort);
    timer=window.setTimeout(()=>reject(Error("A leitura excedeu o tempo limite. Tente uma foto menor ou mais nítida.")),45000);
  });
  try{return await Promise.race([run(),interrupted]);}
  finally{
    stopped=true;window.clearTimeout(timer);removeAbort();bitmap?.close();
    if(worker)void worker.terminate().catch(()=>{});
  }
}
