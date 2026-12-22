/* Novo Tema • cores de interface com luminância relativa preservada. */
/* Paletas derivadas de codex-palette-vscode, Copyright (c) 2026 smallyu, MIT. Licença completa: /tema-licenca.txt. */
(() => {
  'use strict';
  const key = 'ivac.novo-tema.v1';
  if (window.__ivacPalette) return;
  // Nome, cor principal, superfícies, ações e destaques. IDs antigos preservados.
  const tones = [
    ['Original',null],
    ['Rubi','#ec2039'], ['Azul','#1661f4'], ['Esmeralda','#009554'],
    ['Violeta','#8536ed'], ['Cobre','#e9630b'], ['Turquesa','#009990'], ['Rosa','#df227b'],
    ['Índigo','#4c47da'], ['Oliva','#7c9224'], ['Ameixa','#b42bc7'], ['Petróleo','#007ca3'],
    ['Grafite','#777777'], ['Âmbar','#da9600'],
    ['Confete','#5025B0','#00585B','#99104E','#DAF5F0'],
    ['Tropical','#007e73','#db5638','#743abb','#e69313'],
    ['Pop','#dc1970','#5c35df','#0383b5','#f57315'],
    ['Festival','#004eb1','#eb780d','#cf218c','#008d69'],
    ['Marinho','#263e62','#405e78','#007b89','#3c5599'],
    ['Bosque','#164d48','#53754d','#008272','#756238'],
    ['Ardósia','#505871','#737e8a','#44597c','#725280']
  ];
  // Paletas da interface adaptadas de codex-palette-vscode (MIT; ver atribuição).
  // As preferências afetam apenas cores. Identificadores antigos ficam intactos.
  const appearance=[["chatgpt","ChatGPT · claro","light","#006fd5","#ffffff","#0d0d0d"],["chatgpt","ChatGPT · escuro","dark","#339cff","#212121","#ececec"],["Absolutely","Absolutely · claro","light","#c27759","#f9f9f7","#2d2d2b"],["Absolutely","Absolutely · escuro","dark","#cc7d5e","#2d2d2b","#f9f9f7"],["Ayu","Ayu · escuro","dark","#e6b450","#10141c","#bfbdb6"],["Catppuccin","Catppuccin Latte","light","#8839ef","#eff1f5","#4c4f69"],["Catppuccin","Catppuccin Mocha","dark","#cba6f7","#1e1e2e","#cdd6f4"],["Codex","Codex Palette · claro","light","#0169cc","#ffffff","#0d0d0d"],["Codex","Codex Palette · escuro","dark","#0169cc","#111111","#fcfcfc"],["Dracula","Dracula","dark","#737583","#282A36","#F8F8F2"],["Everforest","Everforest · claro","light","#7d974c","#fdf6e3","#5c6a72"],["Everforest","Everforest · escuro","dark","#a7c080","#2d353b","#d3c6aa"],["GitHub","GitHub · claro","light","#1f883d","#ffffff","#1f2328"],["GitHub","GitHub · escuro","dark","#238636","#0d1117","#e6edf3"],["Gruvbox","Gruvbox · claro","light","#458588","#fbf1c7","#3c3836"],["Gruvbox","Gruvbox · escuro","dark","#458588","#282828","#ebdbb2"],["Linear","Linear · claro","light","#5e6ad2","#f7f8fa","#2a3140"],["Linear","Linear · escuro","dark","#606acc","#17181d","#e6e9ef"],["Lobster","Lobster · escuro","dark","#ff5c5c","#111827","#e4e4e7"],["Material","Material · escuro","dark","#717171","#212121","#EEFFFF"],["Matrix","Matrix · escuro","dark","#1eff5a","#040805","#b8ffca"],["Monokai","Monokai","dark","#75715E","#272822","#f8f8f2"],["Night Owl","Night Owl","dark","#7e57c2","#011627","#d6deeb"],["Nord","Nord","dark","#88c0d0","#2e3440","#d8dee9"],["Notion","Notion · claro","light","#3183d8","#ffffff","#37352f"],["Notion","Notion · escuro","dark","#3183d8","#191919","#d9d9d8"],["One","One · claro","light","#5871EF","#FAFAFA","#383A42"],["One","One · escuro","dark","#70757f","#282c34","#abb2bf"],["Oscurange","Oscurange","dark","#F9B98C","#0B0B0F","#E6E6E6"],["Proof","Proof · claro","light","#3d755d","#f5f3ed","#2f312d"],["Raycast","Raycast · claro","light","#f25e5e","#FFFFFF","#000000"],["Raycast","Raycast · escuro","dark","#ff6363","#141414","#FFFFFF"],["Rose Pine","Rose Pine · claro","light","#c27571","#faf4ed","#575279"],["Rose Pine","Rose Pine · escuro","dark","#ea9a97","#232136","#e0def4"],["Sentry","Sentry · escuro","dark","#775ef6","#2d2935","#e6dff9"],["Solarized","Solarized · claro","light","#9b8d4e","#FDF6E3","#5b6f76"],["Solarized","Solarized · escuro","dark","#2AA198","#002B36","#839496"],["Temple","Temple · escuro","dark","#e4f222","#02120c","#c7e6da"],["Tokyo Night","Tokyo Night","dark","#506aaa","#1a1b26","#a9b1d6"],["Vercel","Vercel · claro","light","#006aff","#ffffff","#171717"],["Vercel","Vercel · escuro","dark","#006efe","#000000","#ededed"],["VS Code Plus","VS Code Plus · claro","light","#0969da","#FFFFFF","#000000"],["VS Code Plus","VS Code Plus · escuro","dark","#58a6ff","#1E1E1E","#D4D4D4"],["Xcode","Xcode · claro","light","#0e0eff","#ffffff","#000000"],["Xcode","Xcode · escuro","dark","#5482ff","#1f1f24","#ffffff"]];
  const startId=tones.length;
  for(const [,label,,accent] of appearance) tones.push([label,accent]);
  const appearanceKey=key+'.appearance.v1';
  const colorFields=['accent','bg','fg'];
  const hexColor=/^#[0-9a-f]{6}$/i;
  const media=matchMedia('(prefers-color-scheme: dark)');
  const mediaContrast=matchMedia('(prefers-contrast: more)');
  const readAppearance=()=>{try{
    const a=JSON.parse(localStorage.getItem(appearanceKey)||'{}');
    return {mode:['system','light','dark','preset'].includes(a?.mode)?a.mode:'preset',
      high:['system','on','off'].includes(a?.high)?a.high:'system',
      colors:Object.fromEntries(colorFields.filter(k=>hexColor.test(a?.colors?.[k])).map(k=>[k,a.colors[k]]))};
  }catch{return {mode:'preset',high:'system',colors:{}}}};
  let appearanceSettings=readAppearance(), editor;
  const choice=n=>appearance[n%100-startId];
  const classic=[2,3,6,8,9,11,12,18,19,20], playful=[1,4,5,7,10,13,14,15,16,17];
  const preferenceKey=key+'.mode';
  let preference=0, options, panel, control, caption;
  const linear = v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4);
  const srgb = v => v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1/2.4) - .055;
  const luminance = ([r,g,b]) => .2126*r + .7152*g + .0722*b;
  const lightOf=rgb=>luminance(rgb.slice(0,3).map(v=>linear(v/255)));
  const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  const highContrast=()=>appearanceSettings.high==='on'||appearanceSettings.high==='system'&&mediaContrast.matches;
  function appearanceColors(n){
    const a=choice(n);if(!a)return null;
    const mode=scheme(n);
    const alt=a[2]===mode?a:appearance.find(x=>x[0]===a[0]&&x[2]===mode) ??
      appearance.find(x=>x[0]==='chatgpt'&&x[2]===mode);
    const [, , ,accent,bg,fg]=alt;
    const c={accent,bg,fg,...appearanceSettings.colors};
    if(highContrast()){if(!appearanceSettings.colors.bg)c.bg=mode==='dark'?'#000000':'#ffffff';if(!appearanceSettings.colors.fg)c.fg=mode==='dark'?'#ffffff':'#000000'}
    return c;
  }

  function recolor(rgb, main, reverse=false, saturation=1) {
    if (!main) return rgb;
    const source = luminance(rgb.map(n => linear(n/255)));
    // Inverter (Y + .05) preserva a razão de contraste entre cores opacas.
    const y = reverse ? .0525 / (source + .05) - .05 : source;
    if (y < .00001) return [0,0,0];
    if (y > .99999) return [255,255,255];
    const tint = main.map(n => linear(n / 255));
    const d = tint.map(n => n - luminance(tint));
    // Todos os pontos da reta têm a mesma luminância. Limite pelo gamut sRGB.
    const limit = Math.min(...d.map(n => n > 1e-8 ? (1-y)/n : n < -1e-8 ? -y/n : Infinity));
    const strength = saturation * Math.min(.97, .62 + (Math.max(...rgb)-Math.min(...rgb)) / 260);
    return d.map(n => +(255 * srgb(Math.max(0, Math.min(1, y + (isFinite(limit) ? n*limit*strength : 0))))).toFixed(3));
  }
  const unpack = hex => hex.slice(1).match(/../g).map(s => parseInt(s,16));
  const palette = tones.map(([,hex]) => hex && unpack(hex));
  const accents=tones.map(row=>row.slice(1).map(hex=>hex && unpack(hex)));
  function chooseTint(hue,role) {
    const row=accents[hue];
    return row[role===5||role===7?1:role===6?2:role] || row[0];
  }
  const confete={
    light:{"accent":"#99104E","background":"#F6F5FF","border":"#B4AFD4","foreground":"#150F2B","foregroundMuted":"#39324F","primary":"#5025B0","primaryForeground":"#FFFFFF","secondary":"#00585B","secondaryForeground":"#FFFFFF","surface":"#FFFFFF","surfaceMuted":"#DAF5F0"},
    dark:{background:'#130F23',surface:'#211B35',surfaceMuted:'#103738',foreground:'#FCFAFF',foregroundMuted:'#D7D2E7',primary:'#CAB7FF',secondary:'#72E4DB',accent:'#FFA3CE',primaryForeground:'#150F2B',secondaryForeground:'#150F2B',border:'#665F80'}
  };
  function confeteColor(rgb,role,reverse,mode) {
    const y0=luminance(rgb.map(v=>linear(v/255)));
    const y=reverse?.0525/(y0+.05)-.05:y0;
    const light=mode==='light';
    const c=confete[mode];
    const surface=light?y>.72:y<.025;
    const foreground=light?y<.032:y>.65;
    if(surface) {
      if(role===4)return unpack(c.background);
      if(role===1 && (light?y<.94:y>.013))return unpack(c.surfaceMuted);
      if(role===3)return unpack(c.border);
      if(role===2)return unpack(c.primaryForeground);
      if(role===5||role===6)return unpack(c.secondaryForeground);
      return unpack((light?y>=.975:y>.007)?c.surface:c.background);
    }
    if(foreground) {
      if(role===2)return unpack(c.primary);
      if(role===5)return unpack(c.secondary);
      if(role===6)return unpack(c.accent);
      return unpack(c.foreground);
    }
    if(light?y<.205:y>.202) {
      if(role===2)return unpack(c.primary);
      if(role===5)return unpack(c.secondary);
      if(role===6||role===3)return unpack(c.accent);
      if(role===1||role===7)return unpack(c.foregroundMuted);
      return unpack((light?y<.06:y>.55)?c.foreground:c.foregroundMuted);
    }
    if(role===3)return unpack(c.border);
    return recolor(rgb,unpack(role===1||role===5?c.secondary:role===6?c.accent:c.primary),reverse,.65);
  }
  function roleOf(property,selector) {
    if (/^--/.test(property)) selector='';
    const tag=property+' '+selector;
    if (/^--(?:bg|background|page|canvas|body)$/.test(property)||/^(?:html|body|:root)$/.test(selector)&&/background/.test(property))return 4;
    if (/secondary|teal|turq|mint|cyan|aqua|brand-2|accent-2|accent2/.test(tag))return 5;
    if (/accent|pink|rose|magenta|chip|eyebrow|kicker|badge|highlight/.test(tag))return 6;
    if (/muted|subtle|caption|secondary-text|dim/.test(tag))return 7;
    if (/accent|action|btn|button|primary|brand|link|cta|focus|active|selected|\ba\b|:hover/i.test(tag)) return 2;
    if (/border|outline|line|badge|pill|chip|tag|kicker|eyebrow|stripe|decoration|icon|secondary|h[23]\b/i.test(tag)) return 3;
    if (/panel|soft|surface|layer|card|section|sidebar|toolbar|nav|header|input|select|dialog|table|tint|paper|muted|well|box/i.test(tag)) return 1;
    return 0;
  }
  const semantic = /(?:^|[^a-z])(?:alerts?|alertas?|aviso|warn(?:ing)?|danger|dangerous|destructive|err(?:or|o)?s?|bad|invalid|sucesso|success|positive|negative|ok|emergency|emergencia|urgente|status|risco|risk|gravidade|grave|critical|critico|caution|contraindic\w*|red-flag|stop|print|imprimir|pdf|triage|triagem|sever\w*|severity|validation|attention|atencao|toast|alarme|unsafe|blocked|bloqueio|falha|falhou|fail|alertdialog|doses?-limit)(?:[^a-z]|$)/i;
  const paint = /(?:^--|color|background|border|shadow|outline|decoration|^fill$|^stroke$|^caret|^accent|column-rule)/i;
  const literal = /url\((?:[^()"']+|"[^"]*"|'[^']*')*\)|#[\da-f]{3,8}\b|(?:rgba?|hsla?|hwb|oklch|oklab|lch|lab|color)\([^()]*\)|(?<![-\w])(?:white|black|gr[ae]y|silver|navy|blue|teal|purple|indigo|slategr[ae]y|darkgr[ae]y|lightgr[ae]y|whitesmoke|gainsboro|ivory|steelblue|royalblue|turquoise|violet|rebeccapurple|coral|maroon|cyan|aqua|pink|magenta)(?![-\w])/gi;
  const swatches = new Map(), cache = new Map(), saved = new WeakMap();
  let context, current = 0, deck = [], modeSheet, frame = false, host, button, feedback;
  const savedMode = () => { try {return Number(localStorage.getItem(key)) || 0} catch {return 0} };
  const valid = n => Number.isInteger(n) && (n===0 || (n>0 && n<300 && n%100>0 && n%100<tones.length));
  const scheme = n => {
    const a=choice(n);
    if(a){
      const m=appearanceSettings.mode;
      return m==='system'?(media.matches?'dark':'light'):m==='preset'?a[2]:m;
    }
    return n>=200?'dark':n>=100?'light':'';
  };
  function shuffle(items) {
    const values=items.slice();
    for(let i=values.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [values[i],values[j]]=[values[j],values[i]];
    }
    return values;
  }
  function draw(last) {
    if (!deck.length) {
      const fun=shuffle(playful), pro=shuffle(classic);
      const funFirst=last ? classic.includes(last%100) : Math.random()<.5;
      const next=[];
      for(let i=0;i<fun.length;i++) {
        const pair=funFirst?[fun[i],pro[i]]:[pro[i],fun[i]];
        const mode=Math.random()<.5 ? 100 : 200;
        deck.push(pair[0]+mode,pair[1]+300-mode);
        next.push(pair[0]+300-mode,pair[1]+mode);
      }
      deck.push(...next);
    }
    const n=deck.shift();
    return preference ? preference+n%100 : n;
  }
  function decode(token) {
    if (cache.has(token)) return cache.get(token);
    if (/^url|var\(|currentcolor/i.test(token) || !CSS.supports('color',token)) return null;
    let rgba;
    if (token[0] === '#') {
      const s = token.length <= 5 ? '#' + [...token.slice(1)].map(x=>x+x).join('') : token;
      rgba = unpack(s);
      rgba[3] = (rgba[3] ?? 255) / 255;
    } else if (/^rgba?\([\d\s,./]+\)$/i.test(token)) {
      rgba = token.match(/[\d.]+/g).map(Number);
      rgba[3] ??= 1;
    } else {
      if (!context) {
        const c = document.createElement('canvas'); c.width = c.height = 1;
        context = c.getContext('2d',{willReadFrequently:true});
      }
      if (!context) return null;
      context.clearRect(0,0,1,1); context.fillStyle = token; context.fillRect(0,0,1,1);
      rgba = [...context.getImageData(0,0,1,1).data]; rgba[3] /= 255;
    }
    const value = rgba[3] ? rgba : null;
    cache.set(token, value);
    return value;
  }
  function variable(token,guarded,role,property) {
    const rgba = decode(token);
    if (!rgba) return token;
    const [r,g,b] = rgba;
    const protect=guarded || (r>145 && r>b*1.75 && r>=g*1.05 && (g<95 || g>130));
    const kind=property==='color'?'text':/^background(?:-color)?$/.test(property)?'background':'';
    const id = (protect?'!':role+':') + kind + '/' + rgba.join('/');
    if (!swatches.has(id)) swatches.set(id, {name:'--ivac-color-'+swatches.size,rgba,protect,role,kind});
    return 'var(' + swatches.get(id).name + ',' + token + ')';
  }
  function styleColors(style,guarded=false,selector='') {
    if (!style) return;
    let map = saved.get(style);
    if (!map) saved.set(style,map=new Map());
    for (const prop of Array.from(style)) {
      if (!paint.test(prop) || /shadow/i.test(prop)) continue;
      const value = style.getPropertyValue(prop);
      if (!value || value.includes('--ivac-color-') || map.get(prop)===value) continue;
      const role=roleOf(prop,selector);
      let step=0;
      const next = value.replace(literal,t=>variable(t,guarded || semantic.test(prop),step++ ? (role+step-1)%4 : role,prop));
      if (next !== value) {
        const priority = style.getPropertyPriority(prop);
        style.setProperty(prop,next,priority);
        map.set(prop,style.getPropertyValue(prop));
      }
    }
  }
  const visited = new WeakSet();
  function scanRules(source) {
    if (!source || source===modeSheet || visited.has(source)) return;
    let rules;
    try {rules=source.cssRules} catch {return}
    if (!rules || !rules.length) return;
    visited.add(source);
    for (const rule of rules) {
      if (/\bprint\b/.test(rule.media?.mediaText || '')) continue;
      if (source.href?.includes('/painel-anvisa/painel.css') &&
          (rule.selectorText==='[data-project]' || rule.selectorText==='.caption')) continue;
      if (rule.style && (rule.selectorText || rule.keyText)) styleColors(rule.style,semantic.test(rule.selectorText||''),rule.selectorText||'');
      if (rule.styleSheet) scanRules(rule.styleSheet);
      if (rule.cssRules) scanRules(rule);
    }
  }
  const skip = '[role="alert"],[role="alertdialog"],.alert,.warning,.danger,.error,.success,.critical,.print-only,.status,.risco,[data-severity],.pdf,svg,img,canvas,video,iframe';
  function inline(el) {
    if (el===host || el.closest('svg,img,canvas,video,iframe,.print-only,.pdf')) return;
    styleColors(el.style,!!el.closest(skip)||semantic.test(el.id+' '+el.className),el.tagName+' '+el.className);
  }
  function scan(root) {
    if (root.nodeType===1 && root.hasAttribute('style')) inline(root);
    if (root.matches?.('style,link[rel="stylesheet"]')) scanRules(root.sheet);
    for (const el of root.querySelectorAll('style,link[rel="stylesheet"],[style]')) {
      if (el.sheet) scanRules(el.sheet);
      else if (el.style?.length) inline(el);
    }
  }
  let base, surfaces;
  function inspect() {
    const body=getComputedStyle(document.body);
    const bg=[body,getComputedStyle(document.documentElement)].map(x=>decode(x.backgroundColor)).find(c=>c && c[3]>.4);
    const dark=rgb=>luminance(rgb.slice(0,3).map(n=>linear(n/255))) < .18;
    base=(bg ? dark(bg) : !dark(decode(body.color)||[0,0,0])) ? 'dark' : 'light';
    if(document.querySelector('form#caseForm')) base='light';
    surfaces=[];
    for(const [el,selector] of [[document.documentElement,':root'],[document.body,'html body'],[document.querySelector('.app-shell'),'html body .app-shell']]) {
      if(!el) continue;
      for(const pseudo of ['', '::before', '::after']) {
        if(getComputedStyle(el,pseudo||null).backgroundImage.includes('url(')) surfaces.push(selector+pseudo);
      }
    }
  }
  let visualDesignPalette=null;
  const themeActive=()=>Boolean(current||visualDesignPalette);
  const paintedChoice=()=>current || (visualDesignPalette?.mode==="dark"?202:102);
  const displayColors=()=>current?appearanceColors(current):visualDesignPalette;
  function refresh() {
    let vars = '', images = '';
    const mode=(current?scheme(current):visualDesignPalette?.mode)||base, reverse=mode!==base;
    if (themeActive()) {
      vars='color-scheme:'+mode+'!important;';
      const hue=paintedChoice()%100;
      const depth=classic.includes(hue) ? .58 : 1;
      const themed=displayColors();
      for (const {name,rgba,protect,role,kind} of swatches.values()) {
        const original=rgba.slice(0,3);
        let rgb = hue===14 && !protect ? confeteColor(original,role,reverse,mode) : protect && !reverse ? original : recolor(original,protect?original:chooseTint(hue,role),reverse,protect?1:depth);
        if(themed){
          const tint=unpack(kind==='text'?themed.fg:kind==='background'?themed.bg:themed.accent);
          if(!protect){
            rgb=recolor(original,tint,reverse,.87);
            const y=lightOf(rgb);
            if(rgba[3]>.92 && kind==='background' && (role===4 || (mode==='light'?y>.93:y<.035))) rgb=unpack(themed.bg);
            if(rgba[3]>.92 && kind==='text' && role!==2 && role!==6 && ratio(lightOf(unpack(themed.fg)),lightOf(unpack(themed.bg)))>=(highContrast()?7:4.5))rgb=unpack(themed.fg);
          }
        }
        vars += name + ':rgba(' + rgb.join(',') + ',' + rgba[3] + ');';
      }
      if(reverse && surfaces.length) {
        const light=mode==='light', v=light?243:19;
        const tint=recolor([v,v,v],palette[paintedChoice()%100]);
        images=surfaces.join(',')+'{background-blend-mode:'+(light?'screen':'multiply')+'!important;background-color:rgb('+tint.join(',')+')!important}';
      }
      if(themed)images+=':root body{background-color:'+themed.bg+'!important}';
    }
    modeSheet.replaceSync('@media screen and (forced-colors: none){:root{'+vars+'}'+images+'}');
  }
  let tracking = false;
  function start() {
    if (tracking) return;
    tracking = true;
    for (const sheet of document.styleSheets) scanRules(sheet);
    scan(document);
    new MutationObserver(changes=>{
      const before = swatches.size;
      for (const change of changes) {
        if (change.type==='attributes') inline(change.target);
        else if (change.target.tagName==='STYLE') scanRules(change.target.sheet);
        else for (const el of change.addedNodes) if (el.nodeType===1 && el!==host) scan(el);
      }
      if (swatches.size!==before) refresh();
    }).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['style'],childList:true});
    document.addEventListener('load',e=>{
      if (e.target.tagName==='LINK' && e.target.sheet) {scanRules(e.target.sheet);refresh()}
    },true);
  }
  // Reforçar a leitura sobre fundos sólidos, inclusive em estilos herdados.
  // Só tinta na tela. Fotos, ícones, sinais, impressão e contraste forçado são preservados.
  let inkSheet, observer, pending, active, touched=new Set(), tracked=new Set();
  function checkInk() {
    if (!inkSheet) {
      if (current%100!==14 && !displayColors()) return;
      inkSheet=new CSSStyleSheet();
      document.adoptedStyleSheets=[...document.adoptedStyleSheets,inkSheet];
    }
    observer?.disconnect();active?.disconnect();
    clearTimeout(pending);
    touched.forEach(el=>el.removeAttribute('data-ivac-ink'));
    touched.clear();tracked.clear();inkSheet.replaceSync('');
    if((current%100!==14 && !displayColors()) || matchMedia('(forced-colors: active)').matches)return;
    const themed=displayColors();
    const options=[...(themed?[themed.fg,themed.accent]:[]),'#150F2B','#39324F','#5025B0','#00585B','#99104E','#FCFAFF','#D7D2E7','#CAB7FF','#72E4DB','#FFA3CE','#000000','#ffffff'];
    const light=rgb=>luminance(rgb.slice(0,3).map(v=>linear(v/255)));
    const values=options.map(hex=>light(unpack(hex)));
    const contrast=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
    const choose=(value,fg)=>{
      const preferred=themed?options.map((_,i)=>i):value>.18?[2,4,3,1,0,10]:[7,9,8,6,5,11];
      let winner=preferred.at(-1),best=Infinity;
      for(const idx of preferred) {
        const ratio=contrast(value,values[idx]);
        if(ratio<(themed&&highContrast()?7:4.6))continue;
        const score=unpack(options[idx]).reduce((d,x,i)=>d+(x-fg[i])**2,0)+(ratio<7?50000:0);
        if(score<best){winner=idx;best=score}
      }
      return winner;
    };
    const rules=options.map((c,i)=>':root body [data-ivac-ink="'+i+'"]{color:'+c+'!important}').join('');
    inkSheet.replaceSync('@media screen and (forced-colors: none){'+rules+'}');
    function verify() {
      const changed=[], backgrounds=new Map();
      function background(el) {
        if(!el)return null;
        if(backgrounds.has(el))return backgrounds.get(el);
        const style=getComputedStyle(el);
        let color=null;
        if(style.backgroundImage==='none'){
          const rgb=decode(style.backgroundColor);
          if(!rgb)color=background(el.parentElement);
          else if(rgb[3]>.96)color=light(rgb);
        }
        backgrounds.set(el,color);return color;
      }
      for(const el of tracked) {
        if(!el.isConnected){tracked.delete(el);touched.delete(el);continue}
        if(el.closest(skip)||semantic.test(el.id+' '+el.className))continue;
        const bg=background(el); if(bg===null)continue;
        const fg=decode(getComputedStyle(el).color);
        if(!fg||fg[3]<.95||contrast(bg,light(fg))>=(themed&&highContrast()?7:4.6))continue;
        const idx=choose(bg,fg);
        changed.push([el,idx]);
      }
      for(const [el,idx] of changed){el.setAttribute('data-ivac-ink',idx);touched.add(el)}
    }
    const schedule=()=>{clearTimeout(pending);pending=setTimeout(verify,200)};
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting)tracked.add(entry.target);else tracked.delete(entry.target);
      }
      schedule();
    },{rootMargin:'60px'});
    const watch=root=>{
      if(root===host||!root.querySelectorAll)return;
      for(const el of [root,...root.querySelectorAll('a,button,input,select,textarea,label,summary,span,small,strong,em,p,li,h1,h2,h3,h4,h5,h6,td,th,div,b,i,dt,dd,kbd,code')]){
        if(el.matches('input,select,textarea') || [...el.childNodes].some(t=>t.nodeType===3&&t.textContent.trim()))observer.observe(el);
      }
    };
    watch(document.body);
    active=new MutationObserver(changes=>{
      for(const change of changes){
        if(change.type==='childList')for(const node of change.addedNodes)if(node.nodeType===1)watch(node);
      }
      schedule();
    });
    active.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-selected','aria-pressed']});
  }
  function apply(n) {
    if (!valid(n)) return;
    current=n;
    if (themeActive()) {
      if (!base) inspect();
      start();
    }
    refresh();
    checkInk();
    if (button) {
      const hue=n%100;
      const color = hue===14 ? unpack(confete.light.primary) : recolor([43,65,89],palette[hue]);
      const label='Tema '+tones[hue][0]+(n?' · '+((scheme(n)||base)==='light'?'claro':'escuro'):'');
      const dark=(scheme(n)||base)==='dark';
      control.style.setProperty('--accent', 'rgb('+color.join(',')+')');
      options.title='Claro ou escuro · '+(preference===100?'Claro':preference===200?'Escuro':'Aleatório');
      options.querySelector('svg').innerHTML=preference===100?sun:preference===200?moon:auto;
      panel.classList.toggle('dark',dark);
      caption.textContent=label;
      if(editor){
        editor.select.value=choice(n)?String(hue):'';
        editor.controls.disabled=!choice(n);
        editor.mode.value=appearanceSettings.mode;
        editor.high.value=appearanceSettings.high;
        const c=appearanceColors(n);
        if(c){
          for(const [k,input] of Object.entries(editor.inputs))input.value=c[k];
          const r=ratio(lightOf(unpack(c.bg)),lightOf(unpack(c.fg)));
          editor.note.textContent=r<(highContrast()?7:4.5)?'Contraste insuficiente nessas duas cores. O site ajusta o texto onde necessário.':'';
        }else editor.note.textContent='';
      }
      for (const el of panel.querySelectorAll('[data-mode]')) el.setAttribute('aria-pressed',String(+el.dataset.mode===preference));
      for (const el of panel.querySelectorAll('[data-hue]')) el.setAttribute('aria-pressed',String(+el.dataset.hue===hue));
      button.title=label+' • Shift + clique ou tecla Home para restaurar o original';
      feedback.textContent=label;
    }
    window.dispatchEvent(new CustomEvent('ivac-theme',{detail:n ? scheme(n)||base : visualDesignPalette?.mode || ''}));
    for (const f of document.querySelectorAll('iframe')) {
      try { f.contentWindow?.__ivacPalette?.set(n) } catch {}
    }
  }
  function storeTheme(n) {
    apply(n);
    try {
      localStorage.setItem(preferenceKey,String(preference));
      localStorage.setItem(key,String(n));
    } catch {}
  }
  function choose(reset) {
    if(reset) {deck=[];preference=0}
    storeTheme(reset?0:draw(current));
  }
  const sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>';
  const moon='<path d="M20.8 14.4A9 9 0 0 1 9.6 3.2a9 9 0 1 0 11.2 11.2Z"/>';
  const auto='<circle cx="12" cy="12" r="9"/><path fill="currentColor" d="M12 3a9 9 0 0 1 0 18Z"/>';
  function mount() {
    host=document.createElement('ivac-novo-tema');
    const shadow=host.attachShadow({mode:'open'});
    const sheet=new CSSStyleSheet();
    sheet.replaceSync(`
      :host{all:initial!important;display:flex!important;justify-content:flex-end!important;align-items:center!important;box-sizing:border-box!important;position:absolute!important;inset:calc(10px + env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-right,0px)) auto auto!important;z-index:81!important;width:max-content!important;line-height:1!important}
      :host([data-dock]){position:relative!important;inset:auto!important;flex:0 0 auto!important;align-self:center!important;margin-inline-start:auto!important}
      :host([data-row]){position:relative!important;inset:auto!important;width:100%!important;padding:calc(6px + env(safe-area-inset-top,0px)) max(14px,env(safe-area-inset-right,0px)) 6px 0!important;flex:0 0 auto!important;grid-column:1/-1!important}
      button{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:38px;padding:0 13px;cursor:pointer;touch-action:manipulation;background:var(--accent,#2b4159);border:1px solid #ffffff60;color:#fff;font:600 14px/1.2 system-ui,sans-serif;white-space:nowrap;border-radius:11px;box-shadow:0 1px 4px #0002}
      button:hover{box-shadow:0 0 0 2px #ffffff85,0 2px 8px #0003}
      button:focus-visible{outline:3px solid var(--accent);outline-offset:3px;box-shadow:0 0 0 3px white}
      button:active{box-shadow:inset 0 0 0 2px #ffffff70}
      span{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}
      @media(max-width:600px){button{min-height:42px;padding:0 11px}}
      .control{display:flex;background:var(--accent,#2b4159);border:1px solid #ffffff66;border-radius:11px;box-shadow:0 1px 5px #0002}
      .control button{border:0;box-shadow:none;background:transparent;gap:6px;padding:0 10px}
      .control button:first-child{border-radius:10px 0 0 10px}
      .control .settings{padding:0 9px;min-width:40px;border-left:1px solid #fff6;border-radius:0 10px 10px 0;gap:4px}
      .control button:hover{background:#ffffff24}
      .control button:focus-visible{outline:2px solid white;outline-offset:-4px}
      .drawer{position:fixed;inset:auto;margin:0;box-sizing:border-box;width:min(318px,calc(100vw - 16px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;padding:16px;border-radius:16px;border:1px solid var(--line);background:var(--paper);color:var(--text);box-shadow:0 10px 32px #071c3733;font:500 14px/1.4 system-ui,sans-serif;--line:#d4dbe3;--paper:#fff;--text:#192734;--soft:#edf1f6;--selected:#253b54;--on:#fff;color-scheme:light}
      .drawer.dark{--line:#46505d;--paper:#17202b;--text:#f0f5ff;--soft:#273648;--selected:#daeafe;--on:#102534;color-scheme:dark}
      .drawer h2{margin:0 0 11px;font:700 15px/1.35 system-ui,sans-serif}
      .drawer h3{font:600 13px/1.4 system-ui,sans-serif;margin:14px 0 6px}
      .drawer button{box-sizing:border-box;font:600 13px/1.2 system-ui,sans-serif;white-space:normal;color:var(--text);background:none;border:1px solid transparent;box-shadow:none;min-height:36px;min-width:0;padding:5px;border-radius:8px}
      .drawer button:hover{background:var(--soft);border-color:var(--text)}
      .drawer button:focus-visible{outline:2px solid var(--text);outline-offset:1px;box-shadow:none}
      .drawer button[aria-pressed=true]{color:var(--on);background:var(--selected)}
      .modes,.samples{display:grid;gap:5px}
      .modes{grid-template-columns:1.3fr 1fr 1fr;padding:3px;background:var(--soft);border-radius:10px}
      .samples{grid-template-columns:repeat(5,minmax(0,1fr))}
      .samples i{display:block;width:100%;height:23px;border-radius:5px;box-shadow:inset 0 0 0 1px #0002}
      .appearance {display:grid;gap:8px;margin-top:12px}
      .appearance fieldset{display:grid;min-width:0;gap:7px;border:1px solid var(--line);border-radius:8px;padding:8px}
      .appearance label{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .appearance select{max-width:100%;font:inherit;color:var(--text);background:var(--paper)}
      .appearance input[type=color]{width:48px;height:27px;border:0;background:none}
      .appearance output{font-size:12px}
      .drawer .restore{margin-top:14px;border-color:var(--line);width:100%}
      @media(max-width:600px){.control button:first-child svg{display:none}.control button{padding:0 8px}.control .settings{padding:0 6px}}
      :host([data-gallery]) .control{background:var(--panel);border-radius:99px;color:var(--fg);box-shadow:none;border-color:var(--muted)}
      :host([data-gallery]) .control button{font:500 14px/20px Satoshi,Arial,sans-serif;min-height:40px;color:var(--fg)}
      :host([data-gallery]) .control .settings{border-color:var(--muted)}
      :host([data-gallery]) .control button:focus-visible,:host([data-inline]) .control button:focus-visible{outline:2px solid currentColor}
      :host([data-inline]) .control{border:1px solid #000;border-radius:50px;background:white;box-shadow:none}
      :host([data-inline]) .control button{color:#000;font:500 15px Inter,Arial,sans-serif;min-height:44px}
      :host([data-inline]) .control button:hover{background:#f4d7f1}
      :host([data-inline]) .control .settings{border-left-color:#000}
      @media(max-width:1120px){:host([data-inline]) .control button:first-child{font-size:0;gap:0;padding:0 7px;min-height:40px}:host([data-inline]) .control button:first-child svg{display:block}:host([data-inline]) .control .settings{padding:0 6px;min-height:40px}}
      @media print{.drawer{display:none!important}}
      @media print{:host,:host([data-row]),:host([data-dock]){display:none!important}}
    `);
    shadow.adoptedStyleSheets=[sheet];
    shadow.innerHTML='<div class="control"><button type="button" aria-label="Novo Tema"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 22a10 10 0 1 1 10-10c0 2.5-1.7 4-4.2 4H16c-1.7 0-2.4 1.4-1.6 2.6C15.6 20.4 14.6 22 12 22Z"/><g fill="currentColor" stroke="none"><circle cx="6.6" cy="12.5" r="1.4"/><circle cx="9.4" cy="7.7" r="1.4"/><circle cx="14.8" cy="7.5" r="1.4"/><circle cx="18" cy="11.7" r="1.4"/></g></svg>Novo Tema</button><button type="button" class="settings" aria-label="Claro ou escuro e paletas" popovertarget="temas" aria-expanded="false"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></svg><svg width="10" height="6" aria-hidden="true" viewBox="0 0 10 6"><path stroke="currentColor" fill="none" stroke-width="1.6" d="m1 1 4 4 4-4"/></svg></button></div><section id="temas" class="drawer" aria-label="Opções de tema" popover="auto"><h2></h2><div class="modes" role="group" aria-label="Modo"><button type="button" data-mode="0">Aleatório</button><button type="button" data-mode="100">Claro</button><button type="button" data-mode="200">Escuro</button></div></section><span aria-live="polite"></span>';
    button=shadow.querySelector('button'); feedback=shadow.querySelector('span');
    panel=shadow.querySelector('.drawer');
    options=shadow.querySelector('.settings');
    caption=panel.querySelector('h2');
    control=shadow.querySelector('.control');
    for(const [label,group] of [['Profissionais',classic],['Lúdicas e multicoloridas',playful]]) {
      const heading=document.createElement('h3');heading.textContent=label;
      const samples=document.createElement('div');samples.className='samples';
      for(const id of group) {
        const chip=document.createElement('button');
        chip.type='button';chip.dataset.hue=id;chip.title=tones[id][0];chip.setAttribute('aria-label',chip.title);
        const swatch=document.createElement('i');
        const colors=tones[id].slice(1);
        swatch.style.background=colors.length===1 ? colors[0] : 'linear-gradient(120deg,'+colors.map((c,i)=>c+' '+i*25+'% '+(i+1)*25+'%').join(',')+')';
        chip.appendChild(swatch);samples.appendChild(chip);
      }
      panel.append(heading,samples);
    }
    const card=document.createElement('div');card.className='appearance';
    card.innerHTML='<label for="ivac-preset">Tema ChatGPT / Codex</label><select id="ivac-preset"><option value="">Escolher predefinição</option></select><fieldset><legend>Personalizar cores</legend><label>Modo <select data-choice="mode"><option value="preset">Da predefinição</option><option value="system">Sistema</option><option value="light">Claro</option><option value="dark">Escuro</option></select></label><label>Alto contraste <select data-choice="high"><option value="system">Sistema</option><option value="on">Ativado</option><option value="off">Desativado</option></select></label><label>Destaque <input type="color" data-color="accent"></label><label>Fundo <input type="color" data-color="bg"></label><label>Texto <input type="color" data-color="fg"></label><button type="button" data-theme-clear>Restaurar cores da predefinição</button><output aria-live="polite"></output></fieldset>';
    editor={select:card.querySelector('#ivac-preset'),mode:card.querySelector('[data-choice="mode"]'),high:card.querySelector('[data-choice="high"]'),controls:card.querySelector('fieldset'),inputs:Object.fromEntries([...card.querySelectorAll('[data-color]')].map(i=>[i.dataset.color,i])),note:card.querySelector('output')};
    for(const [group,rows] of [['ChatGPT',appearance.slice(0,2)],['Codex',appearance.slice(2)]]){
      const g=document.createElement('optgroup');g.label=group;
      for(const row of rows){const o=document.createElement('option');o.value=startId+appearance.indexOf(row);o.textContent=row[1];g.append(o)}
      editor.select.append(g);
    }
    const saveAppearance=()=>{try{localStorage.setItem(appearanceKey,JSON.stringify(appearanceSettings))}catch{}};
    card.addEventListener('change',e=>{
      const t=e.target;
      if(t===editor.select){if(!t.value)return;appearanceSettings={...appearanceSettings,colors:{}};saveAppearance();storeTheme(100+Number(t.value));return}
      if(t===editor.mode)appearanceSettings.mode=t.value;
      else if(t===editor.high)appearanceSettings.high=t.value;
      else if(colorFields.includes(t.dataset.color)&&hexColor.test(t.value))appearanceSettings.colors[t.dataset.color]=t.value;
      else return;
      saveAppearance();apply(current);
    });
    card.querySelector('[data-theme-clear]').onclick=()=>{appearanceSettings.colors={};saveAppearance();apply(current)};
    panel.append(card);
    const restore=document.createElement('button');restore.className='restore';restore.type='button';
    restore.textContent='Restaurar original';panel.appendChild(restore);
    panel.addEventListener('click',event=>{
      const el=event.target.closest('button');if(!el)return;
      if(el.closest('.appearance'))return;
      if(el===restore){choose(true);panel.hidePopover();options.focus();return}
      if(el.hasAttribute('data-mode')) {
        preference=+el.dataset.mode;
        if(!current) choose(false);
        else storeTheme((preference||current-current%100)+current%100);
      } else {
        deck=[];
        if(!base) inspect();
        storeTheme((preference||((scheme(current)||base)==='dark'?200:100)) + +el.dataset.hue);
      }
    });
    function position() {
      if(!panel.matches(':popover-open')) return;
      const r=options.getBoundingClientRect();
      panel.style.right=Math.max(8,Math.min(innerWidth-r.right,innerWidth-panel.offsetWidth-8))+'px';
      const y=Math.min(Math.max(8,r.bottom+7),Math.max(8,innerHeight-panel.offsetHeight-8));
      panel.style.top=y+'px';
    }
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){panel.hidePopover();options.focus()}});
    panel.addEventListener('toggle',()=>{options.setAttribute('aria-expanded',String(panel.matches(':popover-open')));position()});
    window.addEventListener('resize',position,{passive:true});
    button.addEventListener('click',e=>choose(e.shiftKey));
    button.addEventListener('keydown',e=>{if(e.key==='Home'){e.preventDefault();choose(true)}});
    const dock=document.querySelector('[data-theme-control]');
    if(dock){
      host.setAttribute('data-dock','');host.setAttribute('data-inline','');dock.appendChild(host);return;
    }
    document.body.prepend(host);
    function fit() {
      const mast=document.querySelector('.mast #theme')?.parentElement;
      if (mast && (mast.matches('.appearance') || mast.querySelector('.mark')) && document.querySelector('.collection [data-project]')) {
        host.toggleAttribute('data-gallery',mast.matches('.appearance'));
        host.setAttribute('data-dock','');
        if (host.parentElement!==mast) mast.appendChild(host);
        return;
      }
      if (host.hasAttribute('data-dock')) {
        if (host.isConnected && host.parentElement!==document.body && innerWidth>680 && host.parentElement.scrollWidth<=host.parentElement.clientWidth+1 && host.getBoundingClientRect().right<=innerWidth) return;
        host.removeAttribute('data-dock');
        document.body.prepend(host);
      }
      host.removeAttribute('data-row');
      const b=control.getBoundingClientRect();
      const overlap = el => {const r=el.getBoundingClientRect();return r.width>0 && r.height>0 && r.bottom>b.top-4 && r.top<b.bottom+4 && r.right>b.left-8 && r.left<b.right+8};
      const crowded = !!document.querySelector(".wb-nav-inner") || [...document.querySelectorAll('button,a,input,select,textarea,summary,[role=button],img,svg,iframe')].some(overlap);
      let text=false;
      if (!crowded && scrollY < 60) {
        const range=document.createRange();
        const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
        for(let t, count=0;(t=walker.nextNode()) && count<110;) {
          if (!t.nodeValue.trim() || /^(STYLE|SCRIPT|NOSCRIPT|OPTION)$/.test(t.parentElement.tagName)) continue;
          count++; range.selectNodeContents(t);
          if (overlap(range)) {text=true;break}
        }
      }
      if ((crowded || text) && innerWidth>680) {
        // Usar a barra existente quando couber sem quebrar ou encolher itens.
        for (const bar of document.querySelectorAll('.wb-nav-inner, header nav, header .topinner, .topbar-actions, .header-tools, header.topbar, .mastrow, header .wrap, .header-actions, .top-actions')) {
          const r=bar.getBoundingClientRect(), cs=getComputedStyle(bar);
          if (cs.display!=='flex' || cs.flexDirection!=='row' || r.top+scrollY>52 || r.height<36 || r.height>116 || r.right<innerWidth*.78 || bar.closest('form,dialog')) continue;
          const items=[...bar.children].map(el=>[el,el.getBoundingClientRect()]);
          host.setAttribute('data-dock',''); bar.appendChild(host);
          const pos=host.getBoundingClientRect();
          if (bar.scrollWidth<=bar.clientWidth+1 && pos.right>=r.right-38 && pos.right<=innerWidth && pos.left>=0 && Math.abs(r.height-bar.getBoundingClientRect().height)<2 && items.every(([el,box])=>{const a=el.getBoundingClientRect();return Math.abs(a.width-box.width)<2 && Math.abs(a.height-box.height)<2 && a.right<=pos.left+1})) return;
          host.removeAttribute('data-dock'); document.body.prepend(host);
        }
      }
      if (crowded || text || innerWidth<560) host.setAttribute('data-row','');
    }
    fit();
    let timer;
    const schedule=()=>{ clearTimeout(timer);timer=setTimeout(fit,120) };
    new MutationObserver(()=>{if (!host.isConnected && document.body) {document.body.prepend(host);schedule()}}).observe(document.body,{subtree:true,childList:true});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('load',schedule,{once:true});
    document.fonts?.ready.then(schedule);
  }
  function init() {
    if (window.__ivacPalette || !document.body) return;
    modeSheet=new CSSStyleSheet();
    document.adoptedStyleSheets=[...document.adoptedStyleSheets,modeSheet];
    let picked=savedMode();
    const readMode=()=>{try{const p=Number(localStorage.getItem(preferenceKey));return [100,200].includes(p)?p:0}catch{return 0}};
    preference=readMode();
    try {
      frame=window.parent!==window && location.origin===parent.location.origin && !!(parent.__ivacPalette || parent.document.querySelector('script[src*="novo-tema"]'));
      if (frame && parent.__ivacPalette) picked=parent.__ivacPalette.get();
    } catch {frame=false}
    window.__ivacPalette={get:()=>current,set:n=>{appearanceSettings=readAppearance();apply(n)},reset:()=>choose(true)};
    if (!frame) mount();
    new MutationObserver(()=>{
      modeSheet.replaceSync('');
      base=null;
      if(themeActive()) apply(current);
    }).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-contrast']});
    apply(valid(picked)?picked:0);
    window.addEventListener('ivac-design',e=>{
      const c=e.detail;
      visualDesignPalette=c && ['light','dark'].includes(c.mode) && ['bg','fg','accent'].every(k=>typeof c[k]==='string'&&hexColor.test(c[k])) ? c : null;
      if (!current) apply(0);
    });
    window.addEventListener('storage',e=>{if([key,preferenceKey,appearanceKey].includes(e.key)){appearanceSettings=readAppearance();preference=readMode();deck=[];apply(savedMode())}});
    for(const m of [media,mediaContrast])m.addEventListener('change',()=>{if(choice(current))apply(current)});
  }
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
