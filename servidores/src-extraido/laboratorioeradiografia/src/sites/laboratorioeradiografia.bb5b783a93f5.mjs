// src/sites/laboratorioeradiografia.mjs
var laboratorioeradiografia_default = criarWorker({
  site: "laboratorioeradiografia",
  preparar: (env3) => ({ BUCKET: baldeKV(env3.ENVIOS) }),
  rotas: {
    "/api/upload": { metodos: route_exports, acesso: "sessao" },
    "/api/report": { metodos: route_exports2, acesso: "sessao" },
    "/api/file": { metodos: route_exports3, acesso: "publico" }
  }
});
export {
  laboratorioeradiografia_default as default
};
