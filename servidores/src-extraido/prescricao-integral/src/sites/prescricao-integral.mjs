// src/sites/prescricao-integral.mjs
var prescricao_integral_default = criarWorker({
  site: "prescricao-integral",
  rotas: {
    "/api/clinical": { metodos: route_exports, acesso: "original" },
    "/api/protocols": { metodos: route_exports2, acesso: "original" },
    "/api/whatsapp/status": { metodos: route_exports3, acesso: "original" },
    "/api/whatsapp/profile": { metodos: route_exports4, acesso: "original" },
    "/api/whatsapp/webhook": { metodos: route_exports5, acesso: "publico" }
  }
});
export {
  prescricao_integral_default as default
};
