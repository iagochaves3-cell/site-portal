// src/shims/cloudflare-workers.mjs
var cloudflare_workers_exports = {};
__export(cloudflare_workers_exports, {
  DurableObject: () => DurableObject2,
  RpcTarget: () => RpcTarget2,
  WorkerEntrypoint: () => WorkerEntrypoint2,
  env: () => env2,
  waitUntil: () => waitUntil
});
import * as real from "cloudflare:workers";
function base() {
  const atual = requisicao.getStore();
  return atual && atual.env || real.env || {};
}
function waitUntil(promessa) {
  const atual = requisicao.getStore();
  if (atual && atual.ctx) atual.ctx.waitUntil(promessa);
}
var proprio, env2, WorkerEntrypoint2, DurableObject2, RpcTarget2;
var init_cloudflare_workers = __esm({
  "src/shims/cloudflare-workers.mjs"() {
    init_adaptador();
    proprio = (objeto, nome) => !!objeto && Object.prototype.hasOwnProperty.call(objeto, nome);
    env2 = new Proxy({}, {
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
    WorkerEntrypoint2 = real.WorkerEntrypoint;
    DurableObject2 = real.DurableObject;
    RpcTarget2 = real.RpcTarget;
  }
});

