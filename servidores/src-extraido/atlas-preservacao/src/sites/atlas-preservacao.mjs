// src/sites/atlas-preservacao.mjs
var atlas_preservacao_default = criarWorker({
  site: "atlas-preservacao",
  rotas: { "/api/acervo": { metodos: route_exports, acesso: "original" } }
});
export {
  atlas_preservacao_default as default
};
