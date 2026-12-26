// Decoder loaded from this site only, never send the image to a conversion service.
export function isHeif(file){
  return /^image\/hei[cf]$/i.test(file.type)||/\.hei[cf]$/i.test(file.name);
}
export async function preparePhoto(file,limit){
  if(!isHeif(file))return file;
  if(!file.size||file.size>limit)throw Error('Foto vazia ou acima do limite de tamanho.');
  const head=new Uint8Array(await file.slice(0,64).arrayBuffer());
  const label=new TextDecoder('ascii').decode(head);
  if(head[0]===255&&head[1]===216&&head[2]===255)
    return jpeg(file,file); // iOS may convert bytes but retain the original filename.
  if(label.slice(4,8)!=='ftyp'||!/(heic|heix|hevc|hevx|mif1|msf1)/.test(label.slice(8)))
    throw Error('Foto HEIC inválida. Exporte como JPEG e anexe novamente.');
  try{
    const path='/ecg-ocr-v1/heic-to-1.6.7.js';
    const {heicTo}=await import(/* @vite-ignore */ path);
    const blob=await heicTo({blob:file,type:'image/jpeg',quality:0.98});
    if(!blob.size||blob.size>limit)throw Error();
    return jpeg(blob,file);
  }catch{
    throw Error('Falha ao converter HEIC. Exporte a foto como JPEG dentro do limite e anexe novamente.');
  }
}
function jpeg(blob,file){
  return new File([blob],file.name.replace(/\.hei[cf]$/i,'')+'.jpg',{type:'image/jpeg',lastModified:file.lastModified});
}
