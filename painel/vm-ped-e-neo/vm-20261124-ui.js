import {catalog, calculate} from './vm-20261124-vent.js?v=20261124-v3';
// Alertas de dose só na tela: linha "Alertas" do /ivac-aparencia.js (nunca entram em cópia, impressão ou receita).
const ivacAvisos=(()=>{const ativos=new Map(),pend=new Map();
 const reg=(A,id,nivel,texto,item)=>A.aviso({id,nivel,texto,item})||(nivel!=='teto'&&nivel!=='critico'&&nivel!=='offlabel'?A.aviso({id,nivel:'teto',texto,item}):null);
 const aplicar=(chave,lista,item='')=>{const A=globalThis.__ivacAparencia;if(!A?.aviso){if(lista&&lista.length)pend.set(chave,[lista,item]);else pend.delete(chave);return;}
  for(const id of ativos.get(chave)||[])A.limparAviso?.(id);ativos.delete(chave);const ids=[];
  (lista||[]).forEach((a,i)=>{const id=reg(A,chave+'#'+i,String(a.nivel||'aviso'),a.texto,item);if(id)ids.push(id);});if(ids.length)ativos.set(chave,ids);};
 aplicar.limpar=(prefixo='')=>{for(const k of new Set([...ativos.keys(),...pend.keys()]))if(k.startsWith(prefixo))aplicar(k,[]);};
 globalThis.addEventListener?.('load',()=>{for(const [k,[l,i]] of [...pend])aplicar(k,l,i);pend.clear();});
 return aplicar;})();


let serial = 0;
const decimal = new Intl.NumberFormat('pt-BR', {maximumSignificantDigits: 10});
const text = (value) => typeof value === 'number' ? decimal.format(value) : String(value ?? '');

