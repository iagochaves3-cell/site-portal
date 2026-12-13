// src/sites/guideliness.mjs
var semArquivos = (env) => ({ ...env, ASSETS: void 0 });
var guideliness_default = criarWorker({
  site: "guideliness",
  rotas: {
    "/api/research": { fetch: (request, env) => server_default.fetch(request, semArquivos(env)), acesso: "original" },
    "/mcp": { fetch: (request, env) => server_default.fetch(request, semArquivos(env)), acesso: "publico" }
  }
});
export {
  guideliness_default as default
};
