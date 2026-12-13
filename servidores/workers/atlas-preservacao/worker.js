var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/adaptador.mjs
import { AsyncLocalStorage } from "node:async_hooks";
import process from "node:process";

// src/estatico.mjs
var TYPES = { html: "text/html; charset=utf-8", htm: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", mjs: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", json: "application/json; charset=utf-8", map: "application/json", svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", avif: "image/avif", ico: "image/x-icon", pdf: "application/pdf", txt: "text/plain; charset=utf-8", md: "text/markdown; charset=utf-8", csv: "text/csv; charset=utf-8", xml: "application/xml", webmanifest: "application/manifest+json", woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf", otf: "font/otf", wasm: "application/wasm", mp3: "audio/mpeg", mp4: "video/mp4", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", gz: "application/gzip", traineddata: "application/octet-stream" };
var ext = (p) => {
  const s = p.split("/").pop();
  const i = s.lastIndexOf(".");
  return i > 0 ? s.slice(i + 1).toLowerCase() : "";
};
async function servirEstatico(req, env3, ctx) {
  if (req.method !== "GET" && req.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
  const url = new URL(req.url);
  let p = url.pathname;
  let dec;
  try {
    dec = decodeURIComponent(p);
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  if (dec.split("/").includes("..") || dec.includes("\\") || dec.startsWith("/.git")) return new Response("Bad request", { status: 400 });
  if (p.endsWith("/")) p += "index.html";
  const cache2 = caches.default;
  const key = new Request(url.origin + p, { method: "GET" });
  try {
    const hit = await cache2.match(key);
    if (hit) return hit;
  } catch {
  }
  const base2 = "https://raw.githubusercontent.com/" + env3.REPO + "/" + env3.REF;
  let r = await fetch(base2 + p, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (r.status === 404 && !ext(p)) {
    const h2 = await fetch(base2 + p + ".html");
    if (h2.ok) {
      r = h2;
      p += ".html";
    } else {
      const d = await fetch(base2 + p + "/index.html", { method: "HEAD" });
      if (d.ok) return Response.redirect(url.origin + p + "/" + url.search, 301);
    }
  }
  if (r.status === 404) return new Response("Pagina nao encontrada", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  if (!r.ok) return new Response("Origem indisponivel (" + r.status + ")", { status: 502, headers: { "content-type": "text/plain; charset=utf-8" } });
  const h = new Headers();
  h.set("content-type", TYPES[ext(p)] || "application/octet-stream");
  h.set("cache-control", "public, max-age=300");
  h.set("x-content-type-options", "nosniff");
  h.set("referrer-policy", "strict-origin-when-cross-origin");
  const et = r.headers.get("etag");
  if (et) h.set("etag", et);
  const res = new Response(r.body, { status: 200, headers: h });
  if (req.method === "GET") {
    try {
      ctx.waitUntil(cache2.put(key, res.clone()));
    } catch {
    }
  }
  return res;
}

// src/adaptador.mjs
var requisicao = new AsyncLocalStorage();
var ENTRADA = "/signin-with-chatgpt";
var SAIDA = "/signout-with-chatgpt";
var RETORNO = "/callback";
var semCache = { "cache-control": "no-store, private", "x-content-type-options": "nosniff" };
var json = (corpo, status = 200, extra = {}) => Response.json(corpo, { status, headers: { ...semCache, ...extra } });
function urlDeAcesso(env3) {
  return String(env3.ACESSO_URL || "https://acesso-sites.sites-pediatria.workers.dev").replace(/\/+$/, "");
}
function caminhoSeguro(valor) {
  const texto = String(valor || "/");
  if (!texto.startsWith("/") || texto.startsWith("//")) return "/";
  try {
    const u = new URL(texto, "https://site.local");
    if (u.origin !== "https://site.local") return "/";
    if ([ENTRADA, SAIDA, RETORNO].includes(u.pathname)) return "/";
    return u.pathname + u.search + u.hash;
  } catch {
    return "/";
  }
}
async function contextoDeAcesso(request, env3, precisaSessao) {
  const vazio = { usuario: null, chave: null, senha: false, disponivel: false };
  if (!env3.ACESSO) return vazio;
  try {
    const cookie = precisaSessao ? request.headers.get("cookie") || "" : "";
    const r = await env3.ACESSO.contexto(cookie);
    return { usuario: r?.usuario || null, chave: r?.chave || null, senha: !!r?.senha, disponivel: true };
  } catch (erro) {
    console.error(JSON.stringify({ evento: "acesso_indisponivel", mensagem: String(erro?.message || erro).slice(0, 200) }));
    return vazio;
  }
}
function comIdentidade(request, usuario) {
  const cabecalhos = new Headers(request.headers);
  for (const nome of [...cabecalhos.keys()]) if (nome.toLowerCase().startsWith("oai-")) cabecalhos.delete(nome);
  if (usuario) {
    cabecalhos.set("oai-authenticated-user-id", usuario.id);
    cabecalhos.set("oai-authenticated-user-email", usuario.email);
    cabecalhos.set("oai-authenticated-user-full-name", encodeURIComponent(usuario.nome));
    cabecalhos.set("oai-authenticated-user-full-name-encoding", "percent-encoded-utf-8");
  }
  return new Request(request, { headers: cabecalhos });
}
function respostaRestrita(env3, acesso) {
  const onde = urlDeAcesso(env3);
  if (!acesso.disponivel || !acesso.senha) {
    return json({ error: "Função protegida: o proprietário ainda não definiu a senha de acesso dos sites. Nenhuma consulta foi enviada.", code: "acesso_nao_configurado" }, 503);
  }
  return json({
    error: "Função protegida por senha. Abra " + onde + " , digite a senha de acesso e volte a esta página. Nenhuma consulta foi enviada.",
    code: "acesso_restrito",
    sign_in_url: ENTRADA + "?return_to=/"
  }, 401);
}
function metodosPermitidos(metodos) {
  const lista = Object.keys(metodos).filter((m) => /^(GET|HEAD|POST|PUT|PATCH|DELETE|OPTIONS)$/.test(m) && typeof metodos[m] === "function");
  if (lista.includes("GET") && !lista.includes("HEAD")) lista.push("HEAD");
  if (!lista.includes("OPTIONS")) lista.push("OPTIONS");
  return lista.sort();
}
async function executarRota(rota, request, env3, ctx, config) {
  const acessoRota = rota.acesso || "original";
  const exigeSessao = acessoRota === "sessao" && String(env3.ACESSO_IA || "senha").toLowerCase() !== "aberto";
  let tratador = rota.fetch || null;
  if (!tratador) {
    const metodo = request.method.toUpperCase();
    tratador = rota.metodos[metodo];
    if (!tratador && metodo === "HEAD") tratador = rota.metodos.GET;
    if (!tratador) {
      const permitidos = metodosPermitidos(rota.metodos).join(", ");
      if (metodo === "OPTIONS") return new Response(null, { status: 204, headers: { allow: permitidos } });
      return new Response(null, { status: 405, headers: { allow: permitidos } });
    }
  }
  const acesso = await contextoDeAcesso(request, env3, acessoRota !== "publico");
  if (exigeSessao && !acesso.usuario) return respostaRestrita(env3, acesso);
  const pedido = comIdentidade(request, acesso.usuario);
  const extra = { ...config.preparar ? config.preparar(env3, ctx) : {} };
  if (acesso.chave) {
    extra.OPENAI_API_KEY = acesso.chave;
    process.env.OPENAI_API_KEY = acesso.chave;
  } else {
    extra.OPENAI_API_KEY = void 0;
    delete process.env.OPENAI_API_KEY;
  }
  const dados = { headers: pedido.headers, env: env3, ctx, extra };
  try {
    let resposta = await requisicao.run(dados, () => tratador(pedido, rota.fetch ? { ...env3, ...extra } : { params: Promise.resolve({}) }, ctx));
    if (!(resposta instanceof Response)) resposta = new Response(null, { status: 500 });
    if (request.method.toUpperCase() === "HEAD" && resposta.body) resposta = new Response(null, resposta);
    if (!resposta.headers.has("cache-control")) {
      resposta = new Response(resposta.body, resposta);
      resposta.headers.set("cache-control", "no-store");
    }
    return resposta;
  } catch (erro) {
    const marca = typeof erro?.digest === "string" ? erro.digest : "";
    if (marca.startsWith("NEXT_REDIRECT;")) {
      const partes = marca.split(";");
      return new Response(null, { status: Number(partes[3]) || 307, headers: { location: partes[2], "cache-control": "no-store" } });
    }
    if (marca === "NEXT_NOT_FOUND") return new Response("Página não encontrada", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", ...semCache } });
    console.error(JSON.stringify({ evento: "erro_na_rota", site: config.site, caminho: new URL(request.url).pathname, mensagem: String(erro?.message || erro).slice(0, 300) }));
    return json({ error: "Erro interno do servidor. Tente novamente." }, 500);
  }
}
function criarWorker(config) {
  const rotas = new Map(Object.entries(config.rotas));
  return {
    async fetch(request, env3, ctx) {
      const url = new URL(request.url);
      const caminho = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
      if (caminho === ENTRADA) {
        const destino = url.origin + caminhoSeguro(url.searchParams.get("return_to"));
        return new Response(null, { status: 302, headers: { location: urlDeAcesso(env3) + "/?return_to=" + encodeURIComponent(destino), "cache-control": "no-store" } });
      }
      if (caminho === SAIDA) {
        const destino = url.origin + caminhoSeguro(url.searchParams.get("return_to"));
        return new Response(null, { status: 302, headers: { location: urlDeAcesso(env3) + "/sair?return_to=" + encodeURIComponent(destino), "cache-control": "no-store" } });
      }
      if (caminho === RETORNO) return new Response(null, { status: 302, headers: { location: url.origin + "/", "cache-control": "no-store" } });
      const rota = rotas.get(caminho);
      if (rota) return executarRota(rota, request, env3, ctx, config);
      return servirEstatico(request, env3, ctx);
    }
  };
}

// ../src/pkg/atlas-preservacao/app/api/acervo/route.ts
var route_exports = {};
__export(route_exports, {
  GET: () => GET,
  POST: () => POST,
  dynamic: () => dynamic
});

// src/shims/cloudflare-workers.mjs
import * as real from "cloudflare:workers";
var proprio = (objeto, nome) => !!objeto && Object.prototype.hasOwnProperty.call(objeto, nome);
function base() {
  const atual = requisicao.getStore();
  return atual && atual.env || real.env || {};
}
var env2 = new Proxy({}, {
  get(_alvo, nome) {
    const atual = requisicao.getStore();
    if (atual && proprio(atual.extra, nome)) return atual.extra[nome];
    return base()[nome];
  },
  has(_alvo, nome) {
    const atual = requisicao.getStore();
    if (atual && proprio(atual.extra, nome)) return atual.extra[nome] !== void 0;
    return nome in base();
  },
  ownKeys() {
    const atual = requisicao.getStore();
    return [.../* @__PURE__ */ new Set([...Reflect.ownKeys(base()), ...atual ? Reflect.ownKeys(atual.extra) : []])];
  },
  getOwnPropertyDescriptor(_alvo, nome) {
    const valor = this.get(_alvo, nome);
    return valor === void 0 ? void 0 : { value: valor, enumerable: true, configurable: true, writable: false };
  }
});

// src/shims/next-headers.mjs
async function headers() {
  const atual = requisicao.getStore();
  if (!atual) throw new Error("headers() chamado fora de uma requisição");
  return atual.headers;
}

// ../src/pkg/atlas-preservacao/app/model.ts
var risks = ["Alto", "Médio", "Baixo", "Não avaliado"];
var checks = ["Verificada", "Pendente", "Parcial", "Falha"];
var matches = ["Não verificada", "Versão coincidente", "Versão divergente", "Conteúdo confirmado"];
var accessStates = ["Privado confirmado", "Público confirmado", "Parcial", "Indisponível", "Não verificado"];
var types = ["Site público", "Link privado", "Repositório", "Branch", "Codespace", "Pasta do Drive", "Especificação", "ZIP", "Parte de ZIP", "Backup", "Manifesto", "Evidência", "Dependência", "Outro"];
var visibility = ["Privado", "Público", "Não verificado"];
var labels = { name: "Nome do projeto", slug: "Identificador", risk: "Nível de risco", access: "Acesso ao acervo", integrity: "Integridade do backup", match: "Correspondência com a publicação", backup: "Versão do backup", published: "Versão publicada", branch: "Branch", dependencies: "Dependências", limits: "Limitações e lacunas", evidence: "Evidências", actions: "Próximos passos", resources: "Recursos" };
function httpLink(value) {
  if (typeof value !== "string") return false;
  try {
    const u = new URL(value);
    return ["https:", "http:"].includes(u.protocol) && !u.username && !u.password;
  } catch {
    return false;
  }
}
function isProject(value) {
  if (!value || typeof value !== "object") return false;
  const p = value;
  return typeof p.id === "string" && /^[a-zA-Z0-9_-]{1,100}$/.test(p.id) && Object.keys(labels).filter((k) => k !== "resources").every((k) => typeof p[k] === "string" && String(p[k]).length <= 16e3) && p.name.trim().length > 0 && p.name.length <= 180 && risks.includes(p.risk) && checks.includes(p.integrity) && matches.includes(p.match) && accessStates.includes(p.access) && Array.isArray(p.resources) && p.resources.length <= 400 && p.resources.every((r) => r && types.includes(r.type) && typeof r.label === "string" && r.label.trim().length > 0 && r.label.length <= 500 && httpLink(r.url) && r.url.length <= 5e3 && visibility.includes(r.visibility) && (r.bytes === void 0 || Number.isSafeInteger(r.bytes) && r.bytes >= 0));
}

// ../src/pkg/atlas-preservacao/app/baseline.json
var baseline_default = [
  {
    base: {
      id: "appgprj_6abc53fabb708191b5d96774d3d4c3bd",
      name: "Abordagens Clínicas",
      slug: "abordagem-clinica",
      risk: "Baixo",
      access: "Privado confirmado",
      integrity: "Verificada",
      match: "Não verificada",
      backup: "v30",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.\nO pacote inclui snapshots de uso e pesquisas. Manter esses dados em ambiente restrito.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1vhbspN2-CQgnYOGay_NzwPpYUzst562V",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1R0TSOJ_DVUVbQXCLvW0kaxH1csVyj8r7/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 10818
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1pwLGYoOsUMFmdUpjLdSRvDG2Gh13W031/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 33910
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1eQzkcxvQyJOpaTcjxE6Wl0zTYxW8z_B2/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 374131
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/11CA18cvKE3kv07CncHwByBIvlGg48NzQ/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 3859
        },
        {
          label: "abordagem-clinica__v30__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1wVM4jfi7jG19YDTCCgAejpft_pSDC6NK/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 6314880
        }
      ]
    },
    extra: {
      published: "v30",
      match: "Versão coincidente",
      risk: "Baixo",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v30. Commit c9d5f455afd18c3d2a3cd42e02eccdde36de96a3. Implantação appgdep_6ade3165ad488191b09fab70a99af69b. Última versão salva v30. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v30",
      url: "https://abordagem-clinica.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6aabe6b0ef448191b00700a7062f891c",
      name: "Anamnese Pediátrica Guiada",
      slug: "anamnese-pediatrica",
      risk: "Baixo",
      access: "Privado confirmado",
      integrity: "Verificada",
      match: "Não verificada",
      backup: "v82",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.\nA proveniência inclui URL assinada já expirada. Há licenças de documentos embarcados a conferir.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1VQBzYVHyr6wsoO1pLud2ous_ewojuSUK",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1X_W1KqTOfC5XmuCfS52CX3a1YUpWNVVz/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8918
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/14-TT6wZBaNTpLvJ1sPtKZiAmJ1IEyJjX/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 11088
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1hg2ZrnuwRoebCC5hIIDEZBMpirYK_jfg/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 285753
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1mb03xY_5f2cZsdNyAlHeLYlZuz-WmOxZ/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1628
        },
        {
          label: "anamnese-pediatrica__v82__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1ShGXGuByEyfIiXRf7mB0962W_yTWvi6E/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 8273929
        }
      ]
    },
    extra: {
      published: "v82",
      match: "Versão coincidente",
      risk: "Baixo",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v82. Commit 5e2331224b28a086165603ce7c82124823385ddf. Implantação appgdep_6ae7807094d48191b96a259eb4ea0058. Última versão salva v82. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v82",
      url: "https://anamnese-pediatrica.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6aa926f0a4f8819192cb1fbe46524523",
      name: "Atualizações em Pediatria",
      slug: "catalogo-pediatrico",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v76",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1LHqw-oNsl2XBXzbpU19tiW4N_M9FoSE1",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1iVxgIfqhswSzCzy1u6u2sows3ssSpt4f/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8922
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1n5xBrh-QuZ4VpOH9ZVWGsl7-JkJnMm5V/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 15513
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/13vxNjiFxbwQvgQxlwBXky1DzarY_Z70D/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 436128
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1iG2mvGqCPFxazkasjmJ2yQJ7VnZ_RFbD/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1474
        },
        {
          label: "catalogo-pediatrico__v76__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1jXzEpjEK9ogzxBoYYrzNkXG7wBFdTod2/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 9377165
        }
      ]
    },
    extra: {
      published: "v76",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v76. Commit 6a59e5cbb43911cf3d0b13d17446b071e19cd6bd. Implantação appgdep_6ae9dca56a548191965d6ec037e947c5. Última versão salva v76. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v76",
      url: "https://catalogo-pediatrico.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ac39ad24c608191bc70f284915cc31a",
      name: "Briefings Diários",
      slug: "briefings-diarios",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v31",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 7 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1QXGBLAayN-Y_Dqz_SSqPmFcmKNcAf080",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1sI_9pjtXT8nW30V6zeo7S_t-Mq-4fEfa/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 10568
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1VhGuT65lHlCK69qRQ-sLaCTU3V6ZzskC/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 41361
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1RyXP77USPCN2fYuWUImr9p18hj5LZbjk/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 74978
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/10oiQYEgdT1jP5_9eNsDazVVXdzPm5jmk/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 2590
        },
        {
          label: "briefings-diarios__v31__2026-11-06.zip",
          url: "https://drive.google.com/file/d/14bdniZboBgkDY9NRMBe5nHx_6Kns5hqf/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 27679882
        },
        {
          label: "briefings-diarios__v31__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1vPIDxrxhKKbdKwczZvX_U3TCFIPK0G8a/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "briefings-diarios__v31__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1WeV8azQkr9NHTw7YiMDF6ItbyfrVKRu0/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 7756938
        }
      ]
    },
    extra: {
      published: "v31",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 7 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v31. Commit 67072f1de8d617b16f2e5dddae19b47bf46877f8. Implantação appgdep_6ae9c584395c8191861ce5b69cf623b0. Última versão salva v31. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v31",
      url: "https://briefings-diarios.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6adfa369ff1c81919002bf4e5b84a68e",
      name: "BULÁRIO COMPLETO",
      slug: "bulario",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v4",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1rHTT0hK7qkk5iTAz67vYi5zr684pbFO-",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1yGgSvVN4pzeMQ4GFxD2BRLzv8dCMMc1c/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8801
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1kDZ5E92JvN7TuDXXPDY20HAJhVb5lHkF/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 456839
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1Ry2KtLK6EpGW2jVcVK6oHcwOdmajElx-/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 3365517
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1vI4XRMSlusKnSvocjnh4ajwhOhMFpdYD/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1648
        },
        {
          label: "bulario__v4__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1-Uuqk4LYrRv6U1gHt0fIshlA10vt_4Jq/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 13607037
        }
      ]
    },
    extra: {
      published: "v4",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v4. Commit 5d506a085d657d1d0ef3a8e67bb53d202be289f1. Implantação appgdep_6adfb7ef76fc81918a590ae75e136fe1. Última versão salva v4. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v4",
      url: "https://bulario.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6aa34e60c8ec819195b1e0a2b11ae221",
      name: "DERMATOLOGIA",
      slug: "dermatologia",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v45",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1xRZqf9xdROokNkeb3ID-H87cSPXnJ74c",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/17RkMHB2Ww0eM8tdExCterl2LfTRefr7K/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 10085
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1mvintqN_CI_WZh3iGxmTNIo-gVBnCthz/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 26221
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1wZSaMYyScoGRugJSNHuS9bthms8E5_Hx/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 505531
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1nGsyHzD66JiZfHvmJi_FNqeSruuR-c28/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 3689
        },
        {
          label: "dermatologia__v45__2026-11-06.zip",
          url: "https://drive.google.com/file/d/14Ih3aAUZ67gzQvjcQx62gFpVcJaJvFII/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 9345850
        }
      ]
    },
    extra: {
      published: "v45",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v45. Commit f02bda7c584b9b0588a2cf8e421fdaf8c12ebea1. Implantação appgdep_6ade25fdc7488191a5315f8d20a2c19d. Última versão salva v45. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v45",
      url: "https://dermatologia.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ac3909b7f20819182920a376b383db3",
      name: "Drogas CardioPapers",
      slug: "drogas-cardiopapers",
      risk: "Baixo",
      access: "Privado confirmado",
      integrity: "Verificada",
      match: "Não verificada",
      backup: "v11",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.\nLicenças de documentos e bases embarcados ainda precisam ser conferidas.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1eWWGAZdT2c8c2Lcm3Md31BM2eMyNjFMa",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/178WLf3jSkrjQNWDl5rtpl0zfEZucvYQq/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8859
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1khGmW8pKUSjdzJ2ihmXoH9yvdjsJ5CYR/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 6175
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1yrHQpbLSPaqhHWmh-VlbOh3-RNYhF1tY/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 34332
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1SAyna_YPSXe-oXdqQdJaQH3PN2K__w0C/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1751
        },
        {
          label: "drogas-cardiopapers__v11__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1PjmYR_TW9NGmDHR7wfostPj3nR-htbP8/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 1981132
        }
      ]
    },
    extra: {
      published: "v11",
      match: "Versão coincidente",
      risk: "Baixo",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v11. Commit 44d5ce094c70605c4cb16c7567c6ed094dbc2e22. Implantação appgdep_6ade268c012c8191873696a3f7ac686f. Última versão salva v11. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v11",
      url: "https://drogas-cardiopapers.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6abc7d5bd0348191aae2f1e96814c82a",
      name: "Emergências e Terapêutica",
      slug: "emergencias-e-terapeutica",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v18",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1aiEgcXMR-8S2cKIVbzH50Cwq8k9OUQ6x",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1MIqWQfzkMOAU8bSCiMNPHtospRvRKYph/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8936
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1RT8_uO__6Kg1EtFXbkG6mlYKx5gJRgqL/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 5443
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1Z2vGas-2I6qxatSVKseHYlzgvAjXM_hA/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 366685
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1_REbjWR7IhB3pEBVH2paTeSNcE5Xpu_b/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1529
        },
        {
          label: "emergencias-e-terapeutica__v18__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1SUp_G_dBV1QuqiF9g-kAqL6suYugJEFU/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 2682581
        }
      ]
    },
    extra: {
      published: "v18",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v18. Commit 0cf78b8837d911da5240d733f41efd05f1e2c164. Implantação appgdep_6ade313e789c8191b152fe3d0e693e8f. Última versão salva v18. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v18",
      url: "https://emergencias-e-terapeutica.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6abc54b8b4248191870b63a85fcbbed3",
      name: "Escores Clínicos",
      slug: "scores-clinicos",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v131",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Revisar pendências históricas de testes e patches antes de ensaiar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1CgNWRaSZLmqjjZozpHuosHYeaVL8l504",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1GIY044MpbU3xK-fxbgXzlpSB3TRfdUFa/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 21032
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1n2Ocw_y0C7ELUF8xpqVcPEW06n-v0uPQ/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 688920
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1_9XiU8MsNepi6ch-RGqahY-3-q5njE6b/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 254935
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1z8OgGvWiu03lWORQV54wy3sHL9yTN1KV/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 8166
        },
        {
          label: "scores-clinicos__v131__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1p5U1zumIGhNZs4vpjutKL9q9nhUnY6He/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 16818475
        }
      ]
    },
    extra: {
      published: "v131",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v131. Commit add0d23d4cac44d9098625ea0e6ae46f9385d9c7. Implantação appgdep_6ae0ac79e1648191b28ba8a4401db5a0. Última versão salva v131. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Revisar pendências históricas de testes e patches antes de ensaiar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v131",
      url: "https://scores-clinicos.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ab730b4dbe08191bcbe6ec71b87e243",
      name: "Estudo Continuado",
      slug: "estudo-continuado",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v49",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 10 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Revisar as pendências históricas de testes e patches antes de restaurar.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1mRn__QfLoM8FC9nXEVctZ1JkVfy2T6o5",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1j4Y36y_rTtlKg4v2suqV702etXaQ23E6/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 11207
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1a8ePDr2lxHME-uuxJilkw0OS99dy8Ytv/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 91143
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1DA_czJHZXWILJp9-jOFMZi8kV2co2pMn/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 831655
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1X7c92D_aFjHhBumulYC9ktjAqn82qivC/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 2931
        },
        {
          label: "estudo-continuado__v49__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1LhE6a983qvpbbvPQfcJKS5qYFjc5oqyv/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 99501994
        },
        {
          label: "estudo-continuado__v49__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1rD1DkPUHTdmTe6hyCmsBfUZukh9lv9uI/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "estudo-continuado__v49__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1PCCu4ZumDNZR-kfIOTWlsTiBK_IDtUCv/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "estudo-continuado__v49__2026-11-06.zip.003",
          url: "https://drive.google.com/file/d/1YDKg78NP_asQAnmyy4k_GbrQI8oFZbJg/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "estudo-continuado__v49__2026-11-06.zip.004",
          url: "https://drive.google.com/file/d/1WNSmH59jv5nbexk4bhmL6eui6wuz3Kgn/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "estudo-continuado__v49__2026-11-06.zip.005",
          url: "https://drive.google.com/file/d/1YwYUqBFZcCc33sq2iChkNiUVknb6XHHN/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19810218
        }
      ]
    },
    extra: {
      published: "v49",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 10 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v49. Commit 7fa202d85ff7268425e4f341d429ea5a239995e9. Implantação appgdep_6ae9c3efd75c819192802d77eafbbe5d. Última versão salva v49. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Revisar as pendências históricas de testes e patches antes de restaurar.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v49",
      url: "https://estudo-continuado.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6abc5fbea2e48191b5bfc84d5779863c",
      name: "Farmacologia Pediátrica",
      slug: "farmacologia-pediatrica",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v21",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/10ei2RQKW8ds7CX9vmvO-nctiTzQniBrp",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1nAmdI3fin71St79akLuu1-ES7HFhS1Zm/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 10208
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1-YkNzTXqtPgC8df1HHdPoJu8wEneZQVZ/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 16599
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1TnErFCWju6Sv3FCHM2pI4SycOJLp53wK/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 675259
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1cUwC1vm5Wb-tBuNESuBZPabljaAi-zdI/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 2191
        },
        {
          label: "farmacologia-pediatrica__v21__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1QA4KTNSFE0nIOkWro1H7DpyEgXtaEU_S/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 41283371
        },
        {
          label: "farmacologia-pediatrica__v21__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1rNoJwmLUvYm8p6o7X751YtW2f5jJmamr/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "farmacologia-pediatrica__v21__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1v1mr7Llxw55pVGPHbTL70xqlpxhJtiWk/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "farmacologia-pediatrica__v21__2026-11-06.zip.003",
          url: "https://drive.google.com/file/d/1aNImQPZBSE8deNGLcUlgvsXMKYw-37xB/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 1437483
        }
      ]
    },
    extra: {
      published: "v21",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v21. Commit e57aa73c58794e39481f546a26f1590276d4155a. Implantação appgdep_6ade36f2aedc8191ac808dd8f5309814. Última versão salva v21. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v21",
      url: "https://farmacologia-pediatrica.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6a824dcb8ec8819191272f5781e2d9c2",
      name: "FOLHA DE PARADA",
      slug: "folha-de-parada",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v96",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Conferir testes e patches históricos antes de validar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1037iTtV7LGL1_Uo5M1jdmaGMKIomQLrL",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1-JD0WkCEZCYiXqqNrAIHawbayg7D8O02/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 10919
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1Yhjt9BMcCCC0gPwCFSItxyJ1xJEzDXIJ/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 31656
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1anTLfdnNVMLDZ1lMEN4NdA2tfk3vPeWF/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 606607
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1VIZQ2JZsIPpMwCU2RNjBnMP3MJ0l4zK7/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 3089
        },
        {
          label: "HISTORICO_PARCIAL_04_Folha_de_Parada.zip",
          url: "https://drive.google.com/file/d/1ZqcmHGJZRCTyUJ5z9T0q-juu3k9PLLuk/view?usp=drivesdk",
          type: "Backup",
          visibility: "Privado",
          bytes: 2729868
        },
        {
          label: "folha-de-parada__v96__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1dJ2-1yYdsfBubvr7fR9HgscvMgP7K6HU/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 11025221
        }
      ]
    },
    extra: {
      published: "v96",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v96. Commit 553804c9f19b4dec30df3058820a11d6b445bdd7. Implantação appgdep_6ae78088e814819186075638201d0e20. Última versão salva v96. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Conferir testes e patches históricos antes de validar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v96",
      url: "https://folha-de-parada.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6abc7d7a08a481918e60872e9649de73",
      name: "Guideliness",
      slug: "guideliness",
      risk: "Baixo",
      access: "Privado confirmado",
      integrity: "Verificada",
      match: "Não verificada",
      backup: "v30",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.\nO pacote contém estado operacional de tarefas de pesquisa. Preservar em ambiente restrito.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1Vh4H2XaSNyowwEtzDHUSHcHZG4IZJ2EX",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/1NEFo_16dl6Fe1HAqe5H4DnlEHImzPq0y/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 9556
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1V-BuU6KGgryhNyRyOGP36WzqS6tONtW_/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 10025
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1tOTAmnin2xUUzUcwxU3x_6_5w12dVL4F/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 449065
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1fpd1fwCMZdzZrUs6-DhJoSHFLhIFP0m4/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1889
        },
        {
          label: "guideliness__v30__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1f9mLVPxESlM8fIobhezz0q1J-ZHXBcon/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 9902454
        }
      ]
    },
    extra: {
      published: "v30",
      match: "Versão coincidente",
      risk: "Baixo",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v30. Commit 4cba577e7b3351132f9745a4cfa6196247a3b7df. Implantação appgdep_6ade3153972c81919c17ab71e6a2a3ca. Última versão salva v30. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v30",
      url: "https://guideliness.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ac3e3d4ebf881918b6e5232884ca411",
      name: "infosWB",
      slug: "infoswb",
      risk: "Baixo",
      access: "Privado confirmado",
      integrity: "Verificada",
      match: "Não verificada",
      backup: "v102",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.\nA proveniência inclui URL assinada já expirada. Há licenças de materiais embarcados a conferir.",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/13ZNc4d_P0dmlFin9LvGuI0NjBgXmeuEs",
          visibility: "Privado"
        },
        {
          label: "00_GUIA_DO_ACERVO.txt",
          url: "https://drive.google.com/file/d/10SYrY_UXe4qJdA9Q5iwvZSdr-1_eawxf/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 9030
        },
        {
          label: "01_INVENTARIO_COMPLETO.csv",
          url: "https://drive.google.com/file/d/1JRDxGkbEc91EhBuWDvCcI8D7u4FGJ-y1/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 12875
        },
        {
          label: "02_FONTES_E_LINKS.csv",
          url: "https://drive.google.com/file/d/1fW50oqSvvpB9kvSEcjb4BmSTau-U3PBr/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 258789
        },
        {
          label: "03_PROVENIENCIA_E_COMANDOS.json",
          url: "https://drive.google.com/file/d/1-UU_He29j5d71gx4QhpZOY5i-AQKyDag/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1449
        },
        {
          label: "infoswb__v102__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1A6vu6-vbj2-WfQRGWdT6RkYtIypvhgGz/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 1565247
        }
      ]
    },
    extra: {
      published: "v102",
      match: "Versão coincidente",
      risk: "Baixo",
      evidence: "Inventário de 09/11/2026: pasta e 5 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro e hash do pacote coincidente com o guia.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v102. Commit e6a8e2381c6ff93d7c4566d39fa03ca11b7828cc. Implantação appgdep_6ae780cf48188191be2b1313223ba746. Última versão salva v102. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v102",
      url: "https://infoswb.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6a904cbee43c8191864925081a6dadd4",
      name: "Laboratório e Raio X",
      slug: "laboratorioeradiografia",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v79",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 9 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1Eqni6veGyDvcIwGhFcAKCOF1_ouIpnaz",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1OMlCDkeI5-Xr0W8QNO42bNRxWRbqv_M_/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 7940
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1dNzHkSzATAEqSvxkkeD3JGQmn7l_phsX/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 42860
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1UuTtCl4yUxIOPbjVkqKTkIs2y-C8fXzx/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 17392
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1C1lW5HA9hvE-kUJxd_nQytchusbg0dT8/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1882
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1HQxE5rsAblH81hoYtDVD9qxPdWURTGys/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1418
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/1w0FFEzk3Naj7W8BDFeLZJgRfVOkRLDUG/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 2187
        },
        {
          label: "07_Laboratorio_e_Radiografia.zip",
          url: "https://drive.google.com/file/d/1qp3m8s50ZJjGOoQfjgCn4LQIcGQDZIJP/view?usp=drivesdk",
          type: "Backup",
          visibility: "Privado",
          bytes: 1999499
        },
        {
          label: "laboratorioeradiografia__v79__2026-11-06(1).zip",
          url: "https://drive.google.com/file/d/1PeOdA7JLw5fNwW2HGYjPTCOU0tgfbdCq/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 4363927
        },
        {
          label: "laboratorioeradiografia__v79__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1quBXt0cIXt4huZ95KAHwj-IpkWD1ysAR/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 4363927
        }
      ]
    },
    extra: {
      published: "v79",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 9 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v79. Commit d66d93e6825b6304e1c84c062903ad64f93b0b3e. Implantação appgdep_6ad8c69d2ec88191a618b54c1a93f7c1. Última versão salva v79. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v79",
      url: "https://laboratorioeradiografia.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6adc166c56c08191bf58bb5d123cab89",
      name: "MEDICAÇÕES ANVISA",
      slug: "medicacoes-anvisa",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v32",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 12 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1Jb5MHSYXAnfmGEmOw9RuV2G7CUX0uVc5",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/135JLIgcgOwntvHLKY0AqzEbNQL-TDPJL/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 7929
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1I2WattTURDSdodJfzm1XQsDYQHI2yXJY/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 1423120
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1RqiMxKO1okFuz8Rlc6nD1OKRt3xU7vAm/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 530553
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1kbSgoEEDRL5IR6wGnN-FYbOmxgKXp0Ob/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1909
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1Ow1tRJYWlQMbsgQOj0EfYXqoSxlT3Jol/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1416
        },
        {
          label: "medicacoes-anvisa__v32__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1v5CpN2ICqao3tM95_N3gWlWITNXHNiRG/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 100254514
        },
        {
          label: "medicacoes-anvisa__v32__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1a5G32BnY3OS8kVYA1ycoMhgkupk4HcSr/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "medicacoes-anvisa__v32__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1etGiYBchgaMCWvfbkggsfhfGxi7_XjvF/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "medicacoes-anvisa__v32__2026-11-06.zip.003",
          url: "https://drive.google.com/file/d/1ScBflgvzGXjyIx1DNLXXWWC8tALmGiDS/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "medicacoes-anvisa__v32__2026-11-06.zip.004",
          url: "https://drive.google.com/file/d/1q4Da-kqSuysOKHmZarNv6b3nnl9J5VOF/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "medicacoes-anvisa__v32__2026-11-06.zip.005",
          url: "https://drive.google.com/file/d/1jdXXGm3H7NYQ0l2Q7Py8mepp_fH8wW8A/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "medicacoes-anvisa__v32__2026-11-06.zip.006",
          url: "https://drive.google.com/file/d/1HXWRmJOmEzeulpB_9VK8Hzh_uSxT8juq/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 639794
        }
      ]
    },
    extra: {
      published: "v32",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 12 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v32. Commit 0f9c0c4bd4610ce0ffc2b416cded087d722d42dd. Implantação appgdep_6ae780a97fec8191b434d02c993e9a10. Última versão salva v32. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v32",
      url: "https://medicacoes-anvisa.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6a7750eac2c481918af84a3871119c13",
      name: "Medicações Pediátricas",
      slug: "medicacoes-pediatricas",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v188",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 7 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1odbwTqJH3xEF4nyVLWf24SxykD9hCIfb",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1LbHgJnXq-IeQEJDf7nOV9Dg3Jwfnro_y/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8577
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1K3VVftJ2HWQ-BY3SNju1aSIcERHrcqDZ/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 96778
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1GRdWAvcrWWuch4SZmDNPhPXPfgi1uJQS/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 38597
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1evF6DKBK8MRc6pRu7xitsfza6XXc3_Wa/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1516
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1OY_EHK72Z7VWMGXG1Gix6A1Xq01gdnDf/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1423
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/1_M0HUM6AZXqiXFdPqffFpQgI3jX67q0k/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 2070
        },
        {
          label: "medicacoes-pediatricas__v188__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1IhHfXr_OmjlXPfFqxkkmThFlrXkVhkFd/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 20318627
        }
      ]
    },
    extra: {
      published: "v188",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 7 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v188. Commit c15f508910df70eba1cd3d15a8aaf0d64d513912. Implantação appgdep_6ae26337c7408191ad121fa098858769. Última versão salva v188. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v188",
      url: "https://medicacoes-pediatricas.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ae951f03f5c81918432e78ff9813e3b",
      name: "NEONATOLOGIA",
      slug: "neonatologia",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v3",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1EnZnq6qLqEW_roFY_wPfetiRYu52PI10",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1t01uJMbjHrwlke9Fyfv1zq-VfQeqZV5n/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 4950
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1mnoJ2kM-2EJSif54jtHzATGWJjVNiimN/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 12937
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/18UzTilqALFB9Q95wBo5EpMX15i-Wbs4y/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 4053
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1-STIcVc6hZMdJZOm2qPKy6uu-39h5Oji/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1506
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1FpZgnUSjiIb0DcqQZUAT63b-tYaT41Zr/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1408
        },
        {
          label: "neonatologia__v3__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1ML-5cl0N9rMlweVyiA03ryHSPiqMb2br/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 1490302
        }
      ]
    },
    extra: {
      published: "v3",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v3. Commit 72cb851fc7735793b7c126cb73924c2a80a5e74d. Implantação appgdep_6aec30eefd9c8191a1ab2bbf9494d6ee. Última versão salva v3. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v3",
      url: "https://neonatologia.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ac3e1eb87a08191b9e0dcf754384f68",
      name: "Orientações aos Pais",
      slug: "orientacoes-aos-pais",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v275",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 9 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1bOMIKNPOrIH4gUZy0UR_T-oF8hmT26x7",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1usyJ3JKkxegqjHBwlkhtsaDEqCKUWfW2/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 7120
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1P4XJPwJM0XlGLZz_3KO4E6Y3tnoWK3px/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 1719041
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1jmmIHQZrGST9K7R8ub2-tk9qGCR3PQ9k/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 714924
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1Hxf799EdoiIQsq3H8Y-rE6HpbYsBp1C-/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1687
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1kGdhePgvqrdhviNq2sevruoLYCCJbH6U/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1420
        },
        {
          label: "orientacoes-aos-pais__v275__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1sWJrq3EqeZolOSmXnbeejRDYjOU3o_b1/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 47419726
        },
        {
          label: "orientacoes-aos-pais__v275__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1fq4mMIe3uxXJ5_UnUoXvC8MrNZd4MPzp/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "orientacoes-aos-pais__v275__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1HqkEbBaqaCh2ICnZZzdNRCm8rGyXvzuv/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "orientacoes-aos-pais__v275__2026-11-06.zip.003",
          url: "https://drive.google.com/file/d/1hybYkLRAJEWdxU6bcPrAETeI5AkfuSz4/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 7573838
        }
      ]
    },
    extra: {
      published: "v276",
      match: "Versão divergente",
      risk: "Alto",
      evidence: "Inventário de 09/11/2026: pasta e 9 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v276. Commit 0f80e56cd900d81c752d6faceb9100f53e98bf10. Implantação appgdep_6af2971026f48191990d0a8374ea995f. Última versão salva v276. A numeração do pacote difere da publicação confirmada.",
      actions: "Preservar o backup v275 e obter uma cópia da publicação v276.\nVerificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v276",
      url: "https://orientacoes-aos-pais.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6a96eeef557481919e4dbdb4c25839ab",
      name: "Pediatric Flow — Emergência Pediátrica",
      slug: "pediatric-flow-cdss",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v88",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 10 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1VF2KvGzBCbHUDYyXXHaLLkp1wVmqvgWp",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1k91ffGV88emsNCeiYYJ34qRe6NxVX7-j/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8053
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1JV7G0QIaXh8ZPytjamYudQ2nS4KiW-lE/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 61829
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/14dNDSDZ1D6gMQp5PtKbf9ecuNZnC2wqe/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 25088
        },
        {
          label: "02_Pediatric_Flow_CDSS.zip",
          url: "https://drive.google.com/file/d/11RZHPCMxq_xqJYkshnlrLBF6xjodIPE8/view?usp=drivesdk",
          type: "Backup",
          visibility: "Privado",
          bytes: 5081854
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1WmHVNkn-z74OmfouwCy-bGAoAIsJhepo/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1513
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1dboB0wZHQ_PgTLV26D8_fBLeryK_UQow/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1439
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/1zqgiYivfga2IAyMO_LjKDhmbDePr7dOF/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 2118
        },
        {
          label: "pediatric-flow-cdss__v88__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1Sk5ClrwmDgmbAb5dNp7BQH0Q7vwyEHAI/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 27283678
        },
        {
          label: "pediatric-flow-cdss__v88__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1jI0n6QBpD2oYoz7ozOuifIUaVpyp_nu1/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "pediatric-flow-cdss__v88__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1f7AkfOE6y9uOFpG8NneK_KDCaCCK7-Tp/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 7360734
        }
      ]
    },
    extra: {
      published: "v88",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 10 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v88. Commit 25142288076c31ee745811d6474307bb1cbed39b. Implantação appgdep_6ae27383e5c88191b346e53f0eb320cf. Última versão salva v88. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v88",
      url: "https://pediatric-flow-cdss.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ab82563523081918d7d58c84c8bc547",
      name: "PRESCRIÇÃO INTEGRAL",
      slug: "prescricao-integral",
      risk: "Alto",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v69",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.\nO guia declara omissão de wa_profiles e wa_rate. O pacote recomposto não foi testado.",
      evidence: "Inventário de 09/11/2026: pasta e 17 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Reunir as 11 partes na ordem numérica do guia, validar o ZIP recomposto e documentar o hash.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1yFFH5NJx7bNFnwTVOPDDWPtB2dIEudKD",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1qAi8KTtPmGd47dQXOGS6zM5WRuu_1J1c/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 11016
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1oFPAo77OH59Ojj8B3bMJgskkPB8EcoPr/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 162546
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1SCflda7GdsZUts2NjVD42gkQE19NcG6c/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 62185
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/11Psk1BLyGCIn0CabCKmS9oW6AgMIihxy/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 2236
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1yBpMJpZkiLL_gbSPsr5hTv7A-uIdpycf/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1418
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/1VbXF08A-KqHoLmp237Pnvgih-eR0NTbq/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 2085
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1jb-iHGHjXxJbw4Ma68XdItnAwd3LcgIC/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1rn6du-l5vwO2v2ZkGSQehJTR0Et9dluH/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.003",
          url: "https://drive.google.com/file/d/1NAyYEWELT0HJf5RfJX0seecNcPdA5Qfl/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.004",
          url: "https://drive.google.com/file/d/16tR9blJe9vSH2JBUtnBLkntsGMT14itE/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.005",
          url: "https://drive.google.com/file/d/1Hwgvum0KTsPQn9K2pszgVi2hZvecsXXF/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.006",
          url: "https://drive.google.com/file/d/1KQYxUCsuKsqzV5KHSvxTM1to7AnsJXAs/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.007",
          url: "https://drive.google.com/file/d/1gGpWBa8QSPhQlhYFYyofoiwc6RZHx8yn/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.008",
          url: "https://drive.google.com/file/d/192U-njddj6N76KJdkffEWdzcbR7efK1y/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.009",
          url: "https://drive.google.com/file/d/1OL9Oe-4AxJQHJb1htg5CsQpuTwbilCNl/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.010",
          url: "https://drive.google.com/file/d/1EyZvVTclcM9NLWych5sCH8cXMCDpFCb9/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-integral__v69__2026-11-06.zip.011",
          url: "https://drive.google.com/file/d/1x00t301SPlE4cpO36R31v5DJHftro73E/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 8480547
        }
      ]
    },
    extra: {
      published: "v69",
      match: "Versão coincidente",
      risk: "Alto",
      evidence: "Inventário de 09/11/2026: pasta e 17 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v69. Commit 39924068392884620b8d2ed1a6587d18bf868eba. Implantação appgdep_6ade32edd08c81918b38f845760d5715. Última versão salva v69. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Reunir as 11 partes na ordem numérica do guia, validar o ZIP recomposto e documentar o hash.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v69",
      url: "https://prescricao-integral.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6a6e0d5a4ae881918e3fe01410787335",
      name: "Prescrição Pediátrica Segura",
      slug: "prescricao-pediatrica-segura",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v477",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 12 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1U40vWk4g3X-SL8LKTN8iTwiB5XK_I_cB",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1z7ENY_BI8-JUS56dtfVZ5iFG2vrrXOj8/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 10172
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/18joZolT7p6xvi0-XlkmV6aPhTHnfmSdM/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 981083
        },
        {
          label: "01_Prescricao_Pediatrica_Segura.zip",
          url: "https://drive.google.com/file/d/1WgIZtKmZYEzF9uoO6h-V3cocviPDsZnJ/view?usp=drivesdk",
          type: "Backup",
          visibility: "Privado",
          bytes: 18829885
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/104Ncvj_MRNdVRvV9RmN22aIAzeLTq-vP/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 402339
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1ZfYMkHML8tfwcBqV3efnMgZVJHf18h7G/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 2093
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1vo4UqAFO-rvdYLY87-f4MhzHeDESCJ06/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1429
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/17AKCXuGtfolG_XUVZiStAxqATdOiOXAn/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 1583
        },
        {
          label: "prescricao-pediatrica-segura__v477__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1jIeXtaT2O9bz4zPHZ-ZPaE0elgc4rneX/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 64528361
        },
        {
          label: "prescricao-pediatrica-segura__v477__2026-11-06.zip.001",
          url: "https://drive.google.com/file/d/1WhFJfiYXdHw1JUfzpzoioWH-ea2hiJMA/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-pediatrica-segura__v477__2026-11-06.zip.002",
          url: "https://drive.google.com/file/d/1BRrwMIDyULT-FKOzKAOaen_OGBBIT5QR/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-pediatrica-segura__v477__2026-11-06.zip.003",
          url: "https://drive.google.com/file/d/1hLh4MqpyPScoZKEJ2pLiRZZUxqxrdruR/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 19922944
        },
        {
          label: "prescricao-pediatrica-segura__v477__2026-11-06.zip.004",
          url: "https://drive.google.com/file/d/1uzY-sQM1OGcxa7J8-raHoAClTVh1yCiu/view?usp=drivesdk",
          type: "Parte de ZIP",
          visibility: "Privado",
          bytes: 4759529
        }
      ]
    },
    extra: {
      published: "v477",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 12 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v477. Commit 72f5d6d4399e9394f01b59a5d27a6cca4986be89. Implantação appgdep_6adf98ec835c819191717a445c997b18. Última versão salva v479. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v477",
      url: "https://prescricao-pediatrica-segura.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6adb25460c0481919662821b5da71017",
      name: "Receita PED",
      slug: "receita-ped",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v11",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1uPcuTFynecSIxb_SkbB92xBq2dToPnec",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1vu-edZqHohJ2kjaai1_3It8pm3HXIbw9/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 7478
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1XZ5auOx7Hspjle-s8ZRSYtgt8fyc4f4C/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 35164
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1Sjh_6tDUvb0o4Ahxcw7HJhxsdq2UTRGq/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 13300
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/11TK6BtC81nT0soDHkK4z95bdRL2z1E-R/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1903
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/10K7aCyOT7OkReKFuLo57RVuYnqENKflU/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1408
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/1hZjpkYiKo8Q7VfxbWkqcaU-q3txcHkyz/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 785
        },
        {
          label: "08_Receita_PED.zip",
          url: "https://drive.google.com/file/d/1ipW060Lnhgch1fqk1tme3rIEn-k0pM4c/view?usp=drivesdk",
          type: "Backup",
          visibility: "Privado",
          bytes: 288364
        },
        {
          label: "receita-ped__v11__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1s7LB3xZiHv5tSotAsaW0rs5IzevQ04Fn/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 16755668
        }
      ]
    },
    extra: {
      published: "v11",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v11. Commit c45c7156af2ce30f3a61f2c761e164cc72f8e13b. Implantação appgdep_6ade331842c8819197fe8a484dcaa744. Última versão salva v11. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v11",
      url: "https://receita-ped.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ae605fcf24c8191b1b371d216802102",
      name: "Receita Ped",
      slug: "receitapediago",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v3",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1Zc4WeyeBzKscbi0xK7B5xihVB5k5B9Xm",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/11TpjH3YHoyGgfeqhvcz2TxfVKwuHpkFw/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 4560
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1WaseOxV8asbjFFuHzsqvdvG6fm86y3w6/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 7496
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1PK78iR5BWYDgq6gUzIZCh8XtMACtxppH/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1671
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1o2z7hXQt-qI146CPJLzK6QA9nrzXs-gL/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1508
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1VcXNQNSLTxpC9n_UxG73Hc8O4rH1eocK/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1407
        },
        {
          label: "receitapediago__v3__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1VxJir0n1qFw_EWC375tbQHUt-Yvty4vB/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 628496
        }
      ]
    },
    extra: {
      published: "v3",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v3. Commit eb5ae5d97467b23120e1643180d27813a9b8c559. Implantação appgdep_6ae77ff73514819185b00e7477c5d3c6. Última versão salva v3. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Link privado",
      visibility: "Privado",
      label: "Site publicado · v3",
      url: "https://receitapediago.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6ade0616a0ac8191ae6c5efb5abba541",
      name: "Reidratação pediátrica - novas práticas",
      slug: "reidratacao",
      risk: "Baixo",
      access: "Privado confirmado",
      integrity: "Verificada",
      match: "Não verificada",
      backup: "v10",
      published: "",
      branch: "",
      dependencies: "Site estático servido por HTTP. O pacote contém dist e carrega HTML local por fetch.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.\nLicenças da fonte tipográfica e do PDF embarcados precisam de conferência.",
      evidence: "Inventário de 09/11/2026: pasta e 10 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro. Tamanho e SHA-256 de 30/30 itens do manifesto conferidos. SHA-256 do ZIP: 94360d30a547cd59dfb3fdc48cb08f51de186bcba2a522ae5aabfb65c4b96bb0.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1ZaZNI5v-kgUrjrpsdR5RNn8RFmGLUeVs",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/14qe8T2GlGL4x3xJ1WwmBLBzxXKUSXbRY/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 4785
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/16TlgZnF4sZklyI-oBEzM-hoogt6gxM80/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 9151
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1_g_vgECyLfsWtes82XqIIP5HxDJCsj3Y/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 2309
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1r2XqkwVcq1nFju6YTgANLeQjXIyTYRaM/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1505
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1IdjP4xFjntAedxBbEtFmlH67ZfnxrlCW/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1440
        },
        {
          label: "calculadora_reidratacao_pediatrica.html",
          url: "https://drive.google.com/file/d/1v3b9D0V3M-eCx4NbWx2VVKoQ8KsGrQFf/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 5720
        },
        {
          label: "reidratacao__v10__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1f5JrruyajgQ7cjoeOR7bI7neJuaYpIQE/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 229597
        },
        {
          label: "reidratacao_pediatrica_site_objetivo (1).html",
          url: "https://drive.google.com/file/d/1IbJQYNAZXgqcY0JFVlfJy3wdnr8hFI8M/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 16098
        },
        {
          label: "reidratacao_pediatrica_site_objetivo(1).html",
          url: "https://drive.google.com/file/d/1jAelVd2SevQvDFi-k7R0suzpiQ45Rim3/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 16098
        },
        {
          label: "reidratacao_pediatrica_site_objetivo.html",
          url: "https://drive.google.com/file/d/1tuTSw_Qpug_m0TNvDJSuaQa52MmRVTg7/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 16098
        }
      ]
    },
    extra: {
      published: "v10",
      match: "Versão coincidente",
      risk: "Baixo",
      evidence: "Inventário de 09/11/2026: pasta e 10 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. ZIP aberto, CRC sem erro. Tamanho e SHA-256 de 30/30 itens do manifesto conferidos. SHA-256 do ZIP: 94360d30a547cd59dfb3fdc48cb08f51de186bcba2a522ae5aabfb65c4b96bb0.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v10. Commit 86ed43af9d2d213df9a2b6680ae025a946abd5b1. Implantação appgdep_6aed4afbdd50819193e2774f16929a8f. Última versão salva v10. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Realizar restauração isolada e registrar o resultado.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v10",
      url: "https://reidratacao.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6a7b56cf594c8191a064c4ba4beb90d7",
      name: "Soroterapia Pediátrica",
      slug: "soroterapia-pediatrica",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v96",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1tKD5ssE9WBZba8PZAOiYBvF6BTSmqR4J",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/12ydwRfdfEkFnR2oIPZh0Wex41FVTA2F9/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 8086
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1TjYJXJOQ613zSosLg20p7N-RcZzMId-B/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 48401
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1aqJr0_2KVlNZTNswcDlgIg2_9Qy266zO/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 19251
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1a52owFqGGeIEdHf4clWQ-QwC4hnC4lRw/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1516
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1-PGSKqLvtXAo5z4ssYb7Vei4LkjRtst6/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1420
        },
        {
          label: "05_Soroterapia_Pediatrica.zip",
          url: "https://drive.google.com/file/d/140C2-BSsIy8T6n8Mi53KERsu1RodZoYK/view?usp=drivesdk",
          type: "Backup",
          visibility: "Privado",
          bytes: 2358457
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/1f0gBUFPSzi4pmT8rEw-U8E3CJqYyImtC/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 1586
        },
        {
          label: "soroterapia-pediatrica__v96__2026-11-06.zip",
          url: "https://drive.google.com/file/d/18rn5PTw-reqE2c-mY7d0N_J-iSwyZXCP/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 10140865
        }
      ]
    },
    extra: {
      published: "v96",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v96. Commit 8211c0e70b94c95d88a5539e887119023f383bf1. Implantação appgdep_6aed36ef5e5881918df8bbe18c08ab32. Última versão salva v96. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v96",
      url: "https://soroterapia-pediatrica.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6adb23154158819182a474d6d3c744dd",
      name: "TERAPÊUTICAS",
      slug: "terapeuticas",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v6",
      published: "",
      branch: "",
      dependencies: "Ambiente e serviços externos ainda precisam ser confrontados com o guia e o código.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/1oRAQlbTrvpCH5VE4tJ-pFnHD2bGY-T1f",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1_0Xg3FAKrV34Z1diCS9keJt--VvmpsyG/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 6069
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1MDSz2HJ-E_FCeQWGFq08rB4H-eNdsAq1/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 189826
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1e6_s2hL4YzPdEReGxaabg1XLeES6oViE/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 67583
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1cvZgIlZjjQxtY6B1mcDF-GPzIoAdnLfd/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1506
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1B9CM4hE3DVwqnowQMQjE8ni3bptReRJZ/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1409
        },
        {
          label: "terapeuticas__v6__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1c03st5Umopj9QJBAlY1V44fDaWs6WRFY/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 6764051
        }
      ]
    },
    extra: {
      published: "v6",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 6 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v6. Commit a5d46bdbea316e4eb762569f6fdac11a9f5a55c3. Implantação appgdep_6ade2671353081918064c35db8719762. Última versão salva v6. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v6",
      url: "https://terapeuticas.iagovalmeida.chatgpt.site"
    }
  },
  {
    base: {
      id: "appgprj_6a7674b1eb4c8191881fcced25db6d91",
      name: "Ventilação Mecânica",
      slug: "ventilacao-mecanica",
      risk: "Médio",
      access: "Privado confirmado",
      integrity: "Pendente",
      match: "Não verificada",
      backup: "v73",
      published: "",
      branch: "",
      dependencies: "Manifesto de dependências indexado. Instalação e execução pendentes.",
      limits: "O índice registra exclusões de segredos, infraestrutura do provedor, histórico Git integral e parte dos dados externos. A extensão dessas exclusões precisa ser confirmada por projeto.",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências.",
      resources: [
        {
          type: "Pasta do Drive",
          label: "Pasta do projeto",
          url: "https://drive.google.com/drive/folders/12c1Q66YFfzBl0UoOwsWEM1TPR5dPS8cr",
          visibility: "Privado"
        },
        {
          label: "00_LEIA-ME.md",
          url: "https://drive.google.com/file/d/1Wmn-lB7eD1S2oBX4J5NquWHMyM0rgBs2/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 7944
        },
        {
          label: "01_MANIFESTO.json",
          url: "https://drive.google.com/file/d/1EWGrxliDBx3qBFdp_iQg6zOseqwvm5HW/view?usp=drivesdk",
          type: "Manifesto",
          visibility: "Privado",
          bytes: 41096
        },
        {
          label: "02_FONTES.csv",
          url: "https://drive.google.com/file/d/1UdH5BcywC1F8zU79aa7hY0K3gEqjcH1z/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 15812
        },
        {
          label: "03_LIMITACOES.md",
          url: "https://drive.google.com/file/d/1A-qcZ7d_yekmiYFhVa3dW4J0zDWXeyTp/view?usp=drivesdk",
          type: "Evidência",
          visibility: "Privado",
          bytes: 1513
        },
        {
          label: "04_PROMPT_ORIGINAL.md",
          url: "https://drive.google.com/file/d/1thoHm9G9uzkCisg5pil39JVqwJMIjymp/view?usp=drivesdk",
          type: "Especificação",
          visibility: "Privado",
          bytes: 1419
        },
        {
          label: "05_package.json",
          url: "https://drive.google.com/file/d/1GqKv8U7_Mzx3wvXLuXnLKicXdldCsNT8/view?usp=drivesdk",
          type: "Dependência",
          visibility: "Privado",
          bytes: 1512
        },
        {
          label: "06_Ventilacao_Mecanica.zip",
          url: "https://drive.google.com/file/d/19wsCSpFWJAV8AoDL7t2Zp3fFEsMHvJVm/view?usp=drivesdk",
          type: "Backup",
          visibility: "Privado",
          bytes: 2875825
        },
        {
          label: "ventilacao-mecanica__v73__2026-11-06.zip",
          url: "https://drive.google.com/file/d/1atX4JHAp3lLTXDMdgPz-Skv8lID84vAs/view?usp=drivesdk",
          type: "ZIP",
          visibility: "Privado",
          bytes: 18026696
        }
      ]
    },
    extra: {
      published: "v73",
      match: "Versão coincidente",
      risk: "Médio",
      evidence: "Inventário de 09/11/2026: pasta e 8 arquivos vinculados ao projeto, com acesso restrito ao proprietário. Exportação do pacote em 06/11/2026. A auditoria confirmou os metadados dos arquivos. A integridade binária do pacote está pendente.\nConsulta ao Sites em 10/11/2026: publicação bem-sucedida v73. Commit 115aac45719f40807ea8f168cc1cc2d7a0cac094. Implantação appgdep_6ade31870ac88191b2ce9891a69ab5f9. Última versão salva v73. A numeração coincide. A equivalência de conteúdo ainda exige comparação de arquivos.",
      actions: "Verificar CRC e SHA-256 do pacote antes de testar a restauração.\nConfrontar o manifesto com os arquivos publicados e anexar evidências."
    },
    link: {
      type: "Site público",
      visibility: "Público",
      label: "Site publicado · v73",
      url: "https://ventilacao-mecanica.iagovalmeida.chatgpt.site"
    }
  }
];