export function mountVentCalculators(host) {
  const doc = host.ownerDocument;
  const uid = 'vm-calc-' + (++serial);
  const make = (tag, value, className) => {
    const node = doc.createElement(tag);
    if (value !== undefined) node.textContent = value;
    if (className) node.className = className;
    return node;
  };
  const root = make('section', undefined, 'vmcalc');
  const title = make('h2', 'Calculadoras ventilatórias');
  title.id = uid + '-title';
  root.setAttribute('aria-labelledby', title.id);
  const note = make('p', 'A ferramenta calcula parâmetros a partir dos valores informados. Não sugere ajustes ventilatórios nem substitui a conferência clínica.', 'vmcalc__note');
  const select = make('select');
  select.id = uid + '-select';
  const choose = make('label', 'Escolha o cálculo');
  choose.htmlFor = select.id;
  catalog.forEach(({id, title}) => {
    const option = make('option', title);
    option.value = id;
    select.append(option);
  });
  const formula = make('p', undefined, 'vmcalc__formula');
  const form = make('form');
  form.noValidate = true;
  form.autocomplete = 'off';
  const fields = make('div', undefined, 'vmcalc__grid');
  const conditions = make('fieldset');
  const actions = make('div', undefined, 'vmcalc__actions');
  const submit = make('button', 'Calcular', 'vmcalc__primary');
  submit.type = 'submit';
  const clear = make('button', 'Limpar');
  clear.type = 'button';
  const copy = make('button', 'Copiar resultado');
  copy.type = 'button';
  const err = make('p', undefined, 'vmcalc__error');
  err.id = uid + '-error';
  err.setAttribute('role', 'alert');
  const result = make('div', undefined, 'vmcalc__result');
  result.setAttribute('role', 'status');
  const feedback = make('p', undefined, 'vmcalc__feedback');
  feedback.setAttribute('role', 'status');
  actions.append(submit, clear, copy);
  form.append(fields, conditions, actions, err, result, feedback);
  root.append(title, note, choose, select, formula, form);
  host.replaceChildren(root);

  let selected, inputs, checks, clipboardText = '', revision = 0;
  let attempted = false;
  function invalidate() {
    ++revision;
    clipboardText = '';
    copy.disabled = true;
    result.hidden = true;
    result.replaceChildren();
    ivacAvisos('vm-' + uid, []);
    err.textContent = '';
    feedback.textContent = '';
    [...inputs, ...checks].forEach(([,field]) => field.removeAttribute('aria-invalid'));
  }
  function render() {
    selected = catalog.find(({id}) => id === select.value) ?? catalog[0];
    inputs = [];
    checks = [];
    attempted = false;
    fields.replaceChildren();
    conditions.replaceChildren(make('legend', 'Condições de mensuração'));
    invalidate();
    formula.textContent = 'Fórmula: ' + selected.formula;
    selected.inputs.forEach(({id,label,unit}, i) => {
      const wrap = make('div');
      const input = make('input');
      input.type = 'text';
      input.inputMode = 'decimal';
      input.spellcheck = false;
      input.required = true;
      input.id = uid + '-value-' + i;
      input.setAttribute('aria-describedby', err.id);
      const caption = make('label', unit ? label + ' (' + unit + ')' : label);
      caption.htmlFor = input.id;
      wrap.append(caption, input);
      fields.append(wrap);
      inputs.push([id,input]);
    });
    (selected.conditions ?? []).forEach(({id,label}, i) => {
      const input = make('input');
      input.type = 'checkbox';
      input.required = false;
      input.id = uid + '-condition-' + i;
      input.setAttribute('aria-describedby', err.id);
      const caption = make('label');
      caption.className = 'vmcalc__checkbox';
      caption.htmlFor = input.id;
      caption.append(input, make('span', label));
      conditions.append(caption);
      checks.push([id,input]);
    });
    conditions.hidden = checks.length === 0;
  }
  function recalculate() {
    invalidate();
    let firstInvalid;
    for (const [, el] of inputs) {
      if (!/^[+-]?\d+(?:[.,]\d+)?$/.test(el.value.trim())) {
        el.setAttribute('aria-invalid','true');
        firstInvalid ??= el;
      }
    }
    if (firstInvalid) {
      err.textContent = 'Preencha os valores numéricos.';
      return firstInvalid;
    }
    const values = Object.fromEntries(inputs.map(([id, el]) => [id,el.value.trim()]));
    const state = Object.fromEntries(checks.map(([id, el]) => [id,el.checked]));
    const calc = calculate(selected.id, values, state);
    if (!calc.ok) {
      err.textContent = text(calc.error) || 'Não foi possível calcular com estes valores.';
      return null;
    }
    const displayed = calc.display ?? [text(calc.value), text(calc.unit || selected.unit)].filter(Boolean).join(' ');
    const lines = [selected.title + ': ' + displayed, formula.textContent];
    result.append(make('strong', displayed));
    for (const [label, data] of [['Substituição', calc.substituted], ['Conferência reversa', calc.reverse], ['Atenção', calc.notice]]) {
      if (data !== undefined && data !== null && data !== '') {
        const detail = label + ': ' + text(data);
        result.append(make('p', detail));
        lines.push(detail);
      }
    }
    // Alertas só na tela: fora de clipboardText e da impressão.
    for (const a of calc.alertas ?? []) { const p = make('p', a.texto); p.className = 'alerta-dose'; p.setAttribute('data-ivac-alerta',''); result.append(p); }
    ivacAvisos('vm-' + uid, calc.alertas ?? [], selected.title);
    clipboardText = lines.join('\n');
    result.hidden = false;
    copy.disabled = false;
    return null;
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    attempted = true;
    recalculate()?.focus();
  });
  form.addEventListener('input', () => {
    if (attempted) recalculate();
    else invalidate();
  });
  select.addEventListener('change', render);
  clear.addEventListener('click', () => {
    attempted = false;
    inputs.forEach(([,el]) => {el.value = '';});
    checks.forEach(([,el]) => {el.checked = false;});
    invalidate();
    inputs[0]?.[1].focus();
  });
  copy.addEventListener('click', async () => {
    if (!clipboardText || copy.disabled) return;
    const version = revision;
    try {
      await doc.defaultView.navigator.clipboard.writeText(clipboardText);
      if (version === revision) feedback.textContent = 'Resultado copiado.';
    } catch {
      if (version === revision) feedback.textContent = 'Área de transferência indisponível. Selecione o resultado para copiá-lo manualmente.';
    }
  });
  render();
  return {unmount: () => root.remove()};
}
