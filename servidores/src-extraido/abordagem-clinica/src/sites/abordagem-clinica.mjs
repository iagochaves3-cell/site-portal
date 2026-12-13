// src/sites/abordagem-clinica.mjs
var abordagem_clinica_default = criarWorker({
  site: "abordagem-clinica",
  rotas: {
    "/api/status": { metodos: route_exports, acesso: "publico" },
    "/api/chat": { metodos: route_exports2, acesso: "sessao" }
  }
});
export {
  abordagem_clinica_default as default
};
