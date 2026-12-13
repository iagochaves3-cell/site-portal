// src/sites/revisao-pediatrica-continua.mjs
var revisao_pediatrica_continua_default = criarWorker({
  site: "revisao-pediatrica-continua",
  rotas: { "/api/workspace": { metodos: route_exports, acesso: "original" } }
});
export {
  revisao_pediatrica_continua_default as default
};
