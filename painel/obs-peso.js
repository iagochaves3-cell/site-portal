/* Observação ao lado do campo de peso (pedido do Iago, 26/12/2026).
   Só acrescenta um aviso na tela: não lê nem altera valor, cálculo, dose, trava ou desenho do site.
   O texto é CSS (::before) num elemento vazio: não entra em cópia, e fica fora da impressão. */
(function () {
  if (window.__obsPeso) return; window.__obsPeso = 1;
  var TXT = 'Use ponto, não vírgula (ex.: 3.5). Confira o peso lido.';
  var CSS = '[data-obs-peso]{display:block!important;position:static!important;float:none!important;width:auto!important;max-width:100%!important;min-width:0!important;height:auto!important;margin:4px 0 0!important;padding:0!important;border:0!important;background:none!important;grid-column:1/-1!important;flex:0 0 auto!important;text-align:left!important;user-select:none!important;-webkit-user-select:none!important;pointer-events:none!important}' +
    '[data-obs-peso]::before{content:"' + TXT + '";display:block;font:600 12px/1.35 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:normal;text-transform:none;color:inherit;opacity:.9;white-space:normal}' +
    '[data-obs-peso=estreito]{width:0!important;min-width:100%!important}' +
    '[data-obs-peso][data-antes]{margin:0 0 6px!important}' +
    '[data-obs-peso=linha]::before{content:"Peso: ' + TXT.charAt(0).toLowerCase() + TXT.slice(1) + '"}' +
    '@media print{[data-obs-peso]{display:none!important}}';
  var FORA = /^\S*(o )?peso\s+(molecular|espec[ií]fico|predito|relativo)/i, feitos = new WeakMap(), t = 0;
  function limpo(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function campos(e) { return e.querySelectorAll('input:not([type=hidden]),select,textarea').length; }
  function rotulo(e) {
    var r = [e.getAttribute('aria-label')], i, a = (e.getAttribute('aria-labelledby') || '').split(/\s+/);
    for (i = 0; i < a.length; i++) if (a[i]) { var x = document.getElementById(a[i]); if (x) r.push(x.textContent); }
    for (i = 0; e.labels && i < e.labels.length; i++) r.push(e.labels[i].textContent);
    r = r.map(limpo).filter(Boolean);
    if (!r.length) { var p = e.parentElement, n = 0; while (p && n++ < 3 && campos(p) === 1) { if (limpo(p.textContent)) { r.push(limpo(p.textContent)); break; } p = p.parentElement; } if (!r.length) r.push(limpo(e.placeholder)); }
    return r;
  }
  function ehPeso(e) {
    if (e.tagName !== 'INPUT' || !/^(text|number|tel|)$/.test(e.type) || e.readOnly) return false;
    return rotulo(e).some(function (s) { s = s.slice(0, 48); return /^(informe |digite )?(o )?peso(?![a-zà-ú]*s\b)/i.test(s) && !FORA.test(s); });
  }
  function linha(e) { var c = getComputedStyle(e); return /flex/.test(c.display) && !/column/.test(c.flexDirection); }
  function lugar(e) {
    var p = e.parentElement, melhor = null, n = 0;
    while (p && n++ < 5 && campos(p) === 1 && !p.querySelector('button') && limpo(p.textContent).length <= 220 && !/^(FORM|SECTION|ARTICLE|MAIN|BODY|DIALOG|TD|TR|LI)$/.test(p.tagName)) {
      if (!linha(p)) melhor = p;
      if (p.tagName === 'LABEL' && melhor) break;
      p = p.parentElement;
    }
    return melhor;
  }
  /* Campos vizinhos da mesma linha e a unidade "kg" flutuante: o aviso não pode tirá-los do lugar. */
  function vizinhos(e) {
    var r = e.getBoundingClientRect(), p = e, n = 0, v = [];
    while (p.parentElement && n++ < 6 && p.parentElement !== document.body) p = p.parentElement;
    [].forEach.call(p.querySelectorAll('input:not([type=hidden]),select,button,textarea,span,small,b,i'), function (x) {
      var q = x.getBoundingClientRect(); if (x === e || !q.height || q.top >= r.bottom || q.bottom <= r.top) return;
      if (/^(SPAN|SMALL|B|I)$/.test(x.tagName) && getComputedStyle(x).position !== 'absolute') return;
      v.push(x);
    });
    return v;
  }
  function medida(e, v) { var r = e.getBoundingClientRect(); return [r.width, linha(e.parentElement) ? e.parentElement.getBoundingClientRect().height : r.height].concat(v.map(function (x) { return x.getBoundingClientRect().top - r.top; })); }
  function custo(e, o, v, m) {
    var d = medida(e, v), r = e.getBoundingClientRect(), q = o.getBoundingClientRect(), c = 0;
    d.forEach(function (x, i) { var k = Math.abs(x - m[i]); c += k < 1.5 ? 0 : i < 2 ? (k < 8 ? k : 1000) : Math.min(k, 60) + 4; });
    if (q.width < 90 || !q.height) c += 3000;
    if (q.left > r.right || q.right < r.left) c += 200;
    return c + Math.max(0, q.top - r.bottom, r.top - q.bottom);
  }
  function poe(e, o) {
    o.remove();
    var v = vizinhos(e), m = medida(e, v), b = lugar(e), op = [], k = e, l, u;
    if (b) {
      while (k.parentElement !== b) k = k.parentElement;
      op.push(['', 0, function () { k.insertAdjacentElement('afterend', o); }], ['', 6, function () { k.insertAdjacentElement('beforebegin', o); }, 1], ['', 3, function () { b.appendChild(o); }]);
      u = b.lastElementChild;
      if (u && u !== k && !u.contains(e) && /^(SMALL|SPAN|P|EM)$/.test(u.tagName) && getComputedStyle(u).position !== 'absolute') op.push(['', 4, function () { u.insertAdjacentElement('afterbegin', o); }]);
    }
    op.slice().forEach(function (x) { op.push(['estreito', x[1] + 8, x[2], x[3]]); });
    /* Reserva: logo abaixo da linha inteira de campos. */
    l = b || e; while (l.parentElement && l.parentElement !== document.body && linha(l.parentElement)) l = l.parentElement;
    if (v.length) while (l.parentElement && l.parentElement !== document.body && !v.every(function (x) { return l.contains(x); })) l = l.parentElement;
    op.push(['linha', 20, function () { l.insertAdjacentElement('afterend', o); }]);
    var melhor = null, menor = 1e9;
    function aplica(x) { o.setAttribute('data-obs-peso', x[0]); if (x[3]) o.setAttribute('data-antes', ''); else o.removeAttribute('data-antes'); x[2](); }
    op.forEach(function (x) { aplica(x); var c = custo(e, o, v, m) + x[1]; if (c < menor) { menor = c; melhor = x; } o.remove(); });
    aplica(melhor);
    /* Mesma cor do rótulo do campo, para ler bem em qualquer tema. */
    var rt = e.labels && e.labels[0]; if (rt) { rt = [].find.call(rt.querySelectorAll('span,strong,b'), function (x) { return x !== o && !x.contains(e) && /^\s*peso/i.test(x.textContent); }) || rt; o.style.color = ''; if (melhor[0] !== 'linha') o.style.color = getComputedStyle(rt).color; }
  }
  function estilo() {
    if (window.__obsPesoCss) return; window.__obsPesoCss = 1;
    try { var f = new CSSStyleSheet(); f.replaceSync(CSS); document.adoptedStyleSheets = [].concat([].slice.call(document.adoptedStyleSheets), [f]); }
    catch (x) { var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); }
  }
  function roda() {
    t = 0; if (!document.body) return; estilo();
    [].forEach.call(document.querySelectorAll('input'), function (e) {
      var o = feitos.get(e); if (o && o.isConnected) return;
      if (!e.getClientRects().length || !ehPeso(e)) return;
      if (!o) { o = document.createElement('small'); o.setAttribute('role', 'note'); feitos.set(e, o); }
      poe(e, o);
    });
  }
  function revisa() { [].forEach.call(document.querySelectorAll('input'), function (e) { var o = feitos.get(e); if (o && o.isConnected && e.getClientRects().length) poe(e, o); }); }
  var larg = innerWidth;
  addEventListener('resize', function () { if (innerWidth === larg) return; larg = innerWidth; [].forEach.call(document.querySelectorAll('[data-obs-peso]'), function (o) { o.remove(); }); pede(); });
  function pede() { if (!t) t = setTimeout(roda, 250); }
  function ini() { setTimeout(function () { roda(); setTimeout(revisa, 1500); setTimeout(revisa, 5000); new MutationObserver(pede).observe(document.documentElement, { childList: true, subtree: true }); ['click', 'toggle', 'keyup'].forEach(function (n) { addEventListener(n, pede, { capture: true, passive: true }); }); }, 1300); }
  if (document.readyState === 'complete') ini(); else addEventListener('load', ini);
})();
