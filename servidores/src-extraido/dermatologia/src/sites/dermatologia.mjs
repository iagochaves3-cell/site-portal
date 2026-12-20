// src/sites/dermatologia.mjs
var dermatologia_default = criarWorker({
  site: "dermatologia",
  rotas: { "/api/analyze": { metodos: route_exports, acesso: "original" } }
});
export {
  dermatologia_default as default
};
