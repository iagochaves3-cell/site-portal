(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.ReportFiles=api;})(globalThis,()=>{
'use strict';
const enc=new TextEncoder(), utf=s=>enc.encode(s);
const combine=(...items)=>{const ds=items.map(x=>typeof x==='string'?utf(x):x);const a=new Uint8Array(ds.reduce((n,x)=>n+x.length,0));let at=0;for(const x of ds){a.set(x,at);at+=x.length;}return a;};
function clean(text){
 return text.replace(/\r\n?/g,'\n').replace(/^[ \t]*(?:\*[ \t]*){3,}$/gm,'').replace(/(^|[^*])\*{2,3}([^*\n]+?)\*{2,3}(?=[^*]|$)/g,'$1$2').replace(/\n{4,}/g,'\n\n\n').trim();
}
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const validXml=s=>[...s].filter(c=>{const q=c.codePointAt(0);return q===9||q===10||q===13||q>=32&&q<=0xd7ff||q>=0xe000&&q<=0xfffd||q>=0x10000;}).join('');
const head=(s,i)=>i===0||s==='MINUTA PARA REVISÃO PROFISSIONAL'||/^A CONFERIR ANTES DA EMISSÃO$/.test(s)||/^\d{2}\/\d{2}\/\d{4}\s/.test(s)&&s.length<48||/^.{3,78}:$/.test(s);
function html(text){
 return '<div lang="pt-BR" style="font-family:Arial,sans-serif;font-size:11pt;line-height:1.4">'+text.split('\n').map((s,i)=>'<p style="margin:0;white-space:pre-wrap">'+(s?head(s,i)?'<strong>'+escape(s)+'</strong>':escape(s):'<br>')+'</p>').join('')+'</div>';
}
const table=Uint32Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=(c>>>1)^((c&1)?0xedb88320:0);return c>>>0;});
function crc32(data){let c=0xffffffff;for(const b of data)c=(c>>>8)^table[(c^b)&255];return(~c)>>>0;}
function zip(entries){
 const local=[], central=[];let offset=0,sizes=0;
 for(const [name,content] of entries){
  const nb=utf(name),db=utf(content),crc=crc32(db);
  const a=new Uint8Array(30),b=new Uint8Array(46),v=new DataView(a.buffer),w=new DataView(b.buffer);
  v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(12,33,true);v.setUint32(14,crc,true);v.setUint32(18,db.length,true);v.setUint32(22,db.length,true);v.setUint16(26,nb.length,true);
  w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);w.setUint16(6,20,true);w.setUint16(14,33,true);w.setUint32(16,crc,true);w.setUint32(20,db.length,true);w.setUint32(24,db.length,true);w.setUint16(28,nb.length,true);w.setUint32(42,offset,true);
  local.push(a,nb,db);central.push(b,nb);offset+=a.length+nb.length+db.length;sizes+=b.length+nb.length;
 }
 const e=new Uint8Array(22),x=new DataView(e.buffer);x.setUint32(0,0x06054b50,true);x.setUint16(8,entries.length,true);x.setUint16(10,entries.length,true);x.setUint32(12,sizes,true);x.setUint32(16,offset,true);
 return combine(...local,...central,e);
}
function docx(text){
 const xml='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const p=validXml(text).split('\n').map((s,i)=>'<w:p><w:pPr><w:spacing w:after="0" w:line="308" w:lineRule="auto"/>'+(head(s,i)?'<w:keepNext/>':'')+'</w:pPr><w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/><w:sz w:val="'+(i===0?'28':'22')+'"/><w:lang w:val="pt-BR"/>'+(head(s,i)?'<w:b/>':'')+'</w:rPr><w:t xml:space="preserve">'+escape(s)+'</w:t></w:r></w:p>').join('');
 return zip([
 ['[Content_Types].xml',xml+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'],
 ['_rels/.rels',xml+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
 ['word/document.xml',xml+'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+p+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="964" w:right="964" w:bottom="964" w:left="964"/></w:sectPr></w:body></w:document>']
 ]);
}
function pdf(text,font){
 if(!font?.data)throw Error('Fonte do PDF indisponível. Use Imprimir / salvar PDF.');
 const f=font.metrics,order=new Map(),map=[null], missing=new Set(), record=c=>{
  if(order.has(c))return order.get(c);
  const m=f[c.codePointAt(0)];if(!m)missing.add(c);
  const ix=map.length;order.set(c,ix);map.push({c,m:m||f[65533]||f[63]});return ix;
 };
 const width=(s,size)=>[...s].reduce((acc,c)=>acc+(f[c.codePointAt(0)]||f[65533]||f[63])[1]*size/1000,0);
 function wraps(s,size,max){
  let line='',out=[];
  for(const chunk of s.split(/(\s+)/u)){
   if(width(line+chunk,size)<=max){line+=chunk;continue;}
   if(line.trim())out.push(line.trimEnd());line='';
   for(const c of chunk.trimStart()){if(width(line+c,size)>max&&line){out.push(line);line='';}line+=c;}
  }
  if(line||!out.length)out.push(line.trimEnd());return out;
 }
 const pages=[];let lines=[],y=786;const finish=()=>{pages.push(lines);lines=[];y=786;};
 for(const [i,l] of text.replace(/\t/g,'    ').split('\n').entries()){
  const size=i===0?14:10.5, step=i===0?20:14.2;
  for(const line of wraps(l,size,495)){
   if(y<62)finish();lines.push({line,size,y});for(const c of line)record(c);y-=line?step:8;
  }
 }
 if(lines.length||!pages.length)finish();
 for(const c of 'Página 0123456789 de ')record(c);
 const hex=(x,l=4)=>x.toString(16).toUpperCase().padStart(l,'0');
 const encoded=s=>[...s].map(c=>hex(record(c))).join('');
 const unicode=s=>s.split('').map(c=>hex(c.charCodeAt(0))).join('');
 const cidMap=new Uint8Array(map.length*2),cv=new DataView(cidMap.buffer);
 const uni=['/CIDInit /ProcSet findresource begin','12 dict begin','begincmap','/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def','/CMapName /Adobe-Identity-UCS def','/CMapType 2 def','1 begincodespacerange','<0000> <FFFF>','endcodespacerange'];
 for(let i=1;i<map.length;i+=100){const n=Math.min(100,map.length-i);uni.push(n+' beginbfchar');for(let j=i;j<i+n;j++){cv.setUint16(2*j,map[j].m[0],false);uni.push('<'+hex(j)+'> <'+unicode(map[j].c)+'>');}uni.push('endbfchar');}
 uni.push('endcmap','CMapName currentdict /CMap defineresource pop','end','end');
 const objects=[];
 const st=(bytes,extra='')=>{const b=typeof bytes==='string'?utf(bytes):bytes;return combine('<< /Length '+b.length+' '+extra+' >>\nstream\n',b,'\nendstream');};
 objects[1]='<< /Type /Catalog /Pages 2 0 R /Lang (pt-BR) >>';
 objects[2]='<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(9+i*2)+' 0 R').join(' ')+'] >>';
 objects[3]='<< /Type /Font /Subtype /Type0 /BaseFont /DejaVuSans /Encoding /Identity-H /DescendantFonts [4 0 R] /ToUnicode 7 0 R >>';
 objects[4]='<< /Type /Font /Subtype /CIDFontType2 /BaseFont /DejaVuSans /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor 5 0 R /W [1 ['+map.slice(1).map(z=>z.m[1]).join(' ')+']] /CIDToGIDMap 8 0 R >>';
 objects[5]='<< /Type /FontDescriptor /FontName /DejaVuSans /Flags 32 /FontBBox ['+font.bbox.join(' ')+'] /ItalicAngle 0 /Ascent '+font.ascent+' /Descent '+font.descent+' /CapHeight 730 /StemV 80 /FontFile2 6 0 R >>';
 const fb=Uint8Array.from(atob(font.data),c=>c.charCodeAt(0));objects[6]=st(fb,'/Length1 '+fb.length);objects[7]=st(uni.join('\n'));objects[8]=st(cidMap);
 for(const [i,rows] of pages.entries()){
  const a=9+i*2;objects[a]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R >> >> /Contents '+(a+1)+' 0 R >>';
  const cmd=(s,size,x,y)=>'BT /F1 '+size+' Tf 1 0 0 1 '+x+' '+y.toFixed(2)+' Tm <'+encoded(s)+'> Tj ET';
  objects[a+1]=st(rows.filter(r=>r.line).map(r=>cmd(r.line,r.size,50,r.y)).join('\n')+'\n'+cmd('Página '+(i+1)+' de '+pages.length,9,50,35));
 }
 const file=[utf('%PDF-1.7\n'),new Uint8Array([37,231,243,233,196,10])],offsets=[0];let at=file.reduce((n,x)=>n+x.length,0);
 for(let k=1;k<objects.length;k++){const obj=combine(k+' 0 obj\n',objects[k],'\nendobj\n');offsets.push(at);at+=obj.length;file.push(obj);}
 file.push(utf('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+at+'\n%%EOF\n'));
 return {bytes:combine(...file),missing:[...missing]};
}
return {clean,html,docx,pdf,txt:text=>combine(new Uint8Array([239,187,191]),utf(text))};
});