// ../src/pkg/atlas-preservacao/app/api/acervo/route.ts
var dynamic = "force-dynamic";
var cache = { "Cache-Control": "private, no-store" };
var reply = (v, status = 200) => Response.json(v, { status, headers: cache });
async function owner() {
  return (await headers()).get("oai-authenticated-user-id");
}
async function GET() {
  const who = await owner();
  if (!who) return reply({ error: "Entre com a conta proprietária para consultar o histórico salvo." }, 401);
  if (!env2.DB) return reply({ error: "O banco de revisões está indisponível." }, 503);
  const rows = await env2.DB.prepare("SELECT project_id AS id, number, created_at AS date, note, snapshot FROM audit_revisions WHERE owner=? ORDER BY project_id,number").bind(who).all();
  return reply({ revisions: rows.results.map(({ snapshot, ...r }) => ({ ...r, data: JSON.parse(snapshot) })) });
}
async function POST(request) {
  const who = await owner();
  if (!who) return reply({ error: "Entre com a conta proprietária para salvar." }, 401);
  if (request.headers.get("sec-fetch-site") === "cross-site" || request.headers.get("x-atlas-mode") !== "edit" || !request.headers.get("content-type")?.startsWith("application/json")) return reply({ error: "Ative o modo de edição no painel." }, 403);
  const raw = await request.text();
  if (raw.length > 5e5) return reply({ error: "O registro excede o tamanho permitido." }, 413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply({ error: "Registro inválido." }, 400);
  }
  if (!body || !isProject(body.data) || typeof body.note !== "string" || !body.note.trim() || body.note.length > 800 || !Number.isSafeInteger(body.base) || body.base < 0) return reply({ error: "Confira os campos, os endereços HTTP(S) e a descrição da revisão." }, 400);
  const db = env2.DB;
  if (!db) return reply({ error: "Banco indisponível." }, 503);
  const id = body.data.id;
  const initial = baseline_default.some((p) => p.base.id === id) ? 2 : 0;
  const number = body.base + 1, date = (/* @__PURE__ */ new Date()).toISOString();
  const inserted = await db.prepare("INSERT INTO audit_revisions(owner,project_id,number,created_at,note,snapshot) SELECT ?,?,?,?,?,? WHERE COALESCE((SELECT MAX(number) FROM audit_revisions WHERE owner=? AND project_id=?),?)=? ON CONFLICT DO NOTHING").bind(who, id, number, date, body.note.trim(), JSON.stringify(body.data), who, id, initial, body.base).run();
  if (!inserted.meta.changes) return reply({ error: "O cadastro recebeu outra revisão. Recarregue o histórico e reconcilie as alterações antes de salvar." }, 409);
  return reply({ revision: { id, number, date, note: body.note.trim(), data: body.data } }, 201);
}

// src/sites/atlas-preservacao.mjs
var atlas_preservacao_default = criarWorker({
  site: "atlas-preservacao",
  rotas: { "/api/acervo": { metodos: route_exports, acesso: "original" } }
});
export {
  atlas_preservacao_default as default
};
