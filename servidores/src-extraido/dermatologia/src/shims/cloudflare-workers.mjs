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

