// Worker unificado do grupo referencia — le o GitHub raw direto.
//
// Cada site do grupo e um proxy do GitHub (REPO + REF). Este worker faz o
// mesmo, sob /<slug>/, sem depender dos workers originais: eles podem ser
// removidos sem derrubar nada aqui.
//
// Unica alteracao no conteudo: caminhos absolutos do HTML ganham o prefixo
// /<slug>/ para dois sites nao disputarem /content.js.
const SITES = {
  "infoswb": {
    "repo": "iagochaves3-cell/site-infoswb",
    "ref": "main"
  },
  "soroterapia-pediatrica": {
    "repo": "iagochaves3-cell/site-portal",
    "ref": "main/sites/soroterapia-pediatrica"
  },
  "reidratacao": {
    "repo": "iagochaves3-cell/site-reidratacao-pediatrica",
    "ref": "main"
  },
  "orientacoes-aos-pais": {
    "repo": "iagochaves3-cell/site-orientacoes-aos-pais",
    "ref": "main"
  },
  "briefings-diarios": {
    "repo": "iagochaves3-cell/site-portal",
    "ref": "main/sites/briefings-diarios"
  },
  "anamnese-pediatrica": {
    "repo": "iagochaves3-cell/site-anamnese-pediatrica",
    "ref": "main"
  }
};

