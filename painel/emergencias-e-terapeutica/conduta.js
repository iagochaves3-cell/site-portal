/* Conduta e doses a partir do acervo compartilhado (shared/knowledge.json).
   Mostra conduta, doses e calculo por peso com ALERTAS (nunca bloqueia).
   Nao remove a montagem de consulta/prompt existente. */
(function () {
  'use strict';
  var KB = null, KBP = null;
  function load() {
    if (KBP) return KBP;
    KBP = fetch('shared/knowledge.json').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { KB = d; return d; }).catch(function (e) { KBP = null; throw e; });
    return KBP;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s == null ? '' : s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  var STOP = { de: 1, da: 1, do: 1, das: 1, dos: 1, e: 1, a: 1, o: 1, em: 1, com: 1, na: 1, no: 1, por: 1, para: 1 };
  function toks(q) { return norm(q).split(/[^a-z0-9]+/).filter(function (t) { return t.length > 1 && !STOP[t]; }); }
  function hit(text, ts) { var n = norm(text); return ts.every(function (t) { return n.indexOf(t) >= 0; }); }
  function num(s) { var t = String(s == null ? '' : s).trim().replace(',', '.'); return /^\d+(\.\d+)?$/.test(t) ? parseFloat(t) : null; }
  function dn(x) { return String(x).replace(/^(\d+)\.(\d+)$/, '$1,$2'); }
  function fmt(x) { if (x == null || !isFinite(x)) return '—'; var r = Math.round(x * 1000) / 1000; return String(r).replace('.', ','); }
  function ageMonths(s) {
    var t = norm(s); var m = t.match(/(\d+(?:[.,]\d+)?)\s*(d|dia|dias|s|sem|semana|semanas|m|mes|meses|a|ano|anos)\b/);
    if (!m) { var n = num(t); return n == null ? null : n * 12; }
    var v = parseFloat(m[1].replace(',', '.')), u = m[2];
    if (/^d/.test(u)) return v / 30.4; if (/^s/.test(u)) return v / 4.35; if (/^m/.test(u)) return v; return v * 12;
  }
  function ul(arr) { return '<ul>' + arr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function link(u, t) { return /^https?:\/\//.test(u) ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(t || u) + '</a>' : esc(t || u); }
  function row(k, v) { return v ? '<div class="cd-r"><span>' + esc(k) + '</span><div>' + v + '</div></div>' : ''; }
  function txt(v) { if (v == null || v === '') return ''; if (Array.isArray(v)) return v.length ? ul(v.map(function (x) { return typeof x === 'object' ? esc(x.label || x.title || JSON.stringify(x)) : esc(x); })) : ''; if (typeof v === 'object') { var KL = { responseType: 'Tipo', concentration: 'Concentração', formula: 'Fórmula', operationalPreparation: 'Preparo', output: 'Saída', source: 'Fonte', review: 'Revisão' }; return ul(Object.keys(v).filter(function (k) { return v[k] != null && v[k] !== ''; }).map(function (k) { var x = v[k]; return '<b>' + esc(KL[k] || k) + ':</b> ' + (typeof x === 'string' && /^https?:/.test(x) ? link(x) : esc(typeof x === 'object' ? JSON.stringify(x) : x)); })); } if (v === true) return 'sim'; if (v === false) return ''; return esc(v); }
  function alerta(t, nivel) { return '<div class="cd-al ' + (nivel || 'aviso') + '">' + t + '</div>'; }
  var UN = { mg: 'mg', mcg: 'mcg', U: 'U', g: 'g' };

  function calcPI(d, w, am) {
    var out = [], al = [];
    var dose = num(d.dose), un = UN[d.unit] || d.unit || '';
    if (d.basis === 'kg-dose' && dose != null) {
      out.push('<b>' + esc(dn(d.dose)) + ' ' + esc(un) + '/kg/dose</b>');
      if (w) { var tot = dose * w; out.push('Para ' + fmt(w) + ' kg: <b>' + fmt(tot) + ' ' + esc(un) + ' por dose</b>');
        var mx = num(d.maxDose); if (mx != null && tot > mx) al.push(alerta('Cálculo acima da dose máxima registrada (' + fmt(mx) + ' ' + esc(un) + '/dose). A fonte limita a ' + fmt(mx) + ' ' + esc(un) + '. Conferir antes de usar.')); }
    } else if (d.basis === 'kg-day' && dose != null) {
      out.push('<b>' + esc(dn(d.dose)) + ' ' + esc(un) + '/kg/dia</b>');
      if (w) { var td = dose * w; var ih = num(d.interval), nd = ih ? Math.round(24 / ih) : null; out.push('Para ' + fmt(w) + ' kg: <b>' + fmt(td) + ' ' + esc(un) + ' por dia</b>' + (nd && nd > 1 ? ' = <b>' + fmt(td / nd) + ' ' + esc(un) + ' a cada ' + fmt(ih) + ' h</b> (' + nd + ' doses)' : (nd === 1 ? ', dose única diária' : (d.interval ? ', intervalo: ' + esc(d.interval) : ''))));
        var md = num(d.maxDay); if (md != null && td > md) al.push(alerta('Total diário acima do máximo registrado (' + fmt(md) + ' ' + esc(un) + '/dia). Conferir antes de usar.')); }
    } else if (d.dose != null && d.dose !== '') {
      out.push('<b>' + esc(dn(d.dose)) + (un ? ' ' + esc(un) : '') + (d.basis === 'fixed' ? ' (dose fixa)' : '') + '</b>');
    }
    if (am != null) {
      var mn = num(d.minMonths), mxm = num(d.maxMonths);
      if ((mn != null && am < mn) || (mxm != null && am > mxm)) al.push(alerta('Idade fora da faixa registrada para este esquema (' + (mn != null ? fmt(mn) : '0') + ' a ' + (mxm != null ? fmt(mxm) : '—') + ' meses). Conferir indicação.'));
    }
    if (w && d.minWeight != null && num(d.minWeight) != null && w < num(d.minWeight)) al.push(alerta('Peso abaixo do mínimo registrado (' + esc(d.minWeight) + ' kg).'));
    return { out: out, al: al };
  }
  function calcED(d, w) {
    var out = [], al = [], c = d.calculation;
    if (d.dose) out.push('<b>' + esc(d.dose) + '</b>');
    if (w && c && c.mode === 'weighted' && c.doseMinKg != null) {
      var a = c.doseMinKg * w, b = (c.doseMaxKg != null ? c.doseMaxKg : c.doseMinKg) * w, u = c.auditUnit || '';
      out.push('Para ' + fmt(w) + ' kg: <b>' + fmt(a) + (b !== a ? ' a ' + fmt(b) : '') + ' ' + esc(u) + '</b>');
      if (c.factor1Min != null && c.label1) { var v1 = c.factor1Min * w, v2 = (c.factor1Max != null ? c.factor1Max : c.factor1Min) * w;
        out.push('Volume na apresentação ' + esc(d.presentation || '') + ': <b>' + fmt(v1) + (v2 !== v1 ? ' a ' + fmt(v2) : '') + ' ' + esc(c.label1) + '</b>');
        if (c.ceiling1 != null && v1 > c.ceiling1) al.push(alerta('Volume calculado acima do teto registrado (' + fmt(c.ceiling1) + ' ' + esc(c.label1) + '). Conferir limite: ' + esc(d.maxTitration || '') + '.')); }
    }
    return { out: out, al: al };
  }
  function calcPF(d, w) {
    var out = [], al = [];
    if (d.regimen) out.push('<b>' + esc(d.regimen) + '</b>');
    if (w && d.regimen) {
      var re = /(\d+(?:,\d+)?)(?:\s*(?:a|-|–)\s*(\d+(?:,\d+)?))?\s*(mg|mL|mcg|UI|U|g|mEq)\/kg(\/(?:dia|dose|h|hora|min))?/gi, m, seen = 0;
      while ((m = re.exec(d.regimen)) && seen < 3) { seen++;
        var a = parseFloat(m[1].replace(',', '.')) * w, b = m[2] ? parseFloat(m[2].replace(',', '.')) * w : null;
        out.push('Para ' + fmt(w) + ' kg (' + esc(m[0]) + '): <b>' + fmt(a) + (b != null ? ' a ' + fmt(b) : '') + ' ' + esc(m[3]) + (m[4] ? esc(m[4]) : '') + '</b>'); }
      if (seen) al.push(alerta('Cálculo automático feito a partir do texto do esquema. Conferir com o máximo: ' + esc(d.maximum || 'não registrado') + '.', 'info'));
    }
    return { out: out, al: al };
  }

  function therapyCard(t, w, am) {
    var h = '', vistos = {};
    t.sources.forEach(function (s) {
      var d = s.data || {}; var r; var chave = s.site + JSON.stringify(d); if (vistos[chave]) return; vistos[chave] = 1;
      if (s.site === 'PRESCRIÇÃO INTEGRAL') r = calcPI(d, w, am); else if (/Doses e C/.test(s.site)) r = calcED(d, w); else r = calcPF(d, w);
      var pres = Array.isArray(d.presentations) ? d.presentations.map(function (p) { return esc(p.label || ''); }).filter(Boolean) : [];
      var fontes = Array.isArray(d.sources) ? d.sources.map(function (u) { return typeof u === 'string' ? link(u) : link(u.url, u.title); }) : [];
      if (d.source) fontes.push(link(d.source));
      h += '<div class="cd-src"><div class="cd-site">' + esc(s.site) + (d.status ? ' · ' + esc(d.status === 'source-reviewed' ? 'revisado na fonte' : d.status) : '') + '</div>' +
        (r.out.length ? '<div class="cd-dose">' + r.out.join('<br>') + '</div>' : '') + r.al.join('') +
        row('Via', txt(d.route)) + row('Intervalo', num(d.interval) != null ? 'a cada ' + esc(dn(d.interval)) + ' h' : txt(d.interval || d.schedule)) + row('Duração', txt(d.duration)) +
        row('Dose máxima', txt(d.maxDose != null ? dn(d.maxDose) + (d.unit ? ' ' + d.unit : '') : (d.maximum || d.maxTitration))) +
        row('Máximo diário', txt(d.maxDay != null ? dn(d.maxDay) + (d.unit ? ' ' + d.unit : '') : '')) +
        row('Apresentação', pres.length ? ul(pres) : txt(d.presentation)) + row('Preparo', txt(d.preparation)) + row('Diluição', txt(d.dilution)) +
        row('Instruções', txt(d.instructions || d.directions)) + row('Condições', txt(d.conditions)) +
        row('Monitorização', txt(d.monitoring)) + row('Alertas', txt(d.alerts || d.cautions)) + row('Contraindicações', txt(d.contraindications)) +
        row('Off label / observação', txt(d.offLabel)) + row('Dose adulta', txt(d.adultDose)) + row('Fontes', fontes.length ? ul(fontes) : '') + '</div>';
    });
    return '<article class="cd-card"><h4>' + esc(t.name) + '</h4>' + (t.diagnoses && t.diagnoses.length ? '<div class="cd-dx">' + esc(t.diagnoses.slice(0, 4).join(' · ')) + '</div>' : '') + h + '</article>';
  }
  function dxCard(x) {
    var h = '';
    x.sources.forEach(function (s) {
      var d = s.data || {};
      var parts = row('Orientação geral', txt(d.general)) + row('Cuidados', txt(d.diagnosis)) + row('Evolução esperada', txt(d.expected)) +
        row('Sinais de alarme', txt(d.alarm)) + row('Procurar emergência', txt(d.immediate)) + row('Retorno', txt(d['return'])) +
        row('Mensagem principal', txt(d.takeaway)) + row('Descrição', txt(d.description));
      if (Array.isArray(d.sections)) parts += d.sections.map(function (sc) { return '<details class="cd-sec"><summary>' + esc((sc.number ? sc.number + '. ' : '') + sc.title) + '</summary>' + (sc.bullets ? ul(sc.bullets.map(esc)) : '') + '</details>'; }).join('');
      if (parts) h += '<div class="cd-src"><div class="cd-site">' + esc(s.site) + (d.setting === 'home' ? ' · orientação domiciliar' : '') + '</div>' + parts + '</div>';
    });
    return h ? '<article class="cd-card"><h4>' + esc(x.name) + '</h4>' + h + '</article>' : '';
  }
  var CSS = '#conduta{margin-top:18px;border:1px solid var(--line,#2a2e36);border-radius:16px;background:#0d0f12;padding:18px 20px}#conduta h3{margin:.2em 0 .4em}#conduta .cd-note{font-size:.8rem;color:var(--muted,#a2a7b0);margin:.2em 0 1em}#conduta h5{margin:18px 0 8px;color:var(--accent,#ffb454);font-size:.78rem;letter-spacing:.12em;text-transform:uppercase}.cd-card{border:1px solid var(--line,#2a2e36);border-radius:12px;padding:12px 14px;margin:10px 0;background:var(--panel,#111318)}.cd-card h4{margin:0 0 4px;font-size:1rem}.cd-dx{font-size:.75rem;color:var(--muted,#a2a7b0);margin-bottom:6px}.cd-src{border-top:1px dashed var(--line,#2a2e36);padding-top:8px;margin-top:8px}.cd-site{font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:#f0c38d;margin-bottom:6px}.cd-dose{font-size:.95rem;margin:4px 0 8px;line-height:1.5}.cd-r{display:grid;grid-template-columns:minmax(110px,170px) 1fr;gap:4px 12px;padding:5px 0;font-size:.86rem}.cd-r>span{color:var(--muted,#a2a7b0);font-size:.74rem;text-transform:uppercase;letter-spacing:.05em}.cd-r ul,.cd-sec ul{margin:.1em 0 .1em 1.1em;padding:0}.cd-al{margin:6px 0;padding:8px 10px;border-left:3px solid #ffb454;background:#2a1e10;color:#ffe2bb;font-size:.82rem}.cd-al.info{border-left-color:#6ed6b3;background:#10231d;color:#c8f3e4}.cd-sec{margin:4px 0;font-size:.86rem}.cd-sec summary{cursor:pointer}#conduta a{color:#ffcf92}@media(max-width:640px){.cd-r{grid-template-columns:1fr}}';

  /* A conta é de um paciente só: mudou qualquer campo, ou "Novo paciente", ela sai da tela, da seleção e do papel.
     O número do pedido evita que uma conta ainda carregando apareça depois da mudança. */
  var pedido = 0;
  function limpaConduta() { pedido++; var b = document.getElementById('conduta'); if (b) b.parentNode.removeChild(b); }
  function render(q, w, am) {
    var box = document.getElementById('conduta'), meu = ++pedido;
    if (!box) { box = document.createElement('section'); box.id = 'conduta';
      var res = document.getElementById('result'); res.parentNode.insertBefore(box, res); }
    box.innerHTML = '<h3>Conduta e doses do acervo</h3><p class="cd-note">Carregando o acervo (diagnósticos, terapêuticas e doses com fonte)…</p>';
    box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    load().then(function (d) {
      if (meu !== pedido) return;
      var ts = toks(q);
      if (!ts.length) { box.innerHTML = '<h3>Conduta e doses do acervo</h3><p class="cd-note">Digite um diagnóstico ou síndrome.</p>'; return; }
      var dx = d.diagnoses.filter(function (x) { return hit([x.name].concat(x.aliases || []).join(' '), ts); }).slice(0, 4);
      var tx = d.therapies.filter(function (t) { return hit(t.name + ' ' + (t.diagnoses || []).join(' '), ts); });
      var meds = d.medications.filter(function (m) { return hit(m.name + ' ' + (m.aliases || []).join(' '), ts); }).slice(0, 3);
      var h = '<h3>Conduta e doses do acervo: ' + esc(q) + '</h3><p class="cd-note">Conteúdo dos sites do painel, com a fonte de cada item. ' +
        (w ? 'Cálculos para ' + fmt(w) + ' kg. ' : 'Informe o peso para calcular por paciente. ') +
        'Nenhum cálculo é bloqueado: valores fora dos limites registrados aparecem com alerta. Confira indicação, apresentação e cálculo antes de prescrever.</p>';
      if (w == null && document.getElementById('weight').value.trim()) h += alerta('Peso não reconhecido. Use número decimal, por exemplo 12,5.');
      var dxh = dx.map(dxCard).join('');
      if (dxh) h += '<h5>Diagnóstico e orientações</h5>' + dxh;
      if (tx.length) h += '<h5>Terapêutica e doses (' + tx.length + ')</h5>' + tx.slice(0, 40).map(function (t) { return therapyCard(t, w, am); }).join('') + (tx.length > 40 ? '<p class="cd-note">Mostrando 40 de ' + tx.length + '. Refine o termo.</p>' : '');
      if (meds.length) h += '<h5>Monografias de medicamentos</h5>' + meds.map(function (m) {
        return '<article class="cd-card"><h4>' + esc(m.name) + '</h4>' + m.sources.map(function (s) { var dd = s.data || {}; var tt = dd.texto_integral_monografia || dd.texto || '';
          return '<div class="cd-src"><div class="cd-site">' + esc(s.site) + '</div>' + (tt ? '<details class="cd-sec"><summary>Ver monografia</summary><div style="white-space:pre-wrap;font-size:.84rem">' + esc(tt) + '</div></details>' : row('Dados', txt(dd.name || ''))) + '</div>'; }).join('') + '</article>';
      }).join('');
      if (!dxh && !tx.length && !meds.length) h += '<p class="cd-note">Nada encontrado no acervo para este termo. Tente outro nome (por exemplo, sem abreviação) ou use a consulta montada abaixo.</p>';
      box.innerHTML = h;
    }).catch(function () { if (meu !== pedido) return; box.innerHTML = '<h3>Conduta e doses do acervo</h3><p class="cd-note">Não foi possível carregar o acervo agora. A consulta montada abaixo continua disponível.</p>'; });
  }
  function go() {
    if (!document.getElementById('cd-css')) { var st = document.createElement('style'); st.id = 'cd-css'; st.textContent = CSS; document.head.appendChild(st); }
    var f = document.getElementById('consultForm'); if (!f) return;
    var di = document.getElementById('diagnosis'); if (di) di.addEventListener('focus', function () { load().catch(function () {}); }, { once: true });
    ['input', 'change', 'reset'].forEach(function (e) { f.addEventListener(e, limpaConduta); });
    f.addEventListener('submit', function () {
      var q = (document.getElementById('diagnosis').value || '').trim();
      var w = num(document.getElementById('weight').value);
      var am = ageMonths(document.getElementById('age').value || '');
      render(q, w, am);
    });
    var btn = f.querySelector('button[type=submit]'); if (btn) btn.textContent = 'Ver conduta e doses';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
