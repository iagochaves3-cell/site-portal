/* Volume por apresentação (24/12/2026).
 * A dose é a massa escrita na fonte; o mL é só a conta dose ÷ concentração.
 * Não cria dose, teto, intervalo ou diluição: tudo vem de volume-dados-20261226g.js.
 * Alertas avisam e nunca travam; ficam só na tela (data-alerta sai da impressão e da cópia). */
(function (raiz) {
  'use strict';
  var DADOS = raiz.BIBLIOTECA_VOLUME_DADOS_20261224;
  if (!DADOS) return;

  /* ── unidades ── */
  var MASSA = {g:1e6, mg:1e3, mcg:1, ng:1e-3};
  var INTER = {MUI:1e6, kUI:1e3, UI:1, U:1, mUI:1e-3};
  function conv(v, de, para) {
    if (de === para) return v;
    if (MASSA[de] && MASSA[para]) return v * MASSA[de] / MASSA[para];
    if (INTER[de] && INTER[para]) return v * INTER[de] / INTER[para];
    return NaN;
  }
  function porRazao(u) { return /^mg por /.test(u); }
  function base(u) { return porRazao(u) ? 'mg' : u; }
  function dosavel(u) { u = base(u); return !!(MASSA[u] || INTER[u] || u === 'mEq' || u === 'mmol' || u === 'mg PE'); }
  function pos(v) { return typeof v === 'number' && isFinite(v) && v > 0; }

  /* ── números e textos ── */
  function casas(v) { return v >= 100 ? 1 : v >= 1 ? 2 : v >= 0.01 ? 3 : 5; }
  function n(v) {
    if (typeof v !== 'number' || !isFinite(v)) return '—';
    return new Intl.NumberFormat('pt-BR', {maximumFractionDigits:casas(Math.abs(v))}).format(v);
  }
  function faixa(a, b) { var x = n(a), y = n(b); return x === y ? x : x + ' a ' + y; }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  var PLURAL = {'inalação':'inalações','aplicação':'aplicações','mL':'mL','sachê':'sachês','%':'%'};
  function un(b, nome) { return b <= 1.0000001 || PLURAL[nome] === nome || dosavel(nome) ? nome : (PLURAL[nome] || nome + 's'); }
  function qtd(a, b, nome) { return faixa(a, b) + (nome === '%' ? '%' : ' ' + un(b, nome)); }
  var VIA = {VO:'Oral (VO)',IV:'Intravenosa (IV)',IO:'Intraóssea (IO)',IM:'Intramuscular (IM)',SC:'Subcutânea (SC)',INAL:'Inalatória',NASAL:'Nasal',RETAL:'Retal',TOP:'Tópica',OFT:'Oftálmica',OTO:'Otológica',SL:'Sublingual (SL)',ET:'Endotraqueal',VAG:'Vaginal',IT:'Intratecal',ID:'Intradérmica',BUCAL:'Bucal',OUTRA:'Via descrita na indicação'};
  function vias(L) { return L.map(function (v) { return VIA[v] || v; }).join(', '); }
  var GRUPO = {solido:'Comprimidos e cápsulas',oral_liq:'Líquidos orais',oral_env:'Pós e granulados orais',inj:'Injetáveis',inj_po:'Injetáveis em pó',inal_liq:'Para nebulização',inal_jato:'Sprays inalatórios',inal_capsula:'Pós para inalação',nasal:'Nasais',topica:'Uso tópico',oftalmica:'Colírios e pomadas oftálmicas',otica:'Uso otológico',retal:'Uso retal',vaginal:'Uso vaginal'};
  var ORDEM = ['oral_liq','oral_env','solido','inj','inj_po','inal_liq','inal_jato','inal_capsula','nasal','retal','topica','oftalmica','otica','vaginal'];

  /* ── superfície corporal: fórmula da Planilha Anvisa oficial (célula B4) ── */
  function superficie(peso) { return pos(peso) ? (4 * peso + 7) / (peso + 90) : NaN; }

  /* ── faixas de idade e peso ── */
  function cabe(lim, v, ate) {            // 1 sim, 0 não, null não informado
    if (!lim) return 1;
    if (v == null || !isFinite(v)) return null;
    var fim = ate == null ? v : ate;
    return (lim[0] == null || fim >= lim[0]) && (lim[1] == null || v < lim[1]) ? 1 : 0;
  }
  /* ── idade ou peso no limite entre duas faixas ──
   * e.amb = [{id:[de, até]} ou {ps:[de, até]}, t: aviso]. É o trecho em que a fonte não deixa claro qual faixa vale
   * (diz “< 5 anos” e “> 5 anos”, por exemplo). Ali o esquema aparece junto do vizinho, com o aviso só na tela: o site não escolhe.
   * e.soRN = esquema da sala de parto ou do recém-nascido que não aparece enquanto a idade não for informada. */
  function meses(idade) { return idade === '' || idade == null ? null : Number(idade); }
  /* Recém-nascido: cada opção do campo Idade cobre um trecho de dias, em meses (dia × 12 ÷ 365):
   * 0 = 0 a 28 dias; 0.1 = até 7 dias; 0.5 = 8 a 28 dias. Quando o trecho só cabe em parte na faixa da fonte, a ficha pede os dias de vida. */
  var RN = {'0':[0, 0.92], '0.1':[0, 0.2295], '0.5':[0.263, 0.92]};
  function recem(idade) { var i = meses(idade); return i !== null && i < 1 ? RN[String(i)] || [i, i] : null; }
  function cabeRN(lim, j) {               // 1 o trecho todo cabe, 0 nada cabe, null só uma parte
    if (!lim) return 1;
    var a = lim[0] == null ? 0 : lim[0], b = lim[1] == null ? Infinity : lim[1];
    return j[1] < a || j[0] >= b ? 0 : j[0] >= a && j[1] < b ? 1 : null;
  }
  function duvida(e, peso, idade, campo) {
    var i = meses(idade);
    return (e.amb || []).filter(function (q) {
      var v = q.id ? i : pos(peso) ? peso : null, L = q.id || q.ps;
      return (!campo || q[campo]) && v !== null && v >= L[0] && v < L[1];
    });
  }
  /* Revisão 17: dose de criança não vira conta no recém-nascido.
   * Fica só como texto da fonte quando a planilha-base começa em 1 mês ou mais (e.im) ou quando a dose é fixa e a fonte não escreve a idade (e.sr).
   * Sem a idade e com menos de 5 kg (peso que uma criança de 1 ano não tem), vale o mesmo para e.sr e para dose fixa de 1 ano ou mais.
   * De 1 mês em diante nada muda: a conta segue, com o aviso da idade mínima da planilha-base. */
  function fixa(e) { return !!e.via && !e.kg && !e.m2 && dosavel(e.u) && e.via.some(function (v) { return /^(VO|IV|IM|IO|SC|SL|RETAL|NASAL)$/.test(v); }); }
  function bebeFora(e, peso, idade) {
    if (!e.via) return false;
    var i = meses(idade);
    if (recem(idade)) return !!(e.im && e.im[0] >= 1 && !e.rnFonte || e.sr);
    if (e.id && e.id[0] !== null) return false;                // a fonte da linha escreve a idade: vale a dela
    return i === null && !!(pos(peso) && peso < 5 && (e.sr || fixa(e) && e.im && e.im[0] >= 12));   // de 1 mês em diante, segue a conta com o aviso da idade
  }
  function serve(e, peso, idade) {
    var i = meses(idade);
    if (bebeFora(e, peso, idade)) return 0;
    if (e.soRN && i === null) return 0;
    if (e.rn && pos(peso) && peso >= 10) return 0;   // revisão 14: esquema só do recém-nascido, com 10 kg ou mais: fica como texto da fonte, sem conta
    var j = recem(idade), a = j ? cabeRN(e.id, j) : cabe(e.id, i), p = cabe(e.ps, pos(peso) ? peso : null);
    if (a === 0 && duvida(e, peso, idade, 'id').length) a = 1;
    if (p === 0 && duvida(e, peso, idade, 'ps').length) p = 1;
    return a === 0 || p === 0 ? 0 : a === null || p === null ? null : 1;
  }

  /* ── critério que a idade em meses não dá (revisão 11) ──
   * e.cr = {k:'igc' | 'ign' | 'ig', de:[[de, até], …] em semanas} ou {k:'pub', v:'pre' | 'pub'}. O médico escolhe na ficha; nada vem marcado.
   * Sem a escolha, o esquema aparece só como texto da fonte, sem conta. A escolha sai também na impressão e na cópia. */
  var CRIT = {
    igc:{t:'Idade gestacional corrigida', a:'soma da idade ao nascer com os dias de vida', p:'a idade gestacional corrigida'},
    ign:{t:'Idade gestacional ao nascer', a:'semanas completas no parto', p:'a idade gestacional ao nascer'},
    ig:{t:'Idade gestacional', a:'a fonte não especifica se é ao nascer ou corrigida', p:'a idade gestacional da fonte que não especifica'},
    pub:{t:'Puberdade', a:'avaliação do médico', p:'se já entrou na puberdade'}
  };
  function opcoesCrit(k, E) {              // faixas que as fontes desta ficha usam: de um corte ao outro
    if (k === 'pub') return [{v:'pre', n:'Antes da puberdade'}, {v:'pub', n:'Na puberdade'}];
    var c = {}; E.forEach(function (e) { if (e.cr && e.cr.k === k) e.cr.de.forEach(function (x) { if (x[0] != null) c[x[0]] = 1; if (x[1] != null) c[x[1]] = 1; }); });
    c = Object.keys(c).map(Number).sort(function (a, b) { return a - b; });
    var L = [{v:'0', n:'Menos de ' + c[0] + ' semanas'}];
    c.forEach(function (x, i) { L.push({v:String(x), n:i === c.length - 1 ? x + ' semanas ou mais' : c[i + 1] - 1 === x ? x + ' semanas' : x + ' a ' + (c[i + 1] - 1) + ' semanas'}); });
    return L;
  }
  function serveCrit(e, crit) {            // 1 vale, 0 não vale, null ainda não escolhido
    if (!e.cr) return 1;
    var v = crit && crit[e.cr.k]; if (v == null || v === '') return null;
    if (e.cr.k === 'pub') return e.cr.v === v ? 1 : 0;
    return e.cr.de.some(function (x) { return (x[0] == null || Number(v) >= x[0]) && (x[1] == null || Number(v) < x[1]); }) ? 1 : 0;
  }
  function nomeCrit(k, E, v) { return (opcoesCrit(k, E).filter(function (o) { return o.v === String(v); })[0] || {n:''}).n; }

  /* ── dose por tomada ── */
  function teto(par, u, mult) {           // [A,B,unidade] → limites das duas pontas
    if (!par) return null;
    var a = conv(par[0], par[2], u) * mult, b = conv(par[1], par[2], u) * mult;
    return pos(a) && pos(b) ? [a, b] : null;
  }
  function dose(e, peso) {
    var u = base(e.u), f = 1, sc = null;
    if (e.kg) { if (!pos(peso)) return {ok:false, falta:'peso'}; f = peso; }
    if (e.m2) { if (!pos(peso)) return {ok:false, falta:'peso'}; sc = superficie(peso); f = sc; }
    if ((e.tdkg || e.tDkg) && !pos(peso)) return {ok:false, falta:'peso'};
    var bruto = [e.d[0] * f, e.d[1] * f], out = {ok:true, u:u, sc:sc, bruto:bruto, avisos:[]};
    if (e.t === 'min' || e.t === 'h') {
      var k = e.t === 'min' ? 60 : 1;
      out.hora = [bruto[0] * k, bruto[1] * k];
      var tH = teto(e.tH, u, 1);
      if (tH) {
        var hb = out.hora[1];
        out.hora = [Math.min(out.hora[0], tH[0]), Math.min(hb, tH[1])];
        if (out.hora[1] < hb * (1 - 1e-9)) out.avisos.push({rot:'por hora', txt:e.tH, antes:hb, depois:out.hora[1]});
        out.bruto = [out.hora[0] / k, out.hora[1] / k];
      }
      return out;
    }
    var td = teto(e.td, u, 1), tdk = teto(e.tdkg, u, peso), tD = teto(e.tD, u, 1), tDk = teto(e.tDkg, u, peso);
    var min = e.dmin && conv(e.dmin[0], e.dmin[1], u);
    var vezes = [];
    /* e.sd = a fonte dá a dose da tomada e um máximo do dia, sem dizer quantas tomadas cabem. A ficha mostra a dose da tomada
     * e, em linha própria (tela, impressão e cópia), o máximo do dia somando todas. Não divide o máximo pelas tomadas. */
    if (e.sd) {
      var um = porTomada(corta(bruto, tD, 1, 'por dia', e.tD), null);
      out.tomadas = [um]; if (tD) out.soma = {max:tD[1], vezes:[Math.floor(tD[1] / um.d[1] + 1e-9), Math.floor(tD[1] / um.d[0] + 1e-9)]};
      return out;
    }
    if (e.n) for (var x = Math.max(1, Math.round(e.n[0])); x <= Math.round(e.n[1]); x++) vezes.push(x);
    if (vezes.length > 4) vezes = [vezes[0], vezes[vezes.length - 1]];
    function corta(par, lim, div, rot, txt) {
      if (!lim) return par;
      var r = [Math.min(par[0], lim[0] / div), Math.min(par[1], lim[1] / div)];
      if (r[1] < par[1] * (1 - 1e-9)) out.avisos.push({rot:rot, txt:txt, antes:par[1], depois:r[1], tomada:rot === 'por dia' && e.t !== 'dia' && div > 1});
      return r;
    }
    function porTomada(par, v) {
      par = corta(par, td, 1, 'por tomada', e.td); par = corta(par, tdk, 1, 'por kg', e.tdkg);
      if (pos(min) && min) par = [Math.max(par[0], min), Math.max(par[1], min)];
      return {v:v, d:par};
    }
    if (e.t === 'dia') {
      var dia = corta(corta(bruto, tD, 1, 'por dia', e.tD), tDk, 1, 'por dia', e.tDkg);
      out.dia = dia;
      out.tomadas = vezes.length ? vezes.map(function (v) { return porTomada([dia[0] / v, dia[1] / v], v); }) : [];
      if (!vezes.length && td) out.semDivisao = true;
      return out;
    }
    var lim = tD || tDk;
    if (lim && vezes.length > 1 && bruto[1] * vezes[vezes.length - 1] > Math.min(tD ? tD[1] : Infinity, tDk ? tDk[1] : Infinity) * (1 + 1e-9)) {
      out.tomadas = vezes.map(function (v) { return porTomada(corta(corta(bruto, tD, v, 'por dia', e.tD), tDk, v, 'por dia', e.tDkg), v); });
    } else {
      var v1 = vezes[0] || 1;
      out.tomadas = [porTomada(vezes.length ? corta(corta(bruto, tD, v1, 'por dia', e.tD), tDk, v1, 'por dia', e.tDkg) : corta(corta(bruto, tD, 1, 'por dia', e.tD), tDk, 1, 'por dia', e.tDkg), null)];
    }
    return out;
  }

  /* ── tempo mínimo de infusão ──
   * e.vel = {kg:por kg, abs:absoluta, u:unidade, per:'min'|'h', min:minutos mínimos da fonte}. Vale a mais lenta. */
  function tempoMinimo(e, peso, d) {
    var v = e.vel; if (!v) return null;
    var r = Math.min(v.kg ? conv(v.kg, v.u, base(e.u)) * peso : Infinity, v.abs ? conv(v.abs, v.u, base(e.u)) : Infinity);
    if (!pos(r)) return null;
    return Math.max(Math.ceil(d / r * (v.per === 'h' ? 60 : 1) - 1e-6), v.min || 1);
  }
  function minutos(m) { if (m < 60) return m + ' min'; var h = Math.floor(m / 60), r = m % 60; return h + ' h' + (r ? ' ' + r + ' min' : ''); }
  function tempoTexto(L) { return L[0] === L[1] ? minutos(L[0]) : L[1] < 60 ? L[0] + ' a ' + L[1] + ' min' : minutos(L[0]) + ' a ' + minutos(L[1]); }
  function administracao(R) { return (R.tmin ? 'infundir em no mínimo ' + tempoTexto(R.tmin) + (R.e.tempo ? '; ' : '') : '') + (R.e.tempo || ''); }

  /* ── concentração da apresentação na unidade da dose ── */
  function concentracao(p, e) {
    var u = base(e.u), s = 0, i;
    if (!p.c || !p.c.length) return NaN;
    if (e.ci === 'soma') { for (i = 0; i < p.c.length; i++) s += conv(p.c[i][0], p.c[i][1], u); return s; }
    var k = e.ci || 0;
    if (p.c[k] && pos(conv(p.c[k][0], p.c[k][1], u))) return conv(p.c[k][0], p.c[k][1], u);
    for (i = 0; i < p.c.length; i++) if (pos(conv(p.c[i][0], p.c[i][1], u))) return conv(p.c[i][0], p.c[i][1], u);
    return NaN;
  }
  function nomeUnidade(p) {
    var s = (p.n || '').toLowerCase();
    if (p.k === 'inal_capsula' || p.k === 'inal_jato' && p.por !== 'jato') return 'inalação';
    if (/envelope|sach/.test(s)) return 'envelope';
    if (/^frasco|frasco de|pó para injet/.test(s) || p.k === 'inj_po') return 'frasco';
    if (/^cápsula/.test(s)) return 'cápsula'; if (/^drágea/.test(s)) return 'drágea';
    if (/^pastilha/.test(s)) return 'pastilha'; if (/uposit/.test(s)) return 'supositório';
    if (p.k === 'oral_env') return 'envelope'; if (p.k === 'retal') return 'unidade';
    return 'comprimido';
  }
  function volumeRotulado(p) { var m = /(?:\(|de )(\d+(?:,\d+)?) mL\)?$/.exec(p.n || ''); return m ? Number(m[1].replace(',', '.')) : NaN; }

  /* Converte uma dose (duas pontas, unidade da dose) para a medida da apresentação. */
  function medir(p, e, d) {
    var r = medirBase(p, e, d);
    // Jato e cápsula de inalação não se dividem: a linha diz isso quando a conta não fecha em número inteiro.
    if (r && /^(jato|inalação)$/.test(r.nome) && !r.obs && [r.a, r.b].some(function (x) { return Math.abs(x - Math.round(x)) > 1e-6; }))
      r.obs = Math.floor(r.b + 1e-6) < Math.max(1, Math.ceil(r.a - 1e-6)) ? 'não dá ' + r.nome + ' inteir' + (r.nome === 'jato' ? 'o' : 'a') + ' nesta apresentação; ver outra' : r.nome === 'jato' ? 'usar só jatos inteiros' : 'usar só inalações inteiras';
    return r;
  }
  function medirBase(p, e, d) {
    var u = e.u, r;
    if (!dosavel(u)) {                                   // a fonte já dá mL, gotas, jatos…
      r = {a:d[0], b:d[1], nome:u, direto:true};
      if (u === 'frasco' && pos(volumeRotulado(p))) r.extra = qtd(d[0] * volumeRotulado(p), d[1] * volumeRotulado(p), 'mL') + (p.soro ? ' do soro, antes de diluir' : ' no total');
      return r;
    }
    var soIM = e.via.length === 1 && e.via[0] === 'IM', temIM = e.via.indexOf('IM') >= 0;
    var rec = p.k === 'inj_po' ? e.rc || (soIM ? p.recIM || (p.soIV ? null : p.rec) : p.rec) : null;
    if (rec) {
      var cr = conv(rec[0], rec[1], base(u));
      if (pos(cr)) {
        r = {a:d[0] / cr, b:d[1] / cr, nome:'mL', conc:cr, obs:(temIM && !soIM && (p.recIM || p.soIV) ? 'IV: ' : '') + 'reconstituído a ' + n(rec[0]) + ' ' + rec[1] + '/mL. ' + rec[2].charAt(0).toUpperCase() + rec[2].slice(1)};
        if (temIM && !soIM && !e.rc && p.recIM) { var ci = conv(p.recIM[0], p.recIM[1], base(u)); r.extra = 'IM: ' + qtd(d[0] / ci, d[1] / ci, 'mL'); r.obs += '. IM: reconstituído a ' + n(p.recIM[0]) + ' ' + p.recIM[1] + '/mL, ' + p.recIM[2]; }
        else if (temIM && !soIM && p.soIV) r.obs += '. IM: a bula não traz a concentração';
        return r;
      }
    }
    var c = concentracao(p, e);
    if (!pos(c)) return null;
    var a = d[0] / c, b = d[1] / c;
    if (p.por === 'mL') {
      r = {a:a, b:b, nome:'mL', conc:c};
      if (p.got) { r.gotas = [a * p.got[0], b * p.got[1]]; }
      else if (/^Gotas/.test(p.n || '')) r.obs = 'gotas por mL não confirmadas na fonte; medir em mL';
      return r;
    }
    if (p.por === 'gota') return {a:a, b:b, nome:'gota', conc:c};
    if (p.por === 'jato') return {a:a, b:b, nome:'jato', conc:c};
    if (p.por === 'g') {
      var env = /envelope de (\d+(?:,\d+)?) g/.exec(p.n || '');
      if (env) { var g = Number(env[1].replace(',', '.')); return {a:a / g, b:b / g, nome:'envelope', conc:c * g, extra:qtd(a, b, 'g') + ' do pó'}; }
      return {a:a, b:b, nome:'g', conc:c};
    }
    r = {a:a, b:b, nome:nomeUnidade(p), conc:c};
    if (p.k === 'inj_po') r.semMl = true;
    if (p['int'] && r.nome !== 'frasco' && Math.floor(b + 1e-9) < Math.ceil(a - 1e-9)) r.obs = 'não fecha em unidade inteira; esta forma não deve ser partida nem aberta sem conferir a bula';
    return r;
  }
  /* ── apresentação que não dá para usar nesta dose ──
   * Jato, inalação e forma marcada como inteira (p.um) só entram quando a dose dá pelo menos uma unidade inteira.
   * A apresentação não some: vai para a lista ao lado, só na tela, com quanto daria. Não muda dose. Fração de comprimido comum segue na conta, como antes. */
  function naoFecha(p, m) {
    if (!m || m.direto || m.nome === 'mL' || m.nome === 'gota') return '';
    var inteira = Math.floor(m.b + 1e-6) >= Math.max(1, Math.ceil(m.a - 1e-6)), fem = /^(inalação|cápsula|drágea)$/.test(m.nome);
    if (/^(jato|inalação)$/.test(m.nome) || p.um) return inteira ? '' : 'a dose daria ' + lerMedida(m) + '; ' + (p.um && p.k === 'solido' ? (p.um === 2 ? 'só se dá inteiro' : 'esta forma tem de ser engolida inteira') : 'não dá ' + m.nome + (fem ? ' inteira' : ' inteiro'));
    return '';
  }
  function lerMedida(m) {
    if (!m) return '';
    var s = qtd(m.a, m.b, m.nome);
    if (m.gotas) { var g = [Math.round(m.gotas[0]), Math.round(m.gotas[1])]; if (g[1] >= 1) s += ' (cerca de ' + (g[0] === g[1] ? g[0] : g[0] + ' a ' + g[1]) + (g[1] === 1 ? ' gota)' : ' gotas)'); }
    if (m.extra) s += ' (' + m.extra + ')';
    return s;
  }

  /* ── esquema completo ── */
  function preparos(e, peso) {                             // x.ps = peso em que a fonte usa este preparo
    return (e.pc || []).filter(function (x) { return !x.ps || (x.ps[0] == null || peso >= x.ps[0]) && (x.ps[1] == null || peso < x.ps[1]); }).map(function (x) { return {c:conv(x.c, x.u, base(e.u)), x:x}; }).filter(function (y) { return pos(y.c); });
  }
  function mesma(p, e, c) { return p.por === 'mL' && Math.abs(concentracao(p, e) / c - 1) < 1e-6; }
  function resolver(pa, e, peso) {
    var ps = DADOS.meds[pa] || [], D = dose(e, peso);
    var L = (e.p || []).map(function (j) { var p = ps[j]; return p && e.um && e.um.indexOf(j) >= 0 ? Object.assign({}, p, {um:2}) : p; }).filter(Boolean)
      .sort(function (a, b) { return ORDEM.indexOf(a.k) - ORDEM.indexOf(b.k) || (a.doc ? 1 : 0) - (b.doc ? 1 : 0) || ((a.c && a.c[0] && b.c && b.c[0]) ? a.c[0][0] * (MASSA[a.c[0][1]] || 1) - b.c[0][0] * (MASSA[b.c[0][1]] || 1) : 0); });
    var R = {e:e, peso:peso, dose:D, ap:L, linhas:[], prontos:[], semq:[], xp:Object.keys(e.xp || {}).map(function (j) { return {p:ps[j], por:e.xp[j]}; }).filter(function (x) { return x.p; })};
    if (e.lim) { R.T = []; return R; }                    // limiar da fonte ("acima de"): não é dose, não gera volume nem jato
    if (!D.ok) return R;
    var infusao = !!D.hora;
    if (infusao) {
      R.prontos = preparos(e, peso).map(function (y) { return {x:y.x, a:D.hora[0] / y.c, b:D.hora[1] / y.c}; });
      if (e.u === 'mL') R.direto = D.hora;
      R.bolsa = !R.prontos.length && !R.direto && !e.puro && !nebula(e);   // revisão 16: a ampola pura nunca vira mL por hora
      R.linhas = L.map(function (p) {
        var x = R.prontos.length || R.direto || R.bolsa ? null : medir(p, e, D.hora);
        return {p:p, m:x ? [x] : null};
      });
      return R;
    }
    var T = [];
    if (e.fr || e.pt || e.tot) {                         // a fonte dá um TOTAL: ele nunca vira tomada
      var tt = e.t === 'dia' ? D.dia : D.tomadas[0].d, pa1 = e.pt ? [tt[0] * e.pt[0], tt[1] * e.pt[1]] : tt;
      R.total = tt; if (e.pt) R.parte = pa1;
      T = e.fr ? e.fr.map(function (x) { return {v:null, d:[pa1[0] * x.f, pa1[1] * x.f], rot:x.r, parc:true}; }) : [{v:null, d:pa1, rot:e.pt ? 'por dia, somando as aplicações' : 'no total, não por tomada'}];
    } else (D.tomadas.length ? D.tomadas : [{v:null, d:D.dia, dia:true}]).forEach(function (t) {   // junta divisões que dão a mesma dose
      var u = T[T.length - 1];
      if (u && Math.abs(u.d[0] / t.d[0] - 1) < 1e-9 && Math.abs(u.d[1] / t.d[1] - 1) < 1e-9) u.ate = t.v; else T.push({v:t.v, d:t.d, dia:t.dia});
    });
    R.T = T;
    if (e.vel && T.length && !T[0].parc) R.tmin = [tempoMinimo(e, peso, T[0].d[0]), tempoMinimo(e, peso, T[0].d[1])];
    if (R.tmin && !(R.tmin[0] && R.tmin[1])) R.tmin = null;
    var P = preparos(e, peso);
    if (e.prep) R.prontos = [{x:e.pc[0], m:T.map(function (t) { return {a:t.d[0], b:t.d[1], nome:'mL', direto:true}; })}];
    R.linhas = L.map(function (p) { return {p:p, m:e.prep || e.passos ? null : T.map(function (t) { return medir(p, e, t.d); }), igual:P.some(function (y) { return mesma(p, e, y.c); })}; });
    R.linhas = R.linhas.filter(function (l) {
      if (!l.m) return true;
      /* e.baixo (revisão 11): a bula só dá comprimido inteiro e manda não passar da dose. Se a dose não fecha, a ficha desce para o inteiro de baixo e diz quanto deu. */
      if (e.baixo && l.p.um === 2) l.m.forEach(function (m) {
        if (!m) return; var k = Math.floor(m.b + 1e-6);
        if (k >= 1 && k < Math.max(1, Math.ceil(m.a - 1e-6))) { m.a = m.b = k; m.desceu = true; m.extra = n(k * m.conc) + ' ' + base(e.u); }
      });
      var q = l.m.map(function (m) { return naoFecha(l.p, m); }), tem = l.m.filter(Boolean).length;
      if (tem && q.filter(Boolean).length === tem) { R.semq.push({p:l.p, por:q.filter(Boolean)[0]}); return false; }
      l.m = l.m.map(function (m, i) { return q[i] ? null : m; });
      if (l.p.um === 2) { l.m.forEach(function (m) { if (!m) return; m.a = Math.ceil(m.a - 1e-6); m.b = Math.floor(m.b + 1e-6); m.obs = m.desceu ? 'só inteiro, sem partir; arredondado para baixo' : (e.disp ? 'só inteiro, sem partir' : 'engolir inteiro, sem partir') + (T.length > 1 ? '' : '; dá ' + faixa(m.a * m.conc, m.b * m.conc) + ' ' + base(e.u)); }); return true; }
      if (l.p.um && l.p.k === 'solido') l.m.forEach(function (m) { if (m && !m.obs && (Math.abs(m.a - Math.round(m.a)) > 1e-6 || Math.abs(m.b - Math.round(m.b)) > 1e-6)) m.obs = 'engolir inteiro, sem partir'; });
      return true;
    });
    if (!e.prep) R.prontos = P.map(function (y) { return {x:y.x, m:T.map(function (t) { return {a:t.d[0] / y.c, b:t.d[1] / y.c, nome:'mL', conc:y.c}; })}; });
    return R;
  }

  /* ── leitura para a tela ── */
  var LIMIAR = 'é o limite da faixa na fonte, não uma dose. Por isso a ficha não calcula quantidade.';
  function somaDia(R) {
    var q = R.dose.soma; if (!q) return '';
    var l = R.linhas.length === 1 ? medir(R.linhas[0].p, R.e, [q.max, q.max]) : null, d = R.T[0].d, v = q.vezes, vz = function (x) { return x + (x === 1 ? ' vez' : ' vezes'); };
    return 'No dia, somando todas as tomadas: no máximo ' + n(q.max) + ' ' + R.dose.u + (l && l.nome === 'mL' ? ' (' + n(l.a) + ' mL)' : '') + '. ' +
      (n(d[0]) === n(d[1]) ? 'Com ' + n(d[0]) + ' ' + R.dose.u + ' por tomada, ' + vz(v[0]) + ' ao dia.' : 'Com ' + n(d[0]) + ' ' + R.dose.u + ' por tomada, até ' + vz(v[1]) + ' ao dia; com ' + n(d[1]) + ' ' + R.dose.u + ', ' + vz(v[0]) + '.');
  }
  function maiuscula(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* Só na tela: o que ficou fora da conta deste esquema e por quê. */
  function foraDaConta(R) {
    var li = function (x) { return '<li>' + esc(x.p.n) + ': ' + esc(x.por) + '.</li>'; }, h = '';
    if (R.semq.length) h += '<details data-alerta data-sem-quantidade' + (R.linhas.length ? '' : ' open') + '><summary>Apresentações sem quantidade nesta dose (' + R.semq.length + ')</summary><ul class="tight">' + R.semq.map(li).join('') + '</ul></details>';
    if (R.xp.length) h += '<div class="note" data-alerta data-nao-serve><strong>Não servem para este esquema</strong><ul class="tight">' + R.xp.map(li).join('') + '</ul></div>';
    return h;
  }
  function formula(e) {
    if (e.lim) return 'acima de ' + n(e.d[0]) + ' ' + e.u + (e.t === 'dia' ? ' por dia' : ' por tomada');
    var por = e.kg ? '/kg' : e.m2 ? '/m²' : '';
    var t = e.t === 'dose' && (e.fr || e.tot) ? ' no total' : e.t === 'min' ? ' por minuto' : e.t === 'h' ? ' por hora' : e.t === 'dia' ? ' por dia' : ' por tomada';
    var u = e.u === '%' ? '%' : ' ' + (por ? e.u : un(e.d[1], e.u));
    var s = faixa(e.d[0], e.d[1]) + u + por + (porRazao(e.u) || e.u === '%' ? '' : t);
    if (e.pt) s += ' de insulina total; ' + e.ptt;
    if (e.t === 'dia' && e.n) s += ', em ' + faixa(e.n[0], e.n[1]) + (e.n[1] > 1 ? ' tomadas' : ' tomada');
    return s;
  }
  function tetoTexto(t, sufixo) { return t ? faixa(t[0], t[1]) + ' ' + t[2] + sufixo : ''; }
  function limites(e) {
    return [tetoTexto(e.td, ' por tomada'), tetoTexto(e.tdkg, '/kg por tomada'), tetoTexto(e.tD, ' por dia'), tetoTexto(e.tDkg, '/kg por dia'), tetoTexto(e.tH, ' por hora'), e.vmax ? n(e.vmax[0]) + ' ' + e.u + (e.kg ? '/kg' : '') + (e.t === 'min' ? ' por minuto' : ' por hora') : ''].filter(Boolean).join('; ');
  }
  /* e.ref = [{td | tD | tdkg | tDkg:[de, até, unidade], de:'fonte', id, ps, o}]: máximo de uma fonte DIFERENTE da que está no título.
   * id e ps = idade e peso em que ele vale; o = 1 quando não é um máximo, e sim a dose inicial fixa da outra fonte.
   * Revisão 15 (no lugar das regras das revisões 12 e 14): cada linha usa só o máximo da própria fonte, e a ficha diz quando ela não informa.
   * O máximo de outra fonte nunca corta a conta. Se a conta passar dele, a linha fica só com a dose escrita, sem número nem volume.
   * Os dois casos avisam só na tela: na impressão e na cópia não sai máximo de outra fonte.
   * Revisão 16: ref vazio ([]) = procurei e esta fonte não informa máximo. m = 1 quando o limite está no mesmo texto (dose do adulto, ou dose inicial fixa com o = 1).
   * Revisão 17: m = 2 quando o mesmo texto dá também a dose fixa (“2 a 3 mg/kg por dia ou 50 a 100 mg por tomada”).
   * e.mx = máximo da própria fonte quando ele só existe por kg ou vale para a soma das doses.
   * e.pc[].ps = peso em que a fonte usa aquele preparo. Infusão sem preparo e não marcada como pura (R.bolsa) não dá mL por hora: a vazão depende da bolsa.
   * e.asp = o volume é para aspirar e diluir, nunca para dar puro (cloreto de potássio).
   * e.nd = quantas doses cabem no dia pelo intervalo escrito (de 4 em 4 horas, 6), só para comparar com o máximo do dia de outra fonte. */
  function textoRot(e) { return /^“/.test(e.tx || '') ? 'Texto da fonte' : 'A fonte diz'; }
  function refTexto(q) { return limites(q) + ' (' + q.de + ')'; }
  function refsLinhas(L) {
    return [['Máximo em outra fonte', 0], ['Dose inicial em outra fonte', 1], ['Dose do adulto no mesmo texto', 2], ['Dose inicial fixa no mesmo texto', 3], ['Dose fixa no mesmo texto', 4]].map(function (k) { return [k[0], (L || []).filter(function (q) { return (q.o ? 1 : 0) + (q.m ? 2 * q.m : 0) === k[1]; }).map(refTexto).join('; ')]; }).filter(function (x) { return x[1]; });
  }
  function valeRef(q, peso, idade) { return serve({id:q.id, ps:q.ps}, peso, idade) !== 0; }
  function passa(R) {                      // máximos de outra fonte que esta conta ultrapassa, do menor para o maior
    var e = R.e, D = R.dose, L = R.refs || e.ref; if (!L || !D.ok || D.hora || !R.T || !R.T.length) return [];
    var tom = 0, dia = R.total ? R.total[1] : 0;   // ataque em parcelas: compara o TOTAL, nunca a parcela
    if (!R.total) R.T.forEach(function (t) { if (!t.dia) tom = Math.max(tom, t.d[1]); dia = Math.max(dia, D.dia ? D.dia[1] : t.d[1] * (t.v || (e.n ? e.n[1] : e.nd || 1))); });
    return L.map(function (q) {
      var u = D.u, m = function (x, f) { return x ? conv(x[1], x[2], u) * f : Infinity; };
      return { q: q, tom: tom, dia: dia, x: Math.max(tom / Math.min(m(q.td, 1), m(q.tdkg, R.peso)), dia / Math.min(m(q.tD, 1), m(q.tDkg, R.peso))) };
    }).filter(function (y) { return y.x > 1 + 1e-9; }).sort(function (a, b) { return b.x - a.x; });
  }
  /* Só na tela: por que esta linha ficou sem conta. */
  function passaRef(R) {
    var e = R.e;
    return (R.acima || []).map(function (y) {
      var o = (y.q.m ? y.q.o ? 'a dose inicial fixa do mesmo texto: ' : y.q.m === 2 ? 'a dose fixa do mesmo texto: ' : 'a dose do adulto do mesmo texto: ' : (y.q.o ? 'a dose inicial' : 'o máximo') + ' de outra fonte: ') + refTexto(y.q) + '.', c = 'com ' + n(R.peso) + ' kg, ' + (e.kg || e.m2 ? 'a conta desta fonte' : 'a dose fixa desta fonte');
      return pos(R.peso) ? (y.x >= 2 ? 'CRÍTICO: ' + c + ' daria 2 vezes ou mais ' + o : maiuscula(c) + ' passaria d' + o) : 'A dose fixa desta fonte passa d' + o;
    }).concat(R.acima ? ['Por isso a ficha deixa só a dose escrita, sem número calculado. ' + (maximo(e) === SEM_MAX ? 'Esta fonte não informa máximo.' : 'Dose máxima desta fonte: ' + maximo(e) + '.')] : []);
  }
  var SEM_MAX = 'esta fonte não informa';
  /* Máximo da própria fonte. Nas linhas comparadas com outra fonte (e.ref), a ficha escreve o que ela não informa. */
  function maximo(e) {
    if (e.mx) return e.mx;
    var l = limites(e), r = e.ref; if (!r) return l;
    if (!l) return SEM_MAX;
    var falta = function (a, b) { return r.some(function (q) { return q[a] || q[b]; }) && !e[a] && !e[b]; };
    return l + (falta('td', 'tdkg') ? '; por tomada, ' + SEM_MAX : '') + (falta('tD', 'tDkg') ? '; por dia, ' + SEM_MAX : '');
  }
  /* Só na tela: o máximo de outra fonte, enquanto a conta não passa dele. */
  function outroMaximo(R) {
    var L = R.acima ? [] : refsLinhas(R.refs);
    return L.length ? '<p class="muted" data-alerta data-outra-fonte>' + L.map(function (y) { return esc(y[0] + ': ' + y[1] + '.'); }).join(' ') + ' Esta linha não usa esse número.</p>' : '';
  }
  /* Revisão 18: linha que fica só com a dose escrita, sem conta.
   * e.sc = motivo, em qualquer idade (dose de outro sal ou de outra forma do medicamento, modelo de pesquisa).
   * e.qn = a fonte não cita o recém-nascido. No recém-nascido a linha fica só com o texto e o alerta.
   * PARA VOLTAR ATRÁS: trocar 'texto' por 'conta' na linha abaixo. A conta do recém-nascido volta, com o mesmo alerta. Nenhum dado muda. */
  var SEM_FONTE_RN = 'texto';
  function soTexto(e, idade, f) {
    if (e.sc) return e.sc;
    if (SEM_FONTE_RN !== 'texto' || !e.qn || !recem(idade)) return '';
    return 'A fonte desta linha não cita o recém-nascido. ' + (f && f.e.some(function (y) { return !y.qn && !y.sc && (y.soRN || y.id && y.id[1] != null && y.id[1] <= 2.1); }) ? 'Usar a linha própria dele, nesta ficha.' : f && /ficha própria/.test(f.rn || '') ? 'A dose dele está na ficha própria, citada no aviso.' : 'Não há nesta ficha outra fonte com a dose dele para este uso.') + ' Por isso fica só a dose escrita, sem número calculado.';
  }
  function conta(pa, x, peso, idade, f) {
    var e = x.e, R = resolver(pa, e, peso), st = e.lim ? '' : soTexto(e, idade, f);
    if (st) return {s:x.s, R:{e:e, peso:peso, dose:{ok:false}, ap:R.ap, linhas:[], prontos:[], semq:[], T:[], xp:R.xp, refs:(e.ref || []).filter(function (q) { return valeRef(q, peso, idade); }), soTexto:st}};
    if (!e.ref) return {s:x.s, R:R};
    R.refs = e.ref.filter(function (q) { return valeRef(q, peso, idade); });
    if (!pos(peso) && R.dose.ok && R.refs.some(function (q) { return q.tdkg || q.tDkg; })) R.dose = {ok:false, falta:'peso'};   // dose fixa comparada com um máximo por kg: sem o peso, não dá para comparar
    var P = passa(R); if (P.length) return {s:x.s, R:{e:e, peso:peso, dose:{ok:false}, ap:R.ap, linhas:[], prontos:[], semq:[], T:[], xp:R.xp, refs:R.refs, acima:P}};
    return {s:x.s, R:R};
  }
  function quandoTexto(e) { return e['int'] || (e.n && e.t !== 'dia' ? faixa(e.n[0], e.n[1]) + (e.n[1] > 1 ? ' vezes ao dia' : ' vez ao dia') : ''); }
  // Esquema de outra fonte para o mesmo fim: o título diz, e por isso sai também na impressão e na cópia.
  function tituloEsquema(e, marca) { return vias(e.via) + (e.r ? ' · ' + e.r : '') + (marca ? ' · ' + marca : '') + (e.alt && /não somar/.test(e.tdn || '') ? ' · alternativa, não somar' : ''); }
  // q.m = marca que vai no título (tela, impressão e cópia) quando a fonte não define a idade ou o peso informado.
  function marca(e, peso, idade) { return duvida(e, peso, idade).map(function (q) { return q.m; }).filter(Boolean)[0] || ''; }
  var VAZAO = 'conforme a concentração final da bolsa';
  function nebula(e) { return e.via.indexOf('INAL') >= 0; }
  function kpi(k, v, x, hero) { return '<div class="kpi' + (hero ? ' hero' : '') + (/[^ ]{10,}/.test(v) ? ' longo' : '') + '"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + '</span><span class="n">' + esc(x) + '</span></div>'; }
  function porVez(T, i) { var t = T[i]; return t.rot ? t.rot : t.dia ? 'por dia' : t.v ? 'por tomada (' + t.v + (t.ate ? ' a ' + t.ate : '') + (t.v === 1 && !t.ate ? ' vez ao dia)' : ' vezes ao dia)') : 'por tomada'; }
  function celula(l, T) {
    if (!l.m) return '';
    return l.m.map(function (m, i) {
      if (!m) return '';
      if (T[i].parc) return '<span class="muted">' + esc(porVez(T, i)) + ':</span> <strong>' + esc(lerMedida(m)) + '</strong>';
      return '<strong>' + esc(lerMedida(m)) + '</strong>' + (T.length > 1 || T[i].dia || T[i].rot ? ' <span class="muted">' + esc(porVez(T, i)) + '</span>' : '');
    }).filter(Boolean).join('<br>');
  }
  function sobre(p) {
    var x = [];
    if (p.m && p.m.length) x.push('Marcas: ' + p.m.map(function (s) { return s.charAt(0) + s.slice(1).toLowerCase(); }).join(', '));
    if (p.nota) x.push(p.nota);
    if (p.nao) x.push('consta como não comercializada no Brasil');
    else if (p.doc) x.push('citada na ficha; fora da lista de preços da Anvisa consultada');
    return x.join(' · ');
  }
  function nomeAp(p) { return esc(p.n) + (sobre(p) ? '<br><span class="muted" style="font-size:11.5px">' + esc(sobre(p)) + '</span>' : ''); }
  function tabela(titulo, linhas, T, umaColuna, separa) {
    var h = '<table data-volume-apresentacoes><caption style="text-align:left;font-size:12px;color:var(--muted);padding-bottom:6px">' + esc(titulo) + '</caption><tbody>', g = null;
    /* Revisão 15: na lamotrigina (e.disp), o comprimido dispersível fica em grupo próprio, porque tem bula própria. */
    var disp = function (l) { return /^Comprimido dispersível/.test(l.p.n || ''); }, dois = separa && linhas.some(disp) && linhas.some(function (l) { return l.p.k === 'solido' && !disp(l); });
    var grupo = function (l) { return dois && l.p.k === 'solido' ? disp(l) ? 'Comprimidos dispersíveis' : 'Comprimidos comuns' : GRUPO[l.p.k] || ''; };
    if (dois) linhas = linhas.filter(function (l) { return !disp(l); }).concat(linhas.filter(disp));
    var grupos = {}; linhas.forEach(function (l) { grupos[grupo(l)] = 1; });
    linhas.forEach(function (l) {
      var gr = grupo(l);
      if (gr !== g && Object.keys(grupos).length > 1) h += '<tr><th colspan="2" scope="rowgroup">' + esc(gr) + '</th></tr>';
      g = gr;
      if (umaColuna) { h += '<tr><td colspan="2">' + nomeAp(l.p) + '</td></tr>'; return; }
      var obs = l.igual ? 'já vem nesta concentração, não precisa diluir' : (l.m || []).map(function (m) { return m && m.obs; }).filter(Boolean)[0];
      var sem = l.m && l.m[0] && l.m[0].semMl ? 'para ter o mL falta na fonte o volume de reconstituição' : '';
      h += '<tr><td style="width:52%">' + nomeAp(l.p) + '</td><td>' + (celula(l, T) || '<span class="muted">' + (l.m ? 'sem conversão' : 'para preparar a solução') + '</span>') +
        (obs || sem ? '<br><span class="muted" style="font-size:11.5px">' + esc(obs || sem) + '</span>' : '') + '</td></tr>';
    });
    return h + '</tbody></table>';
  }
  function alerta(L, forte) {
    if (!L.length) return '';
    return '<div class="' + (forte ? 'errbox' : 'warnbox') + '" data-alerta><strong>' + (L.length > 1 ? 'Alertas' : 'Alerta') + '</strong><ul class="tight">' + L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }
  function alertas(R) { var L = avisosDe(R); return alerta(L, L.some(function (x) { return /^CRÍTICO/.test(x); })); }
  function avisosDe(R) {
    var A = [], e = R.e, D = R.dose, visto = {};
    (D.avisos || []).forEach(function (a) {
      var k = a.rot + a.txt.join(); if (visto[k]) return; visto[k] = 1;
      A.push('Teto ' + (a.rot === 'por kg' ? 'por tomada' : a.rot) + ' aplicado (' + faixa(a.txt[0], a.txt[1]) + ' ' + a.txt[2] + (a.rot === 'por kg' || a.txt === e.tDkg ? '/kg' : '') + ')' + (a.tomada ? ', dividido pelas tomadas. Sem o teto, cada tomada daria ' : '. Sem o teto, a conta daria ') + n(a.antes) + ' ' + D.u + '.');
    });
    if (D.ok && !D.hora && !D.tomadas.length && !R.total) A.push(/cont[ií]nu/.test(quandoTexto(e)) ? 'O valor acima é o total de 24 horas, em infusão contínua. Para a hora, dividir por 24.' : 'A fonte não diz em quantas tomadas dividir a dose do dia. O valor acima é o total de 24 horas.');
    if (D.semDivisao) A.push('Teto por tomada da fonte: ' + tetoTexto(e.td, '') + '.');
    if (D.sc) A.push('Superfície corporal estimada pelo peso: ' + n(D.sc) + ' m² (fórmula da Planilha Anvisa: (4 × peso + 7) ÷ (peso + 90)).');
    if (R.soTexto) A.push(R.soTexto);
    passaRef(R).forEach(function (x) { A.push(x); });
    if (e.tdn) A.push(e.tdn);
    (e.pl || []).forEach(function (x) { A.push(x); });   // o que a planilha-base diz de diferente
    (e.ob || []).forEach(function (x) { A.push(x); });   // revisão 17: observação de outra fonte, só na tela
    if (e.adapt) A.push('A apresentação injetável é usada por outra via, como a fonte descreve.');
    var min = Infinity;
    R.linhas.forEach(function (l) { (l.m || []).forEach(function (m) { if (m && m.nome === 'mL' && !m.direto) min = Math.min(min, m.a); }); });
    if (min < 0.01 && !R.prontos.length) A.push('Volume menor que 0,01 mL: a seringa de 1 mL não mede. É preciso usar solução diluída conforme protocolo.');
    return A;
  }
  // Maior vazão que respeita o tempo mínimo das duas pontas da dose; arredonda para baixo.
  function bombaMax(R, x) { var m = x.m[0]; return Math.floor(Math.min(m.a / R.tmin[0], m.b / R.tmin[1]) * 600 + 1e-6) / 10; }
  /* ── volume de líquido alto para o peso ──
   * Só avisa, só na tela, sem trava e sem limite inventado: mostra a conta em mL/kg e em mL/kg/h.
   * Aparece quando o volume de uma vez chega ao de uma alíquota de expansão (10 mL/kg) ou quando a infusão passa
   * de 4 mL/kg/h, a maior taxa da regra de manutenção. As duas referências são do Catálogo Pediátrico 548 (pasta FONTES), cloreto de sódio, 1 mês a 18 anos.
   * Dose que a fonte já escreve em mL (soro, glicose, emulsão lipídica) fica fora: ali o volume é a própria dose.
   * e.dur = [mín, máx, 1 se a fonte diz "pelo menos"] em minutos, quando o texto da fonte dá o tempo; e.volf = o que a fonte da ficha diz do volume. */
  function manutencao(p) { return Math.min(100, 4 * Math.min(p, 10) + 2 * Math.max(0, Math.min(p - 10, 10)) + Math.max(0, p - 20)); }
  function volumeAlto(R, peso, idade) {
    var e = R.e, D = R.dose, i = idade === '' || idade == null ? null : Number(idade), L = [], fora = [];
    if (!pos(peso) || !D.ok || e.u === 'mL' || !(e.via.indexOf('IV') >= 0 || e.via.indexOf('IO') >= 0)) return null;
    var compara = i === null || i >= 1 && i <= 216, man = manutencao(peso), dur = e.dur, cont = /cont[ií]nu/.test(quandoTexto(e) + ' ' + (e.tempo || ''));
    function poe(nome, a, b, hora, dia, vmax) {
      var x = {nome:nome};
      if (hora) { x.v = [a, b]; if (dur) x.t = [a * dur[0] / 60, b * dur[1] / 60]; }
      else { x.t = [a, b]; if (dia && cont) x.v = [a / 24, b / 24]; else if (vmax) x.v = [vmax, vmax]; else if (dur) x.v = [a * 60 / dur[1], b * 60 / dur[0]]; }
      x.dia = dia; x.max = !!vmax; x.min = !hora && !vmax && !!dur && !!dur[2];
      ((!(dia && cont) && x.t && x.t[1] >= 10 * peso * (1 - 1e-9)) || ((hora || dia && cont) && compara && x.v[1] > 4 * peso * (1 + 1e-9)) ? L : fora).push(x);
    }
    if (D.hora) {
      R.prontos.forEach(function (y) { poe('Solução a ' + n(y.x.c) + ' ' + y.x.u + '/mL', y.a, y.b, true); });
      if (!R.prontos.length) R.linhas.forEach(function (l) { var m = l.m && l.m[0]; if (m && m.nome === 'mL' && /^inj/.test(l.p.k)) poe(l.p.n, m.a, m.b, true); });
    } else {
      var maior = function (ms) { var k = -1; ms.forEach(function (m, j) { if (m && m.nome === 'mL' && (k < 0 || m.b > ms[k].b)) k = j; }); return k; };
      R.prontos.forEach(function (y) { var k = maior(y.m); if (k >= 0) poe('Solução a ' + n(y.x.c) + ' ' + y.x.u + '/mL', y.m[k].a, y.m[k].b, false, !!R.T[k].dia, R.tmin && bombaMax(R, y)); });
      if (!R.prontos.length) R.linhas.forEach(function (l) { if (!l.m || !/^inj/.test(l.p.k)) return; var k = maior(l.m); if (k >= 0) poe(l.p.n, l.m[k].a, l.m[k].b, false, !!R.T[k].dia); });
    }
    return L.length ? {L:L, fora:fora, compara:compara, man:man} : null;
  }
  function linhaVolume(x, peso) {
    var s = x.nome + ': ';
    if (x.t) s += faixa(x.t[0], x.t[1]) + ' mL' + (x.dia ? ' no dia' : ' no total') + ', ou ' + faixa(x.t[0] / peso, x.t[1] / peso) + ' mL/kg';
    if (x.v) s += (x.t ? '; ' : '') + (x.max ? 'na velocidade máxima, ' : x.min ? 'no tempo mínimo da fonte, ' : '') + faixa(x.v[0], x.v[1]) + ' mL/h, ou ' + faixa(x.v[0] / peso, x.v[1] / peso) + ' mL/kg/h';
    return s + '.';
  }
  /* e.dil = {v:[mín, máx] em mL que a fonte da ficha manda usar para diluir a dose, seja qual for o peso; c:[mín, máx] em mg/mL e t = outra diluição, com a fonte}.
   * Só avisa, só na tela, quando esse volume chega a 10 mL/kg, ou até o peso d.ate, quando a outra fonte dá esse limite. */
  function htmlDiluicao(R, peso) {
    var d = R.e.dil; if (!d || !pos(peso) || !R.dose.ok || d.v[1] < 10 * peso * (1 - 1e-9) && !(d.ate && peso <= d.ate)) return '';
    var t = R.T.filter(function (x) { return !x.dia; })[0] || R.T[0];
    var P = ['O preparo desta ficha manda diluir em ' + faixa(d.v[0], d.v[1]) + ' mL, seja qual for o peso. Com ' + n(peso) + ' kg, são ' + faixa(d.v[0] / peso, d.v[1] / peso) + ' mL/kg a cada dose. Avaliar o volume total, somando os outros soros.'];
    if (d.c && t) P.push('Com menos líquido: ' + d.t + ', o que dá ' + (d.c[0] === d.c[1] ? faixa(t.d[0] / d.c[1], t.d[1] / d.c[1]) + ' mL nesta dose.' : 'pelo menos ' + faixa(t.d[0] / d.c[1], t.d[1] / d.c[1]) + ' mL nesta dose.'));
    else if (d.t) P.push('Com menos líquido: ' + d.t + '.');
    return '<div class="warnbox" data-alerta data-diluicao-alta><strong>Alerta: volume de diluição alto para o peso</strong><ul class="tight">' + P.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }
  function htmlVolume(R, peso, idade) {
    var A = volumeAlto(R, peso, idade); if (!A) return '';
    var P = A.L.map(function (x) { return linhaVolume(x, peso); });
    P.push('Aqui o limite pode passar a ser o líquido, e não só a dose. Avaliar o volume total, somando os outros soros.');
    if (A.fora.length && R.prontos.length) P.push('Com menos líquido, também da fonte: ' + A.fora.map(function (x) { return linhaVolume(x, peso).replace(/^S/, 's').replace(/\.$/, ''); }).join('; ') + '.');
    if (R.e.volf) P.push(R.e.volf);
    if (A.compara) P.push('Para comparar: a manutenção para ' + n(peso) + ' kg é de ' + n(A.man) + ' mL/h, e cada alíquota de expansão tem 10 a 20 mL/kg (Catálogo Pediátrico 548, pasta FONTES). São referências, não limites desta dose.');
    return '<div class="warnbox" data-alerta data-volume-alto><strong>Alerta: volume de líquido alto para o peso</strong><ul class="tight">' + P.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
  }
  /* e.im = [idade mínima em meses, onde está]: a planilha-base só traz dose desta via a partir dessa idade.
   * e.im[2] (revisão 10) troca “dose por esta via” por “esta dose, nesta indicação,”.
   * Só avisa e só na tela: a dose da ficha segue na conta. */
  function idadeTexto(m) { return m >= 24 ? n(m / 12) + ' anos' : m === 12 ? '1 ano' : m === 1 ? '1 mês' : m === 1.4 ? '6 semanas' : m < 1 ? Math.round(m * 365 / 12) + ' dias de vida' : n(m) + ' meses'; }
  function idadeDaFonte(e, idade) {
    if (!e.im) return '';
    var i = meses(idade), j = recem(idade), t = 'A planilha-base (pasta FONTES) só traz ' + (e.im[2] || 'dose por esta via') + ' a partir de ' + idadeTexto(e.im[0]) + ' (' + e.im[1] + ').';
    if (i === null) return '<p class="muted" data-alerta data-idade-fonte>' + esc(t) + '</p>';
    if ((j ? j[1] : i) >= e.im[0]) return '';
    return '<div class="warnbox" data-alerta data-idade-fonte><strong>Alerta: idade abaixo da fonte</strong><p>' + esc(t + (e.im[2] ? ' Abaixo disso, a dose mostrada vem só do texto da ficha. Confirmar antes de usar.' : ' Para a idade marcada, não achei fonte que confirme esta dose. Confirmar antes de usar.')) + '</p></div>';
  }
  /* e.qn = 1: a fonte não cita o recém-nascido. Só avisa, só na tela; a conta segue. */
  function semRN(e, peso, idade) {
    if (!e.qn || e.sc || SEM_FONTE_RN === 'texto' && recem(idade) || !(recem(idade) || meses(idade) === null && pos(peso) && peso < 5)) return '';
    return '<div class="warnbox" data-alerta data-sem-recem-nascido><strong>' + (recem(idade) ? 'Recém-nascido' : 'Se for recém-nascido') + '</strong><p>A fonte não cita o recém-nascido nesta dose. Conferir se ela vale para ele antes de usar.</p></div>';
  }
  /* e.ac = {v:[de, até] por kg, ab:[de, até] no total, u, q:o que entra na soma}: máximo que soma todas as doses. Só na tela. */
  function somaDoses(e, peso) {
    if (!e.ac) return '';
    var a = e.ac, L = [];
    if (a.v) L.push(faixa(a.v[0], a.v[1]) + ' ' + a.u + '/kg' + (pos(peso) ? ', que neste peso são ' + faixa(a.v[0] * peso, a.v[1] * peso) + ' ' + a.u : ''));
    if (a.ab) L.push((a.v ? 'sem passar de ' : '') + faixa(a.ab[0], a.ab[1]) + ' ' + a.u);
    return '<div class="warnbox" data-alerta data-soma-doses><strong>Somar o que já foi dado</strong><p>' + esc('O máximo soma ' + a.q + ': ' + L.join(', ') + '. A ficha não sabe quanto já foi dado: descontar antes de repetir.') + '</p></div>';
  }
  function htmlEsquema(R, estado, peso, idade) {
    var e = R.e, D = R.dose, h = '<div data-esquema style="border-top:1px solid var(--line);padding-top:12px;margin-top:4px"><h3>' + esc(tituloEsquema(e, marca(e, peso, idade))) + '</h3>', c = '', inj;
    if (estado === null) h += '<p class="muted">' + confirmar(e, peso, idade) + '</p>';
    if (e.idn) h += '<p class="muted" data-alerta>' + esc(e.idn) + '</p>';
    h += idadeDaFonte(e, idade) + semRN(e, peso, idade) + somaDoses(e, peso);
    duvida(e, peso, idade).forEach(function (q) { h += '<div class="warnbox" data-alerta data-faixa-no-limite>' + esc(q.t) + '</div>'; });
    if (e.lim) return h + '<div class="note"><strong>' + esc(maiuscula(formula(e))) + '</strong>: ' + LIMIAR + '</div>' + alerta(e.tdn ? [e.tdn] : []) + '</div>';
    if (!D.ok) {
      if (R.acima || R.soTexto) {
        h += '<div class="note" data-sem-conta><strong>Dose da fonte: ' + esc(formula(e)) + '</strong></div>' + alertas(R);
        if (e.pc && dosavel(e.u)) h += '<div class="note"><strong>Preparo da fonte</strong><ul class="tight">' + e.pc.map(function (x) { return '<li>' + n(x.c) + ' ' + esc(x.u) + '/mL: ' + esc(x.txt) + '</li>'; }).join('') + '</ul></div>';
      } else h += '<div class="note" role="status">Informe o peso para ver a dose e o volume. Dose da fonte: ' + esc(formula(e)) + '.</div>';
      if (R.ap.length) h += tabela('Apresentações para esta via', R.ap.map(function (p) { return {p:p}; }), [], true);
      return h + foraDaConta(R) + outroMaximo(R) + tabelaPosologia(R) + '</div>';
    }
    if (D.hora) {
      c += kpi('Dose', faixa(D.bruto[0], D.bruto[1]) + ' ' + e.u + (e.t === 'min' ? '/min' : '/h'), e.kg ? formula(e) : nebula(e) ? 'nebulização contínua' : 'infusão contínua');
      if (R.direto) c += kpi('Velocidade', qtd(R.direto[0], R.direto[1], 'mL') + '/h', 'infusão contínua', true);
      else if (e.t === 'min') c += kpi('Dose por hora', faixa(D.hora[0], D.hora[1]) + ' ' + e.u + '/h', 'dose por minuto × 60');
      R.prontos.forEach(function (x) { c += kpi('Velocidade na bomba', faixa(x.a, x.b) + ' mL/h', 'solução a ' + n(x.x.c) + ' ' + x.x.u + '/mL', true); });
      h += '<div class="kpis">' + c + '</div>' + htmlVolume(R, peso, idade) + htmlDiluicao(R, peso);
      if (R.prontos.length) h += '<div class="note"><strong>Preparo da fonte</strong><ul class="tight">' + R.prontos.map(function (x) { return '<li>' + n(x.x.c) + ' ' + esc(x.x.u) + '/mL: ' + esc(x.x.txt) + '</li>'; }).join('') + '</ul></div>';
      if (R.bolsa) h += '<div class="note" data-vazao><strong>Vazão:</strong> ' + VAZAO + '</div>';
      var puro = R.linhas.filter(function (l) { return l.m; });
      if (puro.length) h += tabelaHora(puro, e.puro, nebula(e));
      else if (R.linhas.length) h += tabela('Apresentações para o preparo', R.linhas, [], true);
      if (nebula(e)) h += '<div class="note"><strong>Nebulização contínua.</strong> Não vai na veia. O volume acima é o da apresentação, antes de diluir, a cada hora; completar e ajustar o fluxo conforme o nebulizador e o protocolo do serviço.</div>';
      else if (R.bolsa) h += '<div class="warnbox" data-alerta><strong>Falta para o mL/h da bomba:</strong> a fonte desta ficha não traz a concentração final da solução. Para achar a vazão, dividir a dose por hora pela concentração da bolsa já pronta, nunca pela da ampola.</div>';
      return h + foraDaConta(R) + outroMaximo(R) + tabelaPosologia(R) + alertas(R) + '</div>';
    }
    var T = R.T, sozinha = R.linhas.length === 1 && R.linhas[0].m && R.linhas[0].m[0] && !R.prontos.length;
    if (R.total && (e.fr || e.pt)) c += kpi(e.tot, faixa(R.total[0], R.total[1]) + ' ' + e.u, 'total somado, não é uma tomada');
    if (R.parte && e.fr) c += kpi(e.ptr, faixa(R.parte[0], R.parte[1]) + ' ' + e.u, 'por dia, somando as aplicações');
    T.forEach(function (t, i) { c += kpi(t.dia ? 'Dose total do dia' : e.fr ? 'Dose da parcela' : e.pt ? e.ptr : e.tot || 'Dose', e.u === '%' ? faixa(t.d[0], t.d[1]) + '%' : faixa(t.d[0], t.d[1]) + ' ' + (dosavel(e.u) ? base(e.u) : un(t.d[1], e.u)), porRazao(e.u) ? e.u.replace('mg por', 'para cada') : porVez(T, i)); });
    R.prontos.forEach(function (x) { x.m.forEach(function (m, i) { c += kpi('Volume da solução', lerMedida(m), porVez(T, i) + ' · solução a ' + n(x.x.c) + ' ' + x.x.u + '/mL', true); }); });
    if (sozinha) R.linhas[0].m.forEach(function (m, i) { if (m && !(m.direto && m.nome !== 'mL')) c += kpi(m.nome === 'mL' ? 'Volume' : 'Quantidade', lerMedida(m), porVez(T, i) + ' · ' + R.linhas[0].p.n + (e.puro && /^inj/.test(R.linhas[0].p.k) ? ' · pura, sem diluir' : ''), true); });
    if (R.tmin) {
      c += kpi('Tempo mínimo de infusão', tempoTexto(R.tmin), (T.length > 1 ? 'da tomada maior, ' : '') + 'pela velocidade máxima da fonte');
      R.prontos.forEach(function (x) { c += kpi('Velocidade máxima na bomba', n(bombaMax(R, x)) + ' mL/h', 'solução a ' + n(x.x.c) + ' ' + x.x.u + '/mL'); });
    }
    h += '<div class="kpis">' + c + '</div>' + (D.soma ? '<div class="note" data-soma-dia><strong>' + esc(somaDia(R)) + '</strong></div>' : '') + htmlVolume(R, peso, idade) + htmlDiluicao(R, peso);
    if (R.prontos.length) h += '<div class="note"><strong>Preparo da fonte</strong><ul class="tight">' + R.prontos.map(function (x) { return '<li>' + n(x.x.c) + ' ' + esc(x.x.u) + '/mL: ' + esc(x.x.txt) + '</li>'; }).join('') + '</ul></div>';
    if (!R.prontos.length && e.pc && !dosavel(e.u)) h += '<div class="note"><strong>Solução da fonte</strong> · ' + e.pc.map(function (x) { return esc(x.txt); }).join('; ') + '</div>';
    inj = R.linhas.some(function (l) { return /^inj/.test(l.p.k); });
    if (R.linhas.length) h += tabela(e.passos ? 'Apresentações para fazer a solução' : R.prontos.length || e.asp ? 'Quanto aspirar de cada apresentação, antes de diluir' : R.linhas.length > 1 ? 'Quanto dar em cada apresentação' : 'Apresentação usada na conta', R.linhas, T, false, e.disp);
    else if (R.semq.length) h += '<div class="warnbox" data-alerta><strong>Nenhuma apresentação dá uma quantidade que se possa medir nesta dose.</strong> Abaixo, quanto daria em cada uma.</div>';
    else h += '<div class="warnbox" data-alerta><strong>Falta para o volume:</strong> ' + esc(e.semp || 'a fonte e a lista de vendas no Brasil não trazem apresentação com concentração para esta via') + '.</div>';
    if (inj && !R.prontos.length && dosavel(e.u)) h += '<p class="muted">' + (e.puro ? 'A fonte manda usar pura, sem diluir.' : e.asp ? 'Volume a aspirar da ampola. Sempre diluir antes de usar.' : 'Volume da ampola ou do frasco. A fonte não descreve diluição com concentração final neste esquema.') + '</p>';
    return h + foraDaConta(R) + outroMaximo(R) + tabelaPosologia(R) + alertas(R) + '</div>';
  }
  function tabelaHora(L, puro, neb) {
    return '<table data-volume-apresentacoes><caption style="text-align:left;font-size:12px;color:var(--muted);padding-bottom:6px">' + (neb ? 'Volume da apresentação a cada hora, antes de diluir para a nebulização' : puro ? 'Velocidade com a apresentação pura, como a fonte manda' : 'Quanto sai da apresentação a cada hora, antes de diluir') + '</caption><tbody>' +
      L.map(function (l) { return '<tr><td style="width:52%">' + nomeAp(l.p) + '</td><td><strong>' + esc(lerMedida(l.m[0])) + (puro ? '/h' : ' por hora') + '</strong>' + (l.m[0].obs ? '<br><span class="muted" style="font-size:11.5px">' + esc(l.m[0].obs) + '</span>' : '') + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function tabelaPosologia(R) {
    var e = R.e, h = '<table><tbody>';
    [['Dose da fonte', formula(e)], ['Intervalo', quandoTexto(e) || 'não informado na fonte'], ['Administração', administracao(R)], ['Dose máxima', maximo(e)], ['Volume calculado para', R.dose.ok ? e.vp : ''], [textoRot(e), e.tx || '']].forEach(function (x) { if (x[1]) h += '<tr><td style="width:38%;color:var(--muted)">' + x[0] + '</td><td>' + esc(x[1]) + '</td></tr>'; });
    return h + '</tbody></table>';
  }

  /* ── ficha ── */
  function ficha(id) { return DADOS.fichas[id] || null; }
  function analisar(r, peso, idade, crit) {
    var f = ficha(r.i); if (!f) return null;
    var S = f.e.map(function (e) { return {e:e, s:serve(e, peso, idade)}; });
    var usa = {}; S.forEach(function (x) { if (x.s !== 0 && x.e.cr) usa[x.e.cr.k] = 1; });
    S.forEach(function (x) { x.c = x.s === 0 ? 0 : serveCrit(x.e, crit); if (x.c === 0) x.s = 0; });
    var sim = S.filter(function (x) { return x.s !== 0 && x.c === 1; }), nao = S.filter(function (x) { return x.s === 0; });
    return {f:f, peso:peso, crit:Object.keys(usa), falta:S.filter(function (x) { return x.s !== 0 && x.c === null; }).map(function (x) { return x.e; }), sim:sim.map(function (x) { return conta(r.pa, x, peso, idade, f); }).sort(function (a, b) { return (a.R.soTexto ? 1 : 0) - (b.R.soTexto ? 1 : 0); }), nao:nao.map(function (x) { return x.e; })};
  }
  function outras(r, f) {
    var us = {}; f.e.forEach(function (e) { (e.p || []).forEach(function (j) { us[j] = 1; }); });
    var xf = f.xp || {}, dito = {}; f.e.forEach(function (e) { Object.keys(e.xp || {}).forEach(function (j) { dito[j] = 1; }); });
    return (DADOS.meds[r.pa] || []).map(function (p, j) { return {p:p, j:j}; }).filter(function (x) { return !us[x.j] && !dito[x.j]; }).map(function (x) {
      var p = x.p;
      return {n:p.n, por:xf[x.j] || p.fora || (p.nao ? 'não comercializada no Brasil' : 'não é para a via desta ficha')};
    });
  }
  function linhaFonte(e) { return tituloEsquema(e) + ': ' + formula(e) + (e.ref ? ' (dose máxima: ' + maximo(e) + ')' + (e.tx ? '. ' + textoRot(e) + ': ' + e.tx : '') : limites(e) ? ' (máx. ' + limites(e) + ')' : ''); }
  // Sem a idade (ou o peso) que escolhe entre faixas que se excluem, nenhuma conta aparece como se fosse a do paciente.
  // Com uma faixa só, a conta segue na tela com o pedido para confirmar a idade ou o peso.
  function separadas(a, b) {
    if (!a || !b) return false;
    var ini = Math.max(a[0] == null ? -Infinity : a[0], b[0] == null ? -Infinity : b[0]), fim = Math.min(a[1] == null ? Infinity : a[1], b[1] == null ? Infinity : b[1]);
    return ini >= fim;
  }
  function maisDeUmAno(e, peso) { return !!(e.id && e.id[0] >= 12 && pos(peso) && peso < 5); }
  function pendentes(A) {
    var L = A.sim.filter(function (x) { return x.s === null; });
    var conflito = !!A.f.semIdade || L.some(function (x, i) { return L.some(function (y, k) { return k > i && (separadas(x.R.e.id, y.R.e.id) || separadas(x.R.e.ps, y.R.e.ps)); }); }) ||
      L.some(function (x) { return A.falta.some(function (e) { return separadas(x.R.e.id, e.id) || separadas(x.R.e.ps, e.ps); }); });   // também conta o esquema que ainda espera a idade gestacional ou a puberdade
    return conflito ? L : L.filter(function (x) { return maisDeUmAno(x.R.e, A.peso); });   // revisão 17: sem a idade e com menos de 5 kg, esquema de 1 ano ou mais não vira conta
  }
  function semDado(q) { return q === 'o peso' ? 'Peso não informado. ' : q === 'a idade' ? 'Idade não confirmada. ' : 'Idade não confirmada e peso não informado. '; }
  var DIAS = 'Dias de vida não confirmados. ';
  function porDias(e, idade) { var j = recem(idade); return !!(j && e.id && cabeRN(e.id, j) === null); }
  function confirmar(e, peso, idade) { return porDias(e, idade) ? DIAS + 'A idade marcada junta mais de uma faixa da fonte. Conferir os dias de vida antes de usar esta.' : semDado(e.id && e.ps && !pos(peso) ? 'a idade e o peso' : e.id ? 'a idade' : 'o peso') + (e.id && e.ps && !pos(peso) ? 'Informe a idade e o peso' : e.id ? 'Informe a idade' : 'Informe o peso') + ' para confirmar se esta é a faixa do paciente.'; }
  function pedido(L, peso, idade) {
    if (L.some(function (x) { return porDias(x.R.e, idade); })) return DIAS + 'A dose muda com os dias de vida. ' + (meses(idade) === 0 ? 'Marcar no campo Idade se o bebê tem até 7 dias ou de 8 a 28 dias. ' : '') + 'Faixas da fonte:';
    var i = L.some(function (x) { return x.R.e.id && !(x.R.e.ps && !pos(peso)); }), p = L.some(function (x) { return x.R.e.ps && !pos(peso) && !x.R.e.id; });
    var d = L.some(function (x) { return x.R.e.id && x.R.e.ps && !pos(peso); });
    var q = d || i && p ? 'a idade e o peso' : p ? 'o peso' : 'a idade';
    return semDado(q) + 'Informe ' + q + ' para ver a dose. Faixas da fonte:';
  }
  /* f.so1 = frase que sai na tela, na impressão e na cópia quando a ficha mostra mais de um esquema para o mesmo paciente. */
  function umSo(A, pend) { return !!A.f.so1 && A.sim.filter(function (x) { return pend.indexOf(x) < 0 && !x.R.soTexto; }).length > 1; }
  /* Seletor do critério e esquemas que esperam por ele. */
  function htmlCrit(A, crit) {
    if (!A.crit.length) return '';
    return '<div class="note" data-criterio-caixa>' + A.crit.map(function (k) {
      var v = crit && crit[k] || '', C = CRIT[k];
      return '<div style="margin-bottom:14px"><label for="crit-' + k + '" style="display:block;margin:0 0 8px;line-height:1.4"><strong>' + esc(C.t) + '</strong> <span class="muted">(' + esc(C.a) + ')</span></label>' +
        '<select id="crit-' + k + '" data-criterio="' + k + '" style="max-width:100%"><option value="">— escolher —</option>' + opcoesCrit(k, A.f.e).map(function (o) { return '<option value="' + o.v + '"' + (o.v === v ? ' selected' : '') + '>' + esc(o.n) + '</option>'; }).join('') + '</select>' + '</div>';
    }).join('') + (A.falta.length ? '<p role="status"><strong>' + esc(pedeCrit(A)) + '</strong></p><ul class="tight" data-espera-criterio>' + A.falta.map(function (e) { return '<li>' + esc(linhaFonte(e) + (quandoTexto(e) ? '; ' + quandoTexto(e) : '')) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
  }
  function pedeCrit(A) {
    var k = {}; A.falta.forEach(function (e) { k[e.cr.k] = 1; });
    return 'Escolha ' + Object.keys(k).map(function (x) { return CRIT[x].p; }).join(', ').replace(/, ([^,]*)$/, ' e $1') + ' para ver a conta destas linhas. Por enquanto, só o texto da fonte:';
  }
  function html(r, peso, idade, crit) {
    var A = analisar(r, peso, idade, crit); if (!A) return '';
    var h = '';
    if (A.f.falta) h += '<div class="warnbox"><strong>Sem conta automática nesta ficha.</strong> ' + esc(A.f.falta.charAt(0).toUpperCase() + A.f.falta.slice(1)) + '.</div>';
    else if (!A.sim.length && !A.falta.length) h += '<div class="warnbox"><strong>A fonte desta ficha não traz dose para a idade ou o peso informados.</strong> Veja abaixo as faixas que ela traz.</div>';
    if (A.f.rev) h += '<div class="note" data-alerta><strong>Dose revista</strong><p>' + esc(A.f.rev) + '</p></div>';
    if (A.f.rn && recem(idade)) h += '<div class="warnbox" data-alerta data-recem-nascido><strong>Recém-nascido</strong><p>' + esc(A.f.rn) + '</p></div>';
    if (A.f.rnSem && meses(idade) === null) h += '<p class="muted" data-alerta data-recem-nascido>' + esc(A.f.rnSem) + '</p>';
    if (A.f.comp) h += '<p class="muted">A dose se refere a: ' + esc(A.f.comp) + '.</p>';
    var pend = pendentes(A);
    h += htmlCrit(A, crit);
    if (umSo(A, pend)) h += '<div class="note" data-um-so><strong>' + esc(A.f.so1) + '</strong></div>';
    A.sim.forEach(function (x) { if (pend.indexOf(x) < 0) h += htmlEsquema(x.R, x.s, peso, idade); });
    if (pend.length) h += '<div class="note" role="status"><strong>' + esc(pedido(pend, peso, idade)) + '</strong>' + (A.f.semIdade ? '<p>' + esc(A.f.semIdade) + '</p>' : '') + (A.f.semIdadeTela ? '<p data-alerta>' + esc(A.f.semIdadeTela) + '</p>' : '') + '<ul class="tight">' + pend.map(function (x) { return '<li>' + esc(linhaFonte(x.R.e)) + '</li>'; }).join('') + '</ul></div>';
    var veja = pend.filter(function (x) { return !(meses(idade) === null && maisDeUmAno(x.R.e, peso)); });
    if (veja.length) h += '<details data-sem-faixa><summary>Ver a conta de cada faixa mesmo assim</summary>' + veja.map(function (x) { return htmlEsquema(x.R, x.s, peso, idade); }).join('') + '</details>';
    var cri = A.nao.filter(function (e) { return bebeFora(e, peso, idade); });
    if (cri.length) h += '<div class="warnbox" data-alerta data-dose-de-crianca><strong>' + (recem(idade) ? 'Dose de criança, não de recém-nascido' : 'Dose de outra idade') + '</strong><p>' + (cri.length === 1 ? 'Um esquema desta ficha fica' : cri.length + ' esquemas desta ficha ficam') + ' só como texto, sem conta: a fonte ' + (recem(idade) ? 'não traz a dose para o recém-nascido.' : 'não traz a dose para esta idade ou este peso.') + '</p></div>';
    if (A.nao.length) h += '<details' + (A.sim.length || A.falta.length ? '' : ' open') + '><summary>Outras faixas da fonte, fora ' + (A.crit.length ? 'do que foi informado' : 'da idade ou do peso informado') + '</summary><ul class="tight">' + A.nao.map(function (e) { return '<li>' + esc(linhaFonte(e)) + '</li>'; }).join('') + '</ul></details>';
    var o = outras(r, A.f);
    if (o.length) h += '<details data-outras-apresentacoes><summary>Outras apresentações deste medicamento, sem volume aqui</summary><ul class="tight">' + o.map(function (x) { return '<li>' + esc(x.n) + ': ' + esc(x.por) + '</li>'; }).join('') + '</ul></details>';
    return h;
  }
  /* Texto para copiar: sem alertas. */
  function texto(r, peso, idade, crit) {
    var A = analisar(r, peso, idade, crit), L = []; if (!A) return L;
    if (!A.f.falta && !A.sim.length && !A.falta.length) return ['', 'A fonte desta ficha não traz dose para a idade ou o peso informados.'];
    if (A.f.falta) { L.push(A.f.falta.charAt(0).toUpperCase() + A.f.falta.slice(1) + '.'); return L; }
    var pend = pendentes(A);
    if (pend.length) { L.push('', pedido(pend, peso, idade)); if (A.f.semIdade) L.push(A.f.semIdade); pend.forEach(function (x) { L.push('- ' + linhaFonte(x.R.e)); }); }
    A.crit.forEach(function (k) { var v = crit && crit[k]; if (v) L.push('', CRIT[k].t + ': ' + nomeCrit(k, A.f.e, v)); });
    if (A.falta.length) { L.push('', pedeCrit(A)); A.falta.forEach(function (e) { L.push('- ' + linhaFonte(e) + (quandoTexto(e) ? '; ' + quandoTexto(e) : '')); }); }
    if (umSo(A, pend)) L.push('', A.f.so1);
    A.sim.forEach(function (x) {
      if (pend.indexOf(x) >= 0) return;
      var R = x.R, e = R.e, D = R.dose;
      L.push('', tituloEsquema(e, marca(e, peso, idade)));
      if (x.s === null) L.push(confirmar(e, peso, idade));
      if (e.lim) { L.push(maiuscula(formula(e)) + ': ' + LIMIAR); return; }
      if (!D.ok) {
        L.push('Dose da fonte: ' + formula(e)); if (!e.ref && !R.soTexto) return;
        if (quandoTexto(e)) L.push('Intervalo: ' + quandoTexto(e));
        if (administracao(R)) L.push('Administração: ' + administracao(R));
        if (maximo(e)) L.push('Dose máxima: ' + maximo(e)); if (e.tx) L.push(textoRot(e) + ': ' + e.tx); return;
      }
      if (D.hora) {
        L.push('Dose: ' + faixa(D.bruto[0], D.bruto[1]) + ' ' + e.u + (e.t === 'min' ? '/min' : '/h'));
        if (R.direto) L.push('Velocidade: ' + faixa(R.direto[0], R.direto[1]) + ' mL/h');
        if (R.bolsa && e.t === 'min') L.push('Dose por hora: ' + faixa(D.hora[0], D.hora[1]) + ' ' + e.u + '/h');
        if (R.bolsa) L.push('Vazão: ' + VAZAO);
        R.prontos.forEach(function (y) { L.push('Solução a ' + n(y.x.c) + ' ' + y.x.u + '/mL (' + y.x.txt + '): ' + faixa(y.a, y.b) + ' mL/h'); });
        R.linhas.forEach(function (l) { if (l.m) L.push(l.p.n + (nebula(e) ? ', volume da apresentação antes de diluir para a nebulização: ' : e.puro ? ', pura: ' : ', antes de diluir: ') + lerMedida(l.m[0]) + (e.puro ? '/h' : ' por hora')); });
      } else {
        if (R.total && (e.fr || e.pt)) L.push(e.tot + ': ' + faixa(R.total[0], R.total[1]) + ' ' + e.u);
        if (R.parte && e.fr) L.push(e.ptr + ': ' + faixa(R.parte[0], R.parte[1]) + ' ' + e.u);
        R.T.forEach(function (t, i) { if (t.parc) return L.push(t.rot + ': ' + faixa(t.d[0], t.d[1]) + ' ' + e.u); L.push((t.dia ? 'Dose total do dia: ' : e.pt ? e.ptr + ': ' : (e.tot || 'Dose') + ': ') + faixa(t.d[0], t.d[1]) + ' ' + (dosavel(e.u) ? base(e.u) : un(t.d[1], e.u)) + (t.dia ? '' : ' ' + porVez(R.T, i))); });
        if (D.soma) L.push(somaDia(R));
        R.prontos.forEach(function (y) { L.push('Solução a ' + n(y.x.c) + ' ' + y.x.u + '/mL (' + y.x.txt + '): ' + y.m.map(function (m, i) { return lerMedida(m) + (R.T.length > 1 || R.T[i].rot ? ' ' + porVez(R.T, i) : ''); }).join('; ')); });
        R.linhas.forEach(function (l) { var s = (l.m || []).map(function (m, i) { return m && R.T[i].parc ? R.T[i].rot + ' = ' + lerMedida(m) : m ? lerMedida(m) + (R.T.length > 1 || R.T[i].dia || R.T[i].rot ? ' ' + porVez(R.T, i) : '') : ''; }).filter(Boolean).join('; '), o = (l.m || []).map(function (m) { return m && (/jato|inala/.test(m.nome) || l.p.um || e.rct) && m.obs; }).filter(Boolean)[0]; if (s && o) s += ' (' + o + ')'; if (s) L.push(((R.prontos.length || e.asp) && /^inj/.test(l.p.k) ? 'Aspirar de ' : '') + l.p.n + (e.asp ? ', antes de diluir' : '') + (e.puro && /^inj/.test(l.p.k) ? ', pura' : '') + ': ' + s); });
      }
      if (e.um && R.semq.length && !R.linhas.length) L.push('Nenhum comprimido inteiro dá esta dose.');
      if (quandoTexto(e)) L.push('Intervalo: ' + quandoTexto(e));
      if (nebula(e) && D.hora) L.push('Nebulização contínua; não vai na veia.');
      if (administracao(R)) L.push('Administração: ' + administracao(R));
      if (e.ref) L.push('Dose máxima: ' + maximo(e));
      if (e.vp) L.push('Volume calculado para: ' + e.vp);
      if (e.tx) L.push(textoRot(e) + ': ' + e.tx);
      if (R.tmin) R.prontos.forEach(function (y) { L.push('Velocidade máxima na bomba, solução a ' + n(y.x.c) + ' ' + y.x.u + '/mL: ' + n(bombaMax(R, y)) + ' mL/h'); });
    });
    return L;
  }
  function viaFicha(id) {
    var f = ficha(id), v = []; if (!f) return '';
    f.e.forEach(function (e) { e.via.forEach(function (x) { if (v.indexOf(x) < 0) v.push(x); }); });
    return v.length ? vias(v) : '';
  }
  /* Só as vias dos esquemas que valem para este peso e esta idade; sem esquema para eles, as vias da ficha. */
  function viaPaciente(r, peso, idade, crit) {
    var A = analisar(r, peso, idade, crit), v = [];
    if (A) A.sim.map(function (x) { return x.R.e; }).concat(A.falta).forEach(function (e) { e.via.forEach(function (y) { if (v.indexOf(y) < 0) v.push(y); }); });
    return v.length ? vias(v) : viaFicha(r.i);
  }
  function resumoLista(id) {
    var f = ficha(id); if (!f) return '';
    if (!f.e.length) return 'sem conta automática, ver ficha';
    // Com mais de um esquema, a lista diz de quem é a dose mostrada (a do recém-nascido não pode parecer geral).
    return (f.e.length > 1 && f.e[0].r ? f.e[0].r + ': ' : '') + formula(f.e[0]) + (f.e.length > 1 ? ' e mais ' + (f.e.length - 1) + (f.e.length > 2 ? ' esquemas' : ' esquema') : '');
  }
  function etiqueta(r) {
    var f = ficha(r.i), t = {}; if (!f) return '';
    f.e.forEach(function (e) { (e.p || []).forEach(function (j) { var p = (DADOS.meds[r.pa] || [])[j]; if (!p) return; t[/^(topica|oftalmica|otica|vaginal)$/.test(p.k) && !dosavel(e.u) ? 'uso local' : e.u === '%' ? '%' : p.por === 'mL' || p.rec || e.u === 'mL' ? 'mL' : p.por === 'jato' ? 'jato' : p.por === 'gota' ? 'gotas' : nomeUnidade(p)] = 1; }); });
    var o = ['mL', 'gotas', 'comprimido', 'cápsula'], g = function (x) { var i = o.indexOf(x); return i < 0 ? 9 : i; };
    var k = Object.keys(t).sort(function (a, b) { return g(a) - g(b); });
    return k.slice(0, 2).join(' · ');
  }
  function idadeServe(id, m) { var f = ficha(id); return !!f && f.e.some(function (e) { return e.id && serve({id:e.id, amb:e.amb}, null, m) !== 0; }); }

  raiz.BIBLIOTECA_VOLUME = {versao:'2026-12-24', dados:DADOS, ficha:ficha, analisar:analisar, resolver:resolver, dose:dose, medir:medir, concentracao:concentracao, conv:conv, superficie:superficie, tempoMinimo:tempoMinimo, volumeAlto:volumeAlto, manutencao:manutencao, pendentes:pendentes, duvida:duvida, serve:serve, serveCrit:serveCrit, opcoesCrit:opcoesCrit, dosavel:dosavel, html:html, texto:texto, via:viaFicha, viaPaciente:viaPaciente, resumoLista:resumoLista, etiqueta:etiqueta, idadeServe:idadeServe, formula:formula, n:n};
})(typeof window !== 'undefined' ? window : globalThis);