const TYPES = {html:"text/html; charset=utf-8",htm:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",mjs:"text/javascript; charset=utf-8",css:"text/css; charset=utf-8",json:"application/json; charset=utf-8",map:"application/json",svg:"image/svg+xml",png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",webp:"image/webp",avif:"image/avif",ico:"image/x-icon",pdf:"application/pdf",txt:"text/plain; charset=utf-8",md:"text/markdown; charset=utf-8",csv:"text/csv; charset=utf-8",xml:"application/xml",webmanifest:"application/manifest+json",woff:"font/woff",woff2:"font/woff2",ttf:"font/ttf",otf:"font/otf",wasm:"application/wasm",mp3:"audio/mpeg",mp4:"video/mp4",xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",gz:"application/gzip",traineddata:"application/octet-stream"};

const ext = p => { const s = p.split("/").pop(); const i = s.lastIndexOf("."); return i > 0 ? s.slice(i + 1).toLowerCase() : ""; };
const PREFIXO = /^\/([a-z0-9-]+)(\/.*)?$/;

export default {
  async fetch(req, env, ctx) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }
    const url = new URL(req.url);
    const caminho = url.pathname;

    if (caminho === "/" || caminho === "/index.html") {
      return new Response(HOME, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    const m = PREFIXO.exec(caminho);
    if (!m) return new Response("Pagina nao encontrada", { status: 404 });

    const slug = m[1];
    const site = SITES[slug];
    if (!site) return new Response("Pagina nao encontrada", { status: 404 });

    let p = m[2] || "/";
    let dec;
    try { dec = decodeURIComponent(p); } catch { return new Response("Bad request", { status: 400 }); }
    if (dec.split("/").includes("..") || dec.includes("\\") || dec.startsWith("/.git")) {
      return new Response("Bad request", { status: 400 });
    }
    if (p.endsWith("/")) p += "index.html";

    const cache = caches.default;
    const chave = new Request(url.origin + "/" + slug + p, { method: "GET" });
    try { const hit = await cache.match(chave); if (hit) return hit; } catch {}

    const base = "https://raw.githubusercontent.com/" + site.repo + "/" + site.ref;
    let r = await fetch(base + p, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (r.status === 404 && !ext(p)) {
      const h = await fetch(base + p + ".html");
      if (h.ok) { r = h; p += ".html"; }
      else {
        const d = await fetch(base + p + "/index.html", { method: "HEAD" });
        if (d.ok) return Response.redirect(url.origin + "/" + slug + p + "/" + url.search, 301);
      }
    }
    if (r.status === 404) return new Response("Pagina nao encontrada", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
    if (!r.ok) return new Response("Origem indisponivel (" + r.status + ")", { status: 502, headers: { "content-type": "text/plain; charset=utf-8" } });

    const tipo = TYPES[ext(p)] || "application/octet-stream";
    const h = new Headers();
    h.set("content-type", tipo);
    h.set("cache-control", "public, max-age=300");
    h.set("x-content-type-options", "nosniff");
    h.set("referrer-policy", "strict-origin-when-cross-origin");
    const et = r.headers.get("etag");
    if (et) h.set("etag", et);

    let corpo = r.body;
    if (tipo.startsWith("text/html")) {
      let html = await r.text();
      const pref = "/" + slug;
      html = html.replace(/(\s(?:src|href|action|poster)\s*=\s*["'])\/(?!\/)/g, (_, pre) => pre + pref + "/");
      h.delete("content-length");
      corpo = html;
    }

    const res = new Response(corpo, { status: 200, headers: h });
    if (req.method === "GET") { try { ctx.waitUntil(cache.put(chave, res.clone())); } catch {} }
    return res;
  }
};

const HOME = "<!doctype html>\n<html lang=\"pt-BR\"><head><meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>REFERÊNCIA UNIFICADA</title>\n<meta name=\"description\" content=\"Compêndio, soroterapia, reidratação, orientações e briefings\">\n<style>\n:root{--bg:#0f1218;--painel:#181c24;--linha:#343d4c;--txt:#eef1f6;--muted:#a2adbd;--ok:#5ee0c0;--azul:#7db4ff}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--txt);font:15px/1.55 system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif}\nheader{padding:34px 22px 22px;border-bottom:1px solid var(--linha)}\nh1{margin:0 0 6px;font-size:24px;letter-spacing:.2px}\np.sub{margin:0;color:var(--muted);max-width:62ch}\n.badge{display:inline-block;margin-top:12px;padding:3px 10px;border-radius:999px;\n  background:rgba(94,224,192,.12);color:var(--ok);font-size:12px;font-weight:600}\nmain{padding:22px;display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(290px,1fr))}\na.card{display:block;background:var(--painel);border:1px solid var(--linha);border-radius:12px;\n  padding:16px 18px;text-decoration:none;color:inherit;transition:border-color .15s,transform .15s}\na.card:hover{border-color:var(--ok);transform:translateY(-2px)}\na.card h2{margin:0 0 6px;font-size:15px;font-weight:600}\na.card p{margin:0;color:var(--muted);font-size:12.5px}\nfooter{padding:18px 22px 34px;color:var(--muted);font-size:12px;border-top:1px solid var(--linha);margin-top:14px}\nfooter strong{color:var(--txt)}\n</style></head><body>\n<header>\n  <h1>REFERÊNCIA UNIFICADA</h1>\n  <p class=\"sub\">Compêndio, soroterapia, reidratação, orientações e briefings. Todos os sites originais continuam acessíveis, íntegros, cada um no seu endereço.</p>\n  <span class=\"badge\">6 seções · conteúdo original preservado</span>\n</header>\n<main><a class=\"card\" href=\"./infoswb/\"><h2>Infoswb</h2><p>Seção Infoswb</p><p style=\"margin-top:8px;color:#7db4ff;font-size:12px\">abrir →</p></a><a class=\"card\" href=\"./soroterapia-pediatrica/\"><h2>Soroterapia Pediatrica</h2><p>Seção Soroterapia Pediatrica</p><p style=\"margin-top:8px;color:#7db4ff;font-size:12px\">abrir →</p></a><a class=\"card\" href=\"./reidratacao/\"><h2>Reidratacao</h2><p>Seção Reidratacao</p><p style=\"margin-top:8px;color:#7db4ff;font-size:12px\">abrir →</p></a><a class=\"card\" href=\"./orientacoes-aos-pais/\"><h2>Orientacoes Aos Pais</h2><p>Seção Orientacoes Aos Pais</p><p style=\"margin-top:8px;color:#7db4ff;font-size:12px\">abrir →</p></a><a class=\"card\" href=\"./briefings-diarios/\"><h2>Briefings Diarios</h2><p>Seção Briefings Diarios</p><p style=\"margin-top:8px;color:#7db4ff;font-size:12px\">abrir →</p></a><a class=\"card\" href=\"./anamnese-pediatrica/\"><h2>Anamnese Pediatrica</h2><p>Seção Anamnese Pediatrica</p><p style=\"margin-top:8px;color:#7db4ff;font-size:12px\">abrir →</p></a></main>\n<footer>\n  <p><strong>Material de apoio à decisão.</strong> Cada seção é o site original, sem alteração de conteúdo.\n  Confira sempre o protocolo institucional vigente.</p>\n</footer>\n</body></html>\n";
