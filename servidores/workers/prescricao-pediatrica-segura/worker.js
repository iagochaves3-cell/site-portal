
const TYPES={html:"text/html; charset=utf-8",htm:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",mjs:"text/javascript; charset=utf-8",css:"text/css; charset=utf-8",json:"application/json; charset=utf-8",map:"application/json",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",pdf:"application/pdf",txt:"text/plain; charset=utf-8",md:"text/markdown; charset=utf-8",csv:"text/csv; charset=utf-8",xml:"application/xml",webmanifest:"application/manifest+json",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",wasm:"application/wasm",mp3:"audio/mpeg",mp4:"video/mp4"};
const ext=p=>{const s=p.split("/").pop();const i=s.lastIndexOf(".");return i>0?s.slice(i+1).toLowerCase():"";};
// Patch 25/11/2026 (Claude) no index.html do PPS: IVAS/nasofaringite/faringoamigdalite viral/sinusite viral -> perfil viral sem antibiótico; amoxicilina 50 mg/kg/dia dose única diária na faringoamigdalite estreptocócica; giardíase com albendazol 5 dias. Aplicado só se todas as âncoras existirem; desligar com PATCH_PARADA="0".
const PARADA_PATCH=[["  } else if (/faringoamigdalite|amigdalite|faringite|escarlatina|estreptoc/.test(text)) {", "  } else if (/nasofaring|rinofaring|resfriado|\\bivas\\b|faringite viral|faringoamigdalite viral|amigdalite viral|sinusite viral|rinossinusite viral|síndrome gripal|sindrome gripal/.test(text)) {\n    baseKey = \"ivas_viral\";\n  } else if (/faringoamigdalite|amigdalite|faringite|escarlatina|estreptoc/.test(text)) {"], ["      { id: \"amox_90_8h\", label: \"Dose alta 90 mg/kg/dia dividida de 8/8h (PAC típica ambulatorial) por 7 dias\", doseType: \"mg_kg_day\", doseMgKgDay: 90, minMgKgDay: 80, maxMgKgDay: 90, intervalHours: 8, maxSingleDoseMg: 1500, maxDailyDoseMg: 4000, durationDays: 7, isConditional: false }", "      { id: \"amox_90_8h\", label: \"Dose alta 90 mg/kg/dia dividida de 8/8h (PAC típica ambulatorial) por 7 dias\", doseType: \"mg_kg_day\", doseMgKgDay: 90, minMgKgDay: 80, maxMgKgDay: 90, intervalHours: 8, maxSingleDoseMg: 1500, maxDailyDoseMg: 4000, durationDays: 7, isConditional: false },\n      { id: \"amox_50_24h\", label: \"Dose única diária 50 mg/kg/dia 1x ao dia (máx. 1.000 mg/dia) por 10 dias (Faringoamigdalite estreptocócica / Escarlatina — IDSA 2012, AHA)\", doseType: \"mg_kg_day\", doseMgKgDay: 50, minMgKgDay: 50, maxMgKgDay: 50, intervalHours: 24, maxSingleDoseMg: 1000, maxDailyDoseMg: 1000, durationDays: 10, isConditional: false },"], ["      { line: \"1ª escolha Oral\", drugId: \"amoxicilina\", regId: \"amox_50_8h\", note: \"Amoxicilina 50 mg/kg/dia (máx 1.000 mg/dia) dividida de 8/8h ou 12/12h por 10 dias completos (erradicação estreptocócica e prevenção de Febre Reumática).\" },", "      { line: \"1ª escolha Oral (Dose Única Diária)\", drugId: \"amoxicilina\", regId: \"amox_50_24h\", note: \"Amoxicilina 50 mg/kg/dia (máx 1.000 mg/dia) em dose única diária por 10 dias completos (erradicação estreptocócica e prevenção de Febre Reumática; IDSA 2012/AHA). Alternativa: dividir de 12/12h.\" },"], ["      { line: \"1ª escolha Helmintíases / Enterobíase / Giardíase\", drugId: \"albendazol\", regId: \"alb_unica_rep\", note: \"Albendazol 400 mg (≥ 2 anos) VO dose única (repetir em 14 dias na enterobíase/ascaridíase) ou por 5 dias na giardíase.\" }", "      { line: \"1ª escolha Helmintíases / Enterobíase / Ascaridíase\", drugId: \"albendazol\", regId: \"alb_unica_rep\", note: \"Albendazol 400 mg (≥ 2 anos; 200 mg de 1 a 2 anos) VO dose única, repetir em 14 dias na enterobíase/ascaridíase.\" },\n      { line: \"1ª escolha Giardíase\", drugId: \"albendazol\", regId: \"alb_5d_giardia\", note: \"Albendazol 400 mg (≥ 2 anos; 200 mg de 1 a 2 anos) 1x ao dia por 5 dias. Alternativas: Metronidazol 15 mg/kg/dia de 8/8h por 5 a 7 dias (máx. 750 mg/dia), Secnidazol 30 mg/kg dose única (máx. 2 g) ou Tinidazol 50 mg/kg dose única (máx. 2 g, ≥ 3 anos).\" }"]];
const applyPatch=t=>{for(const [f] of PARADA_PATCH){if(t.split(f).length!==2)return null;}let o=t;for(const [f,r] of PARADA_PATCH){o=o.replace(f,()=>r);}return o;};
export default {
  async fetch(req, env, ctx) {
    if (req.method!=="GET"&&req.method!=="HEAD") return new Response("Method not allowed",{status:405});
    const url=new URL(req.url);
    let p=url.pathname;
    let dec; try{dec=decodeURIComponent(p);}catch{return new Response("Bad request",{status:400});}
    if (dec.split("/").includes("..")||dec.includes("\\")||dec.startsWith("/.git")) return new Response("Bad request",{status:400});
    if (p.endsWith("/")) p+="index.html";
    const cache=caches.default; const key=new Request(url.origin+p+"?v=p20261125",{method:"GET"});
    try{const hit=await cache.match(key); if(hit) return hit;}catch{}
    const base="https://raw.githubusercontent.com/"+env.REPO+"/"+env.REF;
    let r=await fetch(base+p,{cf:{cacheTtl:300,cacheEverything:true}});
    if (r.status===404&&!ext(p)) {
      const d=await fetch(base+p+"/index.html",{method:"HEAD"});
      if (d.ok) return Response.redirect(url.origin+p+"/"+url.search,301);
      const h=await fetch(base+p+".html"); if(h.ok){r=h;p+=".html";}
    }
    if (r.status===404) return new Response("Pagina nao encontrada",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
    if (!r.ok) return new Response("Origem indisponivel ("+r.status+")",{status:502,headers:{"content-type":"text/plain; charset=utf-8"}});
    const h=new Headers();
    h.set("content-type",TYPES[ext(p)]||"application/octet-stream");
    h.set("cache-control","public, max-age=300");
    h.set("x-content-type-options","nosniff");
    h.set("referrer-policy","strict-origin-when-cross-origin");
    let body=r.body;
    if (p==="/index.html"&&env.PATCH_PARADA!=="0") {
      const t=await r.text(); const pt=applyPatch(t);
      body=pt===null?t:pt; h.set("x-pps-patch",pt===null?"skipped":"applied");
    } else { const et=r.headers.get("etag"); if(et) h.set("etag",et); }
    const res=new Response(body,{status:200,headers:h});
    if (req.method==="GET") { try{ctx.waitUntil(cache.put(key,res.clone()));}catch{} }
    return res;
  }
};
