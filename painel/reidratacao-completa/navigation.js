(function () {
  'use strict';
  const buttons = [...document.querySelectorAll('[data-tab]')];
  const panels = [...document.querySelectorAll('.tab-view')];
  const sidebar = document.getElementById('sidebar');
  const menu = document.getElementById('menu-toggle');
  const shade = document.getElementById('mobile-shade');
  const status = document.getElementById('action-status');
  let active = 0;
  let statusTimer;

  function menuOpen(open) {
    sidebar.classList.toggle('is-open', open);
    sidebar.inert = window.matchMedia('(max-width: 850px)').matches && !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar navegação' : 'Abrir navegação');
    shade.hidden = !open;
  }

  function notify(message) {
    clearTimeout(statusTimer);
    status.textContent = message;
    status.hidden = false;
    statusTimer = setTimeout(() => { status.hidden = true; }, 4500);
  }

  function activate(index, options = {}) {
    if (index < 0 || index >= buttons.length) return;
    active = index;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === active));
      button.tabIndex = i === active ? 0 : -1;
      panels[i].hidden = i !== active;
    });
    const count = String(active + 1).padStart(2, '0');
    document.getElementById('tab-counter').textContent = count + ' de 13';
    document.getElementById('mobile-section-label').textContent = count + ' / 13 · ' + buttons[active].lastElementChild.textContent;
    document.getElementById('previous-tab').disabled = active === 0;
    document.getElementById('next-tab').disabled = active === buttons.length - 1;
    if (options.history !== false) history.replaceState(null, '', '#' + buttons[active].dataset.tab);
    if (!options.keepMenu) menuOpen(false);
    if (options.focus) panels[active].focus({ preventScroll: true });
    if (options.scroll !== false) document.getElementById('context-bar').scrollIntoView({ behavior: 'auto', block: 'start' });
  }

  function resolveHash(hash) {
    let id;
    try { id = decodeURIComponent(hash.replace(/^#/, '')); }
    catch { return -1; }
    let index = buttons.findIndex(button => button.dataset.tab === id);
    if (index < 0) index = panels.findIndex(panel => panel.id === id || panel.querySelector('[id="' + id.replace(/[^a-zA-Z0-9_-]/g, '') + '"]'));
    return index;
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => activate(index, { focus: true }));
    button.addEventListener('keydown', event => {
      let next = index;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % buttons.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + buttons.length) % buttons.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = buttons.length - 1;
      else return;
      event.preventDefault();
      activate(next, { scroll: false, keepMenu: true });
      buttons[next].focus();
    });
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains('skip-link')) return;
    const hash = link.getAttribute('href');
    const index = resolveHash(hash);
    if (index < 0) return;
    event.preventDefault();
    activate(index, { focus: true });
    const target = document.getElementById(hash.substring(1));
    if (target && !target.classList.contains('tab-view')) {
      let parent = target.parentElement; while (parent) { if (parent.tagName === 'DETAILS') parent.open = true; parent = parent.parentElement; }
      target.scrollIntoView({ block: 'center', behavior: 'auto' });
      if (target.matches('input,select,button')) target.focus({preventScroll:true});
    }
  });
  window.addEventListener('hashchange', () => {
    const index = resolveHash(location.hash);
    if (index >= 0) activate(index, { history: false, focus: true });
  });
  document.getElementById('previous-tab').addEventListener('click', () => activate(active - 1, { focus: true }));
  document.getElementById('next-tab').addEventListener('click', () => activate(active + 1, { focus: true }));
  menu.addEventListener('click', () => menuOpen(menu.getAttribute('aria-expanded') !== 'true'));
  shade.addEventListener('click', () => menuOpen(false));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') menuOpen(false); });
  window.matchMedia('(max-width: 850px)').addEventListener('change', () => menuOpen(false));

  function context() {
    const weight = document.getElementById('patient-weight').value.trim();
    const age = document.getElementById('patient-age').value.trim();
    const unit = document.getElementById('patient-age-unit').value;
    const parsedAge = window.Hydration?.parseAge?.(age, unit);
    const ageText = parsedAge?.valid ? parsedAge.label : unit === 'complete' ? 'idade completa inválida' : age + ' ' + (unit === 'years' ? 'anos' : 'meses');
    document.getElementById('patient-context').textContent = weight && age ? weight + ' kg · ' + ageText : 'Nenhum paciente informado';
    const plan = document.getElementById('patient-plan');
    const val = id => document.getElementById('patient-' + id)?.value;
    const shock = val('current-shock') === 'yes';
    const alarm = val('conscious') === 'lethargic' || val('thirst') === 'poor' ||
      val('perfusion') === 'abnormal' || ['delayed','veryDelayed'].includes(val('crt'));
    const special = val('special') === 'yes' || val('renal') === 'abnormal' ||
      (parsedAge?.valid && parsedAge.ageMonths < 1);
    const weightWarning=weight&&parsedAge?.valid&&window.Hydration?.patientWeightIssue?.(Number(weight.replace(',','.')),parsedAge.ageMonths);
    const notice = shock ? 'Suspeita de choque: estabilizar e reavaliar agora. Não aguardar preenchimento ou exames.'
      : alarm ? 'Sinal de alarme: avaliação imediata antes de prosseguir.'
      : special ? 'Condição especial: avaliar protocolo próprio; não usar esquema geral automaticamente.' : weightWarning ? 'Confira o peso em kg e a idade. Cálculos do paciente suspensos.' : '';
    document.getElementById('context-bar').setAttribute('data-attention', notice ? 'yes' : 'no');
    document.getElementById('protocol-context').textContent = notice || (weight && age
      ? (plan.value ? plan.options[plan.selectedIndex].text : 'Escolha o protocolo conforme avaliação clínica.')
      : 'Preencha os dados para calcular; consulte todo o guia livremente.');
  }
  document.querySelectorAll('#patient-data input, #patient-data select').forEach(el => {
    el.addEventListener('input', context);
    el.addEventListener('change', context);
  });
  window.addEventListener('hydration:updated', context);
  document.getElementById('copy-patient').addEventListener('click', async () => {
    const text = window.HydrationUI?.getPlanText?.() || '';
    if (!text) { notify('Complete os dados pertinentes ao plano antes de copiar.'); return; }
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        notify('Plano atual copiado.');
        return;
      } catch { /* Some browsers expose Clipboard API but deny the write. */ }
    }
    if (window.HydrationUI?.getPlanText?.() !== text) return;
    const field = document.createElement('textarea');
    field.value = text;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    let copied = false;
    try {
      field.select();
      copied = document.execCommand('copy');
    } catch { /* Manual selection stays available when both mechanisms fail. */ }
    finally { field.remove(); }
    if (copied) {
      notify('Plano atual copiado.');
      return;
    }
    const result = document.getElementById('patient-plan-summary');
    const selection = window.getSelection();
    if (result && selection) {
      const range = document.createRange();
      range.selectNodeContents(result);
      selection.removeAllRanges();
      selection.addRange(range);
      notify('Use o comando Copiar do navegador no resultado selecionado.');
    } else {
      notify('Selecione o resultado do paciente e use o comando Copiar do navegador.');
    }
  });
  document.getElementById('reset-patient').addEventListener('click', () => {
    document.querySelectorAll('#patient-data input').forEach(el => { el.value = ''; });
    document.querySelectorAll('#patient-data select').forEach(el => { el.selectedIndex = 0; });
    document.getElementById('patient-method').value = '421';
    window.HydrationUI?.render?.();
    document.getElementById('patient-weight').dispatchEvent(new Event('input', { bubbles: true }));
    context();
    activate(0, { scroll: false });
    document.getElementById('patient-age').focus();
    notify('Novo atendimento: todos os dados do paciente foram limpos.');
  });
  document.getElementById('print-guide').addEventListener('click', () => {
    document.body.classList.remove('patient-print');
    document.body.classList.add('guide-print');
    window.print();
  });
  window.addEventListener('afterprint', () => document.body.classList.remove('guide-print', 'patient-print'));

  // The companion calculator is loaded from the same site; patient data never
  // appear in URLs, requests, cookies or local storage.
  const sn = document.getElementById('sintomaticos-sn');
  if (sn) sn.addEventListener('toggle', async () => {
    const frame = sn.querySelector('iframe');
    if (!sn.open || frame.dataset.loaded) return;
    frame.dataset.loaded = 'true';
    try {
      const response = await fetch(frame.dataset.src);
      if (!response.ok) throw new Error('Calculator unavailable');
      frame.srcdoc = await response.text();
    } catch {
      delete frame.dataset.loaded;
      frame.srcdoc = '<p>Não foi possível carregar a calculadora. Use o link de tela inteira abaixo.</p>';
    }
  });
  document.querySelectorAll('.table-scroll').forEach(el => { el.tabIndex = 0; el.setAttribute('aria-label', 'Tabela clínica; role horizontalmente se necessário'); });
  context();
  const initial = resolveHash(location.hash);
  activate(initial >= 0 ? initial : 0, { history: false, scroll: false });
})();
