/* Arquivo Oculto: o jogo. Motor. */
(function () {
  'use strict';
  const CASOS = window.CASOS, FICHAS = window.FICHAS_CODIGO, gatoSvg = window.GATO_SVG;
  const app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const CASOS_PRINC = CASOS.filter(c => !c.secreto);

  /* ---------- save ---------- */
  const KEY = 'arquivo-oculto-jogo-v1';
  const S = { casos: {}, gatos: {}, fichas: {}, plantao: { melhor: 0, partidas: 0 }, som: true, visto: false, terminal: false };
  try { const t = localStorage.getItem(KEY); if (t) { const o = JSON.parse(t); Object.assign(S, o); } } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  /* ---------- som (WebAudio, sintetizado) ---------- */
  let AC = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, d, type, v, when, f2) {
    const a = ac(); if (!a || !S.som) return;
    const t = a.currentTime + (when || 0);
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(v || 0.12, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.03);
  }
  function ruido(d, v, when, freq) {
    const a = ac(); if (!a || !S.som) return;
    const t = a.currentTime + (when || 0);
    const b = a.createBuffer(1, Math.floor(a.sampleRate * d), a.sampleRate), ch = b.getChannelData(0);
    for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
    const s = a.createBufferSource(); s.buffer = b;
    const fl = a.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = freq || 900;
    const g = a.createGain(); g.gain.value = v || 0.3;
    s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(t);
  }
  const SFX = {
    tap: () => tone(520, 0.05, 'square', 0.03),
    tecla: () => tone(1400 + Math.random() * 500, 0.018, 'square', 0.015),
    achou: () => { tone(660, 0.12, 'triangle', 0.14); tone(990, 0.22, 'triangle', 0.12, 0.08); },
    erro: () => { tone(150, 0.25, 'sawtooth', 0.09); tone(110, 0.32, 'sawtooth', 0.08, 0.1); },
    contra: () => { ruido(0.18, 0.5, 0, 500); tone(220, 0.08, 'square', 0.08, 0.02); tone(880, 0.35, 'triangle', 0.13, 0.12); },
    carimbo: () => { ruido(0.22, 0.7, 0, 380); tone(70, 0.2, 'sine', 0.3); },
    vitoria: () => { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, 'triangle', 0.12, i * 0.11)); },
    gato: () => { tone(760, 0.35, 'sine', 0.12, 0, 520); tone(900, 0.2, 'sine', 0.06, 0.05, 700); },
    abre: () => { tone(300, 0.08, 'square', 0.05); tone(450, 0.12, 'square', 0.05, 0.07); ruido(0.1, 0.2, 0.05, 2000); },
    bip: (d) => tone(700, d, 'sine', 0.14)
  };

  /* ---------- ícones ---------- */
  const I = {
    voltar: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    coracao: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 4.3 2.5h2c.7-1.2 2.1-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>',
    lampada: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>',
    cena: '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="10.5" cy="10.5" r="6" stroke="currentColor" stroke-width="2.2" fill="none"/><path d="M15 15l5.5 5.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    provas: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 6.5h6l2 2h10v10.5H3z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>',
    suspeitos: '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2" fill="none"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
    enigma: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="5" y="10" width="14" height="11" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="12" cy="15.5" r="1.6" fill="currentColor"/></svg>',
    acusar: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 20h10M9 4l7 7M7 6l4-4 7 7-4 4z M10 9l-6 6 2 2 6-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>',
    cadeado: '<svg viewBox="0 0 24 24" width="14" height="14"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>',
    som: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    mudo: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    estrela: (on) => `<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" fill="${on ? '#d9a441' : 'none'}" stroke="#d9a441" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    play: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>'
  };
  const PROVA_I = {
    chave: '<circle cx="8" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12.5 12H21M18 12v3M21 12v4" stroke="currentColor" stroke-width="2"/>',
    papel: '<path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 10h7M9 14h7M9 18h5" stroke="currentColor" stroke-width="1.6"/>',
    foto: '<rect x="3" y="5" width="18" height="14" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 17l5-6 4 4 2-2 3 4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="9" r="1.6" fill="currentColor"/>',
    aparelho: '<rect x="3" y="8" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="14" r="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 12h5M6 16h5M8 8l6-5" stroke="currentColor" stroke-width="1.6"/>',
    fita: '<rect x="2.5" y="6" width="19" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 14h8" stroke="currentColor" stroke-width="1.2"/>',
    livro: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    tenis: '<path d="M3 16c0-3 1-7 3-7l3 3 5-1 5 3c1.5.8 2 2 2 3v1H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 18h18" stroke="currentColor" stroke-width="2"/>',
    frasco: '<path d="M9 3h6M10 3v5l-5 9a2.5 2.5 0 0 0 2.2 4h9.6A2.5 2.5 0 0 0 19 17l-5-9V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7.5 15h9" stroke="currentColor" stroke-width="1.6"/>',
    grafico: '<path d="M3 20h18M3 4v16" stroke="currentColor" stroke-width="2"/><path d="M5 16l4-5 3 3 3-8 3 6 2-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    comida: '<ellipse cx="12" cy="14" rx="9" ry="5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 14v2c0 2.8 4 5 9 5s9-2.2 9-5v-2" fill="none" stroke="currentColor" stroke-width="2"/>',
    audio: '<path d="M3 12h2M7 8v8M11 5v14M15 9v6M19 7v10M21 12h1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };
  const provaIco = (t, sz) => `<svg viewBox="0 0 24 24" width="${sz || 28}" height="${sz || 28}">${PROVA_I[t] || PROVA_I.papel}</svg>`;

  /* ---------- retratos ---------- */
  function retrato(p, size) {
    size = size || 72;
    if (p.sombra) return `<svg viewBox="0 0 80 80" width="${size}" height="${size}"><rect width="80" height="80" rx="10" fill="#0d0b0a"/><path d="M14 80 Q14 56 40 54 Q66 56 66 80Z" fill="#000"/><ellipse cx="40" cy="34" rx="15" ry="17" fill="#000"/><text x="40" y="42" text-anchor="middle" font-size="20" fill="#d9a441" font-family="Georgia">?</text></svg>`;
    const c = p.cor, pele = p.pele;
    let tras = '', frente = '';
    switch (p.cabelo) {
      case 'curto': frente = `<path d="M24 33 Q23 14 40 14 Q57 14 56 33 Q53 22 40 22 Q27 22 24 33Z" fill="${c}"/>`; break;
      case 'longo': tras = `<path d="M21 36 Q19 11 40 11 Q61 11 59 36 L61 62 L19 62Z" fill="${c}"/>`; frente = `<path d="M25 30 Q26 15 40 15 Q54 15 55 30 Q48 21 38 23 Q30 24 25 30Z" fill="${c}"/>`; break;
      case 'careca': frente = `<path d="M24.5 37 Q24 28 27 25 M55.5 37 Q56 28 53 25" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`; break;
      case 'coque': frente = `<circle cx="40" cy="13" r="7" fill="${c}"/><path d="M24 33 Q23 16 40 16 Q57 16 56 33 Q52 23 40 23 Q28 23 24 33Z" fill="${c}"/>`; break;
      case 'cacheado': frente = [[26, 26], [31, 18], [40, 15], [49, 18], [54, 26], [36, 21], [45, 21]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6.5" fill="${c}"/>`).join(''); break;
      case 'bone': frente = `<path d="M24 29 Q24 14 40 14 Q56 14 56 29Z" fill="${c}"/><rect x="40" y="25.5" width="24" height="4.5" rx="2" fill="${c}"/>`; break;
      case 'chapeu': frente = `<ellipse cx="40" cy="22" rx="24" ry="5" fill="${c}"/><path d="M28 22 Q28 8 40 8 Q52 8 52 22Z" fill="${c}"/><rect x="28" y="17" width="24" height="3" fill="#6b4a2a"/>`; break;
      case 'veu': tras = `<path d="M20 70 Q18 14 40 13 Q62 14 60 70Z" fill="${c}"/>`; frente = `<path d="M24.5 30 Q25 18 40 18 Q55 18 55.5 30" stroke="#f2f2f2" stroke-width="4" fill="none"/>`; break;
    }
    const oc = p.oc ? `<g fill="none" stroke="#1a1412" stroke-width="1.6"><circle cx="34" cy="34" r="4.6"/><circle cx="46" cy="34" r="4.6"/><path d="M38.6 34h2.8"/></g>` : '';
    const barba = p.barba ? `<path d="M26 38 Q27 52 40 53 Q53 52 54 38 Q50 47 40 47 Q30 47 26 38Z" fill="${c}" opacity=".9"/>` : '';
    const grav = p.gravata ? `<path d="M37 56 L43 56 L41.5 60 L44 74 L40 78 L36 74 L38.5 60Z" fill="${p.gravata}"/><path d="M33 55 L40 60 L47 55" stroke="#efe4cc" stroke-width="2" fill="none"/>` : '';
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true"><rect width="80" height="80" rx="10" fill="#2b2420"/>${tras}<path d="M13 80 Q13 56 40 54 Q67 56 67 80Z" fill="${p.roupa}"/>${grav}<rect x="35" y="44" width="10" height="12" fill="${pele}"/><ellipse cx="40" cy="34" rx="15" ry="17" fill="${pele}"/><circle cx="34" cy="34" r="1.9" fill="#1a1412"/><circle cx="46" cy="34" r="1.9" fill="#1a1412"/><path d="M31 29.5 h5 M44 29.5 h5" stroke="#1a1412" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><path d="M36 43 Q40 45.5 44 43" stroke="#5a2f22" stroke-width="1.6" fill="none" stroke-linecap="round"/>${barba}${frente}${oc}</svg>`;
  }

  /* ---------- UI helpers ---------- */
  let modalAberto = null;
  function modal(html, opts) {
    fechaModal();
    const ov = document.createElement('div');
    ov.className = 'ov' + (opts && opts.sheet ? ' sheet' : '');
    ov.innerHTML = `<div class="modal ${opts && opts.cls ? opts.cls : ''}" role="dialog">${html}</div>`;
    ov.addEventListener('click', e => { if (e.target === ov && !(opts && opts.fixo)) fechaModal(); });
    document.body.appendChild(ov);
    modalAberto = ov;
    requestAnimationFrame(() => ov.classList.add('on'));
  }
  function fechaModal() { if (modalAberto) { modalAberto.remove(); modalAberto = null; } }
  function toast(msg, tipo) {
    const t = document.createElement('div');
    t.className = 'toast ' + (tipo || '');
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('on'));
    setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 300); }, 2400);
  }
  function tremer() { app.classList.remove('tremer'); void app.offsetWidth; app.classList.add('tremer'); }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  /* ---------- progresso ---------- */
  function totalEstrelas() { return Object.values(S.casos).reduce((s, c) => s + (c.estrelas || 0), 0); }
  function gatosAchados() { return CASOS_PRINC.filter(c => S.gatos[c.id]).length; }
  function secretoLiberado() { return gatosAchados() >= CASOS_PRINC.length; }
  function casoLiberado(i) { return i === 0 || (S.casos[CASOS_PRINC[i - 1].id] || {}).feito; }
  const PATENTES = [[0, 'Recruta'], [3, 'Agente'], [7, 'Detetive'], [11, 'Chefe de Investigação'], [15, 'Lenda do Arquivo']];
  function patente() {
    const e = totalEstrelas();
    if ((S.casos.c0 || {}).feito) return { nome: 'Arquivista', e, prox: null };
    let atual = PATENTES[0], prox = null;
    for (let i = 0; i < PATENTES.length; i++) { if (e >= PATENTES[i][0]) { atual = PATENTES[i]; prox = PATENTES[i + 1] || null; } }
    return { nome: atual[1], e, base: atual[0], prox };
  }
  function fichasTotal() { return FICHAS.length + CASOS.length; }
  function fichasAbertas() { return FICHAS.filter(f => S.fichas[f.id]).length + CASOS.filter(c => (S.casos[c.id] || {}).feito).length; }

  /* ---------- roteamento ---------- */
  let tela = 'inicio';
  let R = null;      // caso em andamento
  let P = null;      // plantão
  function go(t) { tela = t; render(); window.scrollTo(0, 0); }
  function render() {
    if (tela !== 'plantao' && P && P.timer) { clearInterval(P.timer); P.timer = null; }
    ({ inicio: telaInicio, mesa: telaMesa, caso: telaCaso, real: telaReal, plantao: telaPlantao }[tela])();
  }

  /* ---------- logo / carimbo ---------- */
  function logo(sz) {
    return `<svg viewBox="0 0 120 120" width="${sz}" height="${sz}" class="logo"><g transform="rotate(-8 60 60)"><circle cx="60" cy="60" r="52" fill="none" stroke="#b8322a" stroke-width="5"/><circle cx="60" cy="60" r="43" fill="none" stroke="#b8322a" stroke-width="2"/><text x="60" y="54" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="15" fill="#b8322a" letter-spacing="1">ARQUIVO</text><text x="60" y="72" text-anchor="middle" font-family="Courier New,monospace" font-weight="700" font-size="15" fill="#b8322a" letter-spacing="1">OCULTO</text><path d="M28 80h64" stroke="#b8322a" stroke-width="2"/><text x="60" y="92" text-anchor="middle" font-family="Courier New,monospace" font-size="8" fill="#b8322a">CONFIDENCIAL</text></g></svg>`;
  }

  /* ================= TELA INÍCIO ================= */
  function telaInicio() {
    app.innerHTML = `<div class="inicio">
      <div class="inicio-logo">${logo(170)}</div>
      <h1>Arquivo Oculto</h1>
      <p class="sub mono">casos que ninguém fechou</p>
      <button class="btn grande" data-act="abrir">Abrir o arquivo</button>
      <p class="rodape mono">Casos de ficção. Fichas com fatos reais.</p>
    </div>`;
  }

  /* ================= MESA ================= */
  let logoToques = 0, logoTempo = 0;
  function telaMesa() {
    const pt = patente();
    const pct = pt.prox ? Math.min(100, ((pt.e - pt.base) / (pt.prox[0] - pt.base)) * 100) : 100;
    const lista = CASOS_PRINC.map((c, i) => pasta(c, casoLiberado(i))).join('') + (secretoLiberado() ? pasta(CASOS.find(c => c.secreto), true) : '');
    app.innerHTML = `<div class="mesa">
      <header class="mesa-topo">
        <button class="logo-btn" data-act="logo" aria-label="Arquivo Oculto">${logo(64)}</button>
        <div class="mesa-tt"><small>ARQUIVO OCULTO</small><b>Mesa de investigação</b></div>
        <button class="ic" data-act="som" aria-label="Som">${S.som ? I.som : I.mudo}</button>
      </header>
      <section class="patente">
        <div class="pt-linha"><span class="mono">PATENTE</span><b>${pt.nome}</b></div>
        <div class="barra"><i style="width:${pct}%"></i></div>
        <div class="pt-stats mono">
          <span>${I.estrela(true)} ${pt.e}</span>
          <span title="Gatos pretos">${gatoMini()} ${gatosAchados()}/${CASOS_PRINC.length}</span>
          <span>Fichas ${fichasAbertas()}/${fichasTotal()}</span>
        </div>
        ${pt.prox ? `<p class="pt-prox mono">Próxima patente: ${pt.prox[1]} com ${pt.prox[0]} estrelas</p>` : ''}
      </section>
      <h2 class="secao mono">Casos</h2>
      <div class="pastas">${lista}</div>
      <button class="cartao-plantao" data-act="plantao">
        <div><small class="mono">MODO INFINITO</small><b>Plantão</b><p>Casos relâmpago gerados na hora. Um minuto para achar o culpado.</p></div>
        <span class="mono recorde">Recorde<br><b>${S.plantao.melhor}</b></span>
      </button>
      <div class="mesa-rodape">
        <button class="btn sec" data-act="real">Fichas reais</button>
        <button class="btn sec" data-act="ajuda">Como jogar</button>
      </div>
      <p class="assinatura mono">Do canal Arquivo Oculto · @arquivo.oculto012</p>
    </div>`;
  }
  function gatoMini() { return `<svg viewBox="0 0 28 16" width="22" height="14"><g transform="translate(1,0)">${gatoSvg(0, 0).replace('fill="#0a0a0c"', 'fill="#efe4cc"').replace(/stroke="#0a0a0c"/, 'stroke="#efe4cc"')}</g></svg>`; }
  function pasta(c, livre) {
    const st = S.casos[c.id] || {};
    const est = [0, 1, 2].map(i => I.estrela(i < (st.estrelas || 0))).join('');
    const dif = '●'.repeat(c.dif) + '○'.repeat(3 - c.dif);
    if (!livre) return `<div class="pasta trancada"><div class="aba-pasta mono">CASO ${c.num}</div><div class="pasta-corpo"><b>${I.cadeado} Lacrado</b><p>Resolva o caso anterior para abrir.</p></div></div>`;
    return `<button class="pasta ${st.feito ? 'feita' : ''} ${c.secreto ? 'secreta' : ''}" data-act="caso" data-arg="${c.id}">
      <div class="aba-pasta mono">CASO ${c.num}</div>
      <div class="pasta-corpo"><b>${esc(c.titulo)}</b><p>${esc(c.resumo)}</p>
      <div class="pasta-meta mono"><span>${esc(c.local)}</span><span>Dificuldade ${dif}</span></div>
      <div class="pasta-est">${est}${st.feito ? '<span class="carimbo-p">RESOLVIDO</span>' : ''}</div></div></button>`;
  }

  /* ================= CASO ================= */
  const ABAS = [['cena', 'Cena'], ['provas', 'Provas'], ['suspeitos', 'Suspeitos'], ['enigma', 'Enigma'], ['acusar', 'Acusar']];
  function iniciarCaso(id) {
    const c = CASOS.find(x => x.id === id);
    const ordem = {};
    ['quem', 'como', 'porque'].forEach(k => ordem[k] = shuffle(c.acusar[k].o.map((_, i) => i)));
    const ens = c.enigma.tipo === 'ordem' ? { seq: [] } : c.enigma.tipo === 'cadeado' ? { dig: Array(c.enigma.digitos).fill(0) } : c.enigma.tipo === 'frequencia' ? { f: 1.6 } : {};
    R = { c, provas: new Set(c.provasIniciais || []), flags: new Set(), contra: new Set(), vistos: new Set(), erros: 0, pistas: 0, coracoes: 3, ini: Date.now(), aba: 'cena', cena: c.cenas[0].id, susp: null, en: ens, enOk: false, acusa: {}, ordem, novas: 0 };
    go('caso');
    briefing();
  }
  function briefing() {
    const c = R.c;
    modal(`<div class="brief"><div class="brief-topo mono"><span>CASO ${c.num}</span><span>${esc(c.local)}</span></div>
      <h2>${esc(c.titulo)}</h2><div class="tw mono" id="tw"></div>
      <button class="btn full" data-act="fechaModal" id="bbtn">Pular</button></div>`, { fixo: true, cls: 'papel' });
    const el = document.getElementById('tw');
    const linhas = c.briefing.slice();
    let li = 0, ci = 0, cur = null;
    const tick = () => {
      if (!document.getElementById('tw')) return;
      if (li >= linhas.length) { const b = document.getElementById('bbtn'); if (b) b.textContent = 'Começar a investigação'; return; }
      if (ci === 0) { cur = document.createElement('p'); el.appendChild(cur); }
      cur.textContent = linhas[li].slice(0, ++ci);
      if (ci % 2) SFX.tecla();
      if (ci >= linhas[li].length) { li++; ci = 0; setTimeout(tick, 260); } else setTimeout(tick, 16);
    };
    tick();
  }
  function cenaAtual() { return R.c.cenas.find(s => s.id === R.cena); }

  function telaCaso() {
    const c = R.c;
    const corpoAnt = document.getElementById('corpo');
    const scroll = corpoAnt && corpoAnt.dataset.aba === R.aba + (R.susp || '') ? corpoAnt.scrollTop : 0;
    const badgeEn = R.enOk ? '✓' : '';
    app.innerHTML = `<div class="caso">
      <header class="topo">
        <button class="ic" data-act="sairCaso" aria-label="Voltar">${I.voltar}</button>
        <div class="tt"><small class="mono">CASO ${c.num}</small><b>${esc(c.titulo)}</b></div>
        <div class="vidas">${[0, 1, 2].map(i => `<span class="vida ${i < R.coracoes ? '' : 'off'}">${I.coracao}</span>`).join('')}</div>
        <button class="ic pista-btn" data-act="pista" aria-label="Pista">${I.lampada}</button>
      </header>
      <main class="corpo" id="corpo" data-aba="${R.aba + (R.susp || '')}">${corpoAba()}</main>
      <nav class="abas">${ABAS.map(([k, n]) => `<button class="aba ${R.aba === k ? 'on' : ''}" data-act="aba" data-arg="${k}">${I[k]}<span>${n}</span>${k === 'provas' && R.provas.size ? `<i class="badge">${R.provas.size}</i>` : ''}${k === 'enigma' && badgeEn ? `<i class="badge ok">${badgeEn}</i>` : ''}</button>`).join('')}</nav>
    </div>`;
    const corpo = document.getElementById('corpo');
    if (scroll) corpo.scrollTop = scroll;
    if (R.aba === 'enigma' && c.enigma.tipo === 'frequencia' && !R.enOk) desenhaOnda();
  }
  function corpoAba() {
    return { cena: abaCena, provas: abaProvas, suspeitos: abaSuspeitos, enigma: abaEnigma, acusar: abaAcusar }[R.aba]();
  }

  /* --- cena --- */
  function abaCena() {
    const c = R.c, s = cenaAtual();
    const chips = c.cenas.length > 1 ? `<div class="chips">${c.cenas.map(x => {
      const lock = x.requer && !R.flags.has(x.requer);
      return `<button class="chip ${x.id === R.cena ? 'on' : ''} ${lock ? 'lock' : ''}" data-act="cena" data-arg="${x.id}">${lock ? I.cadeado + ' ???' : esc(x.nome)}</button>`;
    }).join('')}</div>` : '';
    const comProva = s.hotspots.filter(h => h.prova);
    const ach = comProva.filter(h => R.provas.has(h.prova)).length;
    const g = c.gato && c.gato.cena === s.id && !S.gatos[c.id] ? `<rect x="${c.gato.x}" y="${c.gato.y}" width="${c.gato.w}" height="${c.gato.h}" fill="transparent" data-act="gato"/>` : '';
    const marcas = s.hotspots.filter(h => R.vistos.has(h.id)).map(h => `<g class="marca" transform="translate(${h.x + h.w - 6},${h.y + 2})"><circle r="6" fill="#d9a441"/><path d="M-3 0l2 2 4-4" stroke="#1a1412" stroke-width="1.8" fill="none"/></g>`).join('');
    return `${chips}
      <div class="cena" id="cena"><div class="arte">${s.svg}</div>
      <svg class="hot" viewBox="0 0 360 240"><rect width="360" height="240" fill="transparent" data-act="vazio"/>${s.hotspots.map(h => `<rect class="hs ${R.dica === h.id ? 'dica' : ''}" x="${h.x}" y="${h.y}" width="${h.w}" height="${h.h}" rx="5" data-act="hot" data-arg="${h.id}"/>`).join('')}${g}${marcas}</svg></div>
      <div class="cena-info"><span class="mono">Provas nesta cena: <b>${ach}/${comProva.length}</b></span><span class="mono">Total: <b>${R.provas.size}/${Object.keys(c.provas).length}</b></span></div>
      <p class="ajuda-txt">Toque nos objetos da cena para investigar. Repare nos detalhes pequenos.</p>`;
  }
  function tocarHot(id) {
    const s = cenaAtual(), h = s.hotspots.find(x => x.id === id);
    if (!h) return;
    if (R.dica === id) R.dica = null;
    R.vistos.add(id);
    if (h.flag) R.flags.add(h.flag);
    if (h.prova && !R.provas.has(h.prova)) {
      R.provas.add(h.prova);
      SFX.achou();
      mostraProva(h.prova, h.texto, true);
    } else {
      SFX.tap();
      if (h.prova) mostraProva(h.prova, h.texto, false);
      else modal(`<p class="obs">${esc(h.texto)}</p><button class="btn full" data-act="fechaModal">Ok</button>`, { cls: 'papel' });
    }
    telaCaso();
  }
  function mostraProva(pid, texto, nova) {
    const p = R.c.provas[pid];
    modal(`${nova ? '<div class="selo mono">NOVA PROVA</div>' : ''}${texto ? `<p class="obs">${esc(texto)}</p>` : ''}
      <div class="prova-det"><div class="prova-ico">${provaIco(p.i, 40)}</div><div><b>${esc(p.nome)}</b><p>${esc(p.desc)}</p></div></div>
      <button class="btn full" data-act="fechaModal">${nova ? 'Guardar no dossiê' : 'Fechar'}</button>`, { cls: 'papel' });
  }
  function achouGato() {
    const c = R.c;
    S.gatos[c.id] = true; save();
    SFX.gato();
    const n = gatosAchados();
    modal(`<div class="selo mono">SEGREDO</div><div class="gato-grande">${`<svg viewBox="0 0 30 18" width="120" height="72">${gatoSvg(2, 0)}</svg>`}</div>
      <h3>Um gato preto!</h3><p>Ele tem uma letra na coleira: <b class="letra">${c.gato.letra}</b></p>
      <p class="mono pequeno">Gatos encontrados: ${n}/${CASOS_PRINC.length}${n >= CASOS_PRINC.length ? '. Algo mudou na sua mesa...' : ''}</p>
      <button class="btn full" data-act="fechaModal">Miau</button>`, { cls: 'papel' });
    telaCaso();
  }

  /* --- provas --- */
  function abaProvas() {
    const c = R.c;
    const ids = Object.keys(c.provas);
    return `<h3 class="aba-tt">Dossiê <span class="mono">${R.provas.size}/${ids.length}</span></h3>
      <div class="grade-provas">${ids.map(id => R.provas.has(id)
      ? `<button class="prova" data-act="verProva" data-arg="${id}"><span class="prova-ico">${provaIco(c.provas[id].i)}</span><b>${esc(c.provas[id].nome)}</b></button>`
      : `<div class="prova vazia"><span class="mono">?</span><b>Não encontrada</b></div>`).join('')}</div>
      <p class="ajuda-txt">Use as provas para contestar o que os suspeitos dizem.</p>`;
  }

  /* --- suspeitos --- */
  function abaSuspeitos() {
    const c = R.c;
    if (!R.susp) {
      return `<h3 class="aba-tt">Suspeitos</h3>${c.suspeitos.map(s => {
        const tot = s.falas.filter(f => f.contra).length, ok = s.falas.filter(f => R.contra.has(f.id)).length;
        return `<button class="susp" data-act="susp" data-arg="${s.id}">${retrato(s.r, 64)}<div><b>${esc(s.nome)}</b><p>${esc(s.papel)}</p><span class="mono pequeno">${ok ? `Contradições: ${ok}` : 'Toque para interrogar'}</span></div></button>`;
      }).join('')}<p class="ajuda-txt">Nem toda fala é mentira. Conteste só quando uma prova desmente o que foi dito. Errou, perde um coração.</p>`;
    }
    const s = c.suspeitos.find(x => x.id === R.susp);
    return `<button class="voltar-link mono" data-act="susp" data-arg="">‹ Todos os suspeitos</button>
      <div class="perfil">${retrato(s.r, 92)}<div><h3>${esc(s.nome)}</h3><p>${esc(s.papel)}</p><p class="bio">${esc(s.bio)}</p></div></div>
      ${s.falas.map(f => {
      const ok = R.contra.has(f.id);
      return `<div class="fala ${ok ? 'quebrada' : ''}"><p class="fala-txt">${esc(f.txt)}</p>${ok
        ? `<div class="carimbo-mini mono">CONTRADIÇÃO</div><p class="revela">${esc(f.revela)}</p>`
        : `<button class="btn sm sec" data-act="contestar" data-arg="${f.id}">Contestar com prova</button>`}</div>`;
    }).join('')}`;
  }
  function contestar(fid) {
    R.contestando = fid;
    const ids = [...R.provas];
    if (!ids.length) { modal('<p>Você ainda não tem provas. Investigue a cena primeiro.</p><button class="btn full" data-act="fechaModal">Ok</button>', { cls: 'papel' }); return; }
    modal(`<h3>Qual prova desmente isso?</h3><div class="lista-escolha">${ids.map(id => `<button class="escolha" data-act="usar" data-arg="${id}">${provaIco(R.c.provas[id].i, 24)}<span>${esc(R.c.provas[id].nome)}</span></button>`).join('')}</div><button class="btn full sec" data-act="fechaModal">Cancelar</button>`, { sheet: true, cls: 'papel' });
  }
  function usarProva(pid) {
    const s = R.c.suspeitos.find(x => x.id === R.susp), f = s.falas.find(x => x.id === R.contestando);
    fechaModal();
    if (f.contra === pid) {
      R.contra.add(f.id);
      if (f.da) R.provas.add(f.da);
      if (f.flag) R.flags.add(f.flag);
      SFX.contra();
      modal(`<div class="carimbo-grande mono">CONTRADIÇÃO!</div><p class="fala-txt">${esc(f.txt)}</p><p class="revela">${esc(f.revela)}</p><button class="btn full" data-act="fechaModal">Continuar</button>`, { cls: 'papel' });
      telaCaso();
    } else {
      perderCoracao('Essa prova não desmente o que foi dito.');
    }
  }
  function perderCoracao(msg) {
    R.coracoes--; R.erros++;
    SFX.erro(); tremer();
    telaCaso();
    if (R.coracoes <= 0) {
      modal(`<div class="carimbo-grande mono vermelho">CASO ESFRIOU</div><p>Você perdeu a confiança da delegacia e os suspeitos se fecharam. Mas toda pista que você viu continua na sua cabeça.</p>
        <button class="btn full" data-act="recomecar">Recomeçar o caso</button><button class="btn full sec" data-act="mesa">Voltar para a mesa</button>`, { fixo: true, cls: 'papel' });
    } else toast(msg, 'erro');
  }

  /* --- enigma --- */
  const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..' };
  function abaEnigma() {
    const e = R.c.enigma;
    if (e.requer && !R.flags.has(e.requer)) return `<div class="bloco-lock">${I.enigma}<h3>${esc(e.titulo)}</h3><p>${esc(e.bloqueado)}</p></div>`;
    if (R.enOk) return `<div class="bloco-ok"><div class="carimbo-mini mono">RESOLVIDO</div><h3>${esc(e.titulo)}</h3><p>${esc(e.ok)}</p></div>`;
    let ui = '';
    if (e.tipo === 'cadeado') {
      ui = `<div class="cadeado">${R.en.dig.map((d, i) => `<div class="disco"><button data-act="dig" data-arg="${i},1">▲</button><span class="mono">${d}</span><button data-act="dig" data-arg="${i},-1">▼</button></div>`).join('')}</div>
        <button class="btn full" data-act="abrirCadeado">Tentar abrir</button>`;
    } else if (e.tipo === 'cifra') {
      let tab = '';
      if (e.tabela === 'a1z26') tab = `<div class="tabela a1z26 mono">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map((l, i) => `<span><b>${l}</b>${i + 1}</span>`).join('')}</div>`;
      if (e.tabela === 'morse') tab = `<div class="tabela morse mono">${'AEIMOSTNRDUL'.split('').sort().map(l => `<span><b>${l}</b>${MORSE[l].replace(/\./g, '·').replace(/-/g, '—')}</span>`).join('')}</div>`;
      ui = `<div class="codigo mono">${esc(e.codigo)}</div>${e.som ? `<button class="btn sm sec" data-act="ouvirMorse">${I.play} Ouvir as batidas</button>` : ''}${tab}
        <div class="resp"><input id="resp" class="mono" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="RESPOSTA" maxlength="20"><button class="btn" data-act="testarCifra">Testar</button></div>`;
    } else if (e.tipo === 'ordem') {
      ui = `<div class="ordem">${e.itens.map(it => { const p = R.en.seq.indexOf(it.id); return `<button class="ord ${p >= 0 ? 'on' : ''}" data-act="ord" data-arg="${it.id}"><span class="num mono">${p >= 0 ? p + 1 : ''}</span>${esc(it.txt)}</button>`; }).join('')}</div>
        <button class="btn sm sec" data-act="ordLimpa">Limpar</button>`;
    } else if (e.tipo === 'frequencia') {
      ui = `<div class="osc"><svg viewBox="0 0 300 120" id="osc"><rect width="300" height="120" fill="#0a0f0c"/><g stroke="#1c2a20">${[1, 2, 3, 4, 5].map(i => `<path d="M${i * 50} 0V120"/>`).join('')}<path d="M0 60H300"/></g><path id="ondaAlvo" fill="none" stroke="#e0544a" stroke-width="2" opacity=".85"/><path id="ondaUser" fill="none" stroke="#86c98f" stroke-width="2"/></svg></div>
        <div class="leitura mono"><span id="freqTxt">${R.en.f.toFixed(2).replace('.', ',')} GHz</span></div>
        <input type="range" id="freq" min="${e.min}" max="${e.max}" step="0.01" value="${R.en.f}">
        <button class="btn full" data-act="travar">Travar sinal</button>`;
    }
    return `<div class="enigma"><h3>${esc(e.titulo)}</h3><p class="instr">${esc(e.instrucao)}</p>${ui}</div>`;
  }
  function ondaPath(f, fase) {
    let d = '';
    for (let x = 0; x <= 300; x += 3) {
      const t = x / 300;
      const y = 60 + Math.sin(t * f * 9 + (fase || 0)) * 26 * Math.exp(-Math.pow((t - 0.5) * 2.2, 2)) + Math.sin(t * f * 27) * 6 * Math.exp(-Math.pow((t - 0.5) * 2.2, 2));
      d += (x ? 'L' : 'M') + x + ' ' + y.toFixed(1);
    }
    return d;
  }
  function desenhaOnda() {
    const a = document.getElementById('ondaAlvo'), u = document.getElementById('ondaUser');
    if (!a) return;
    a.setAttribute('d', ondaPath(R.c.enigma.alvo));
    u.setAttribute('d', ondaPath(R.en.f));
    const t = document.getElementById('freqTxt'); if (t) t.textContent = R.en.f.toFixed(2).replace('.', ',') + ' GHz';
    const perto = Math.abs(R.en.f - R.c.enigma.alvo) < 0.03;
    u.setAttribute('stroke', perto ? '#f2e27a' : '#86c98f');
  }
  function acertouEnigma() {
    const e = R.c.enigma;
    R.enOk = true;
    if (e.da) R.provas.add(e.da);
    if (e.flag) R.flags.add(e.flag);
    SFX.abre(); setTimeout(SFX.achou, 200);
    modal(`<div class="carimbo-grande mono">RESOLVIDO</div><p>${esc(e.ok)}</p>${e.da ? `<div class="prova-det"><div class="prova-ico">${provaIco(R.c.provas[e.da].i, 36)}</div><div><b>${esc(R.c.provas[e.da].nome)}</b><p>${esc(R.c.provas[e.da].desc)}</p></div></div>` : ''}<button class="btn full" data-act="fechaModal">Continuar</button>`, { cls: 'papel' });
    telaCaso();
  }
  function errouEnigma(msg) { R.erros++; SFX.erro(); tremer(); toast(msg || 'Não foi dessa vez.', 'erro'); }

  /* --- acusar --- */
  function abaAcusar() {
    const c = R.c, a = c.acusar;
    if (!R.enOk) return `<div class="bloco-lock">${I.acusar}<h3>Ainda falta uma peça</h3><p>Resolva o enigma do caso antes de acusar alguém.</p></div>`;
    if (R.provas.size < a.min) return `<div class="bloco-lock">${I.acusar}<h3>Provas insuficientes</h3><p>Junte pelo menos ${a.min} provas. Você tem ${R.provas.size}.</p></div>`;
    const grupo = k => `<div class="pergunta"><h4>${esc(a[k].p)}</h4><div class="opcoes">${R.ordem[k].map(i => `<button class="opc ${R.acusa[k] === i ? 'on' : ''}" data-act="acu" data-arg="${k}:${i}">${esc(a[k].o[i])}</button>`).join('')}</div></div>`;
    return `<h3 class="aba-tt">Fechar o caso</h3><p class="ajuda-txt">Responda as três perguntas. Cada acusação errada custa um coração.</p>${grupo('quem')}${grupo('como')}${grupo('porque')}<button class="btn full grande" data-act="fechar">Fechar o caso</button>`;
  }
  function fecharCaso() {
    const a = R.c.acusar;
    if (['quem', 'como', 'porque'].some(k => R.acusa[k] === undefined)) { toast('Responda as três perguntas.'); return; }
    const n = ['quem', 'como', 'porque'].filter(k => R.acusa[k] === a[k].certo).length;
    if (n === 3) vitoria();
    else perderCoracao(`${n} de 3 respostas fecham. Algo ainda não bate.`);
  }
  function vitoria() {
    const c = R.c;
    let est = 3; if (R.erros >= 3) est--; if (R.pistas >= 2) est--; est = Math.max(1, est);
    const seg = Math.round((Date.now() - R.ini) / 1000);
    const ant = S.casos[c.id] || {};
    S.casos[c.id] = { feito: true, estrelas: Math.max(ant.estrelas || 0, est), tempo: ant.tempo ? Math.min(ant.tempo, seg) : seg };
    save();
    SFX.carimbo(); setTimeout(SFX.vitoria, 250);
    const idx = CASOS_PRINC.indexOf(c);
    const prox = idx >= 0 && idx < CASOS_PRINC.length - 1 ? CASOS_PRINC[idx + 1] : null;
    const mm = Math.floor(seg / 60), ss = String(seg % 60).padStart(2, '0');
    app.innerHTML = `<div class="vitoria">
      <div class="carimbo-vit mono">CASO<br>RESOLVIDO</div>
      <div class="estrelas-vit">${[0, 1, 2].map(i => `<span style="animation-delay:${0.5 + i * 0.25}s" class="${i < est ? 'on' : ''}">${I.estrela(i < est)}</span>`).join('')}</div>
      <p class="mono pequeno centro">Tempo ${mm}:${ss} · Erros ${R.erros} · Pistas ${R.pistas}</p>
      <article class="papel-doc"><h2>${esc(c.titulo)}</h2>${c.solucao.map(p => `<p>${esc(p)}</p>`).join('')}</article>
      <article class="ficha-real"><div class="mono selo-real">FICHA REAL</div><h3>${esc(c.ficha.titulo)}</h3><p>${esc(c.ficha.texto)}</p><p class="mono pequeno">Mais casos reais no canal Arquivo Oculto · @arquivo.oculto012</p></article>
      ${est < 3 ? `<p class="ajuda-txt centro">Dica: menos de 3 erros e no máximo 1 pista valem 3 estrelas.</p>` : ''}
      ${prox ? `<button class="btn full grande" data-act="caso" data-arg="${prox.id}">Próximo caso</button>` : ''}
      <button class="btn full sec" data-act="mesa">Voltar para a mesa</button>
    </div>`;
    window.scrollTo(0, 0);
    if (c.id === 'c5' && secretoLiberado() && !(S.casos.c0 || {}).feito) setTimeout(() => toast('Uma pasta nova apareceu na sua mesa.'), 1500);
  }

  /* --- pista --- */
  function pedirPista() {
    const h = R.c.pistas;
    const vistas = h.slice(0, R.pistas);
    const prox = R.pistas < h.length;
    modal(`<h3>Pistas</h3>${vistas.map((t, i) => `<p class="pista"><b class="mono">${i + 1}.</b> ${esc(t)}</p>`).join('') || '<p class="ajuda-txt">Você ainda não usou pistas.</p>'}
      ${prox ? `<p class="mono pequeno">Usar 2 pistas ou mais tira uma estrela no final.</p><button class="btn full" data-act="novaPista">Ver pista ${R.pistas + 1} de ${h.length}</button>` : '<p class="mono pequeno">Você já viu todas as pistas.</p>'}
      <button class="btn full sec" data-act="fechaModal">Fechar</button>`, { cls: 'papel' });
  }

  /* ================= FICHAS REAIS ================= */
  function telaReal() {
    const casoF = CASOS.map(c => {
      const ok = (S.casos[c.id] || {}).feito;
      if (c.secreto && !ok) return `<div class="ficha trancada"><b>${I.cadeado} Ficha lacrada</b><p>Existe um caso que não está na lista.</p></div>`;
      return ok ? `<div class="ficha"><span class="mono pequeno">CASO ${c.num}</span><h3>${esc(c.ficha.titulo)}</h3><p>${esc(c.ficha.texto)}</p></div>`
        : `<div class="ficha trancada"><b>${I.cadeado} Ficha lacrada</b><p>Resolva o caso ${c.num}.</p></div>`;
    }).join('');
    const codF = FICHAS.map(f => S.fichas[f.id]
      ? `<div class="ficha codigo-f"><span class="mono pequeno">CÓDIGO ${esc(f.cod[0])}</span><h3>${esc(f.titulo)}</h3><p>${esc(f.texto)}</p><p class="mono pequeno">Esse caso já passou no canal Arquivo Oculto.</p></div>`
      : `<div class="ficha trancada"><b>${I.cadeado} Arquivo criptografado</b><p>${esc(f.onde)}</p></div>`).join('');
    app.innerHTML = `<div class="real">
      <header class="topo simples"><button class="ic" data-act="mesa" aria-label="Voltar">${I.voltar}</button><div class="tt"><small class="mono">ARQUIVO</small><b>Fichas reais</b></div><span class="mono pequeno">${fichasAbertas()}/${fichasTotal()}</span></header>
      <div class="real-corpo">
      <p class="ajuda-txt">Cada caso resolvido libera uma ficha com um fato real. Outras fichas estão escondidas em códigos espalhados pelas cenas. Dizem que o carimbo do arquivo sabe ler esses códigos.</p>
      <h2 class="secao mono">Dos casos</h2>${casoF}
      <h2 class="secao mono">Criptografadas</h2>${codF}
      </div></div>`;
  }

  /* ================= TERMINAL (easter egg) ================= */
  let termLog = [];
  function abrirTerminal() {
    S.terminal = true; save();
    SFX.abre();
    if (!termLog.length) termLog = ['ARQUIVO OCULTO // TERMINAL 1.0', 'Acesso de investigação concedido.', 'Digite AJUDA.'];
    modal(`<div class="term mono"><div class="term-log" id="tlog">${termLog.map(l => `<div>${esc(l)}</div>`).join('')}</div>
      <form class="term-in" id="tform"><span>&gt;</span><input id="tin" autocomplete="off" autocapitalize="characters" spellcheck="false"></form>
      <button class="term-sair" data-act="fechaModal">sair</button></div>`, { cls: 'terminal' });
    const f = document.getElementById('tform');
    f.addEventListener('submit', ev => { ev.preventDefault(); const i = document.getElementById('tin'); comando(i.value); i.value = ''; });
    const l = document.getElementById('tlog'); l.scrollTop = l.scrollHeight;
    setTimeout(() => { const i = document.getElementById('tin'); if (i) i.focus(); }, 50);
  }
  function termPrint(lines) {
    termLog.push(...lines);
    if (termLog.length > 80) termLog = termLog.slice(-80);
    const l = document.getElementById('tlog');
    if (l) { l.innerHTML = termLog.map(x => `<div>${esc(x)}</div>`).join(''); l.scrollTop = l.scrollHeight; }
  }
  function comando(txt) {
    const c = norm(txt);
    if (!c) return;
    SFX.tecla();
    const out = ['> ' + txt.toUpperCase()];
    const f = FICHAS.find(x => x.cod.includes(c));
    if (f) {
      if (S.fichas[f.id]) out.push('Arquivo já aberto: ' + f.titulo + '.');
      else { S.fichas[f.id] = true; save(); SFX.achou(); out.push('DESCRIPTOGRAFANDO...', 'FICHA REAL LIBERADA: ' + f.titulo.toUpperCase(), 'Veja em Fichas reais.'); }
    } else if (c === 'AJUDA' || c === 'HELP') {
      out.push('Comandos: AJUDA, STATUS, GATOS, LIMPAR, SAIR.', 'Códigos secretos estão escondidos nas cenas dos casos.', 'Procure números e palavras que não deveriam estar ali.');
    } else if (c === 'STATUS') {
      const ab = FICHAS.filter(x => S.fichas[x.id]).length;
      out.push(`Patente: ${patente().nome}`, `Estrelas: ${totalEstrelas()}`, `Códigos: ${ab}/${FICHAS.length}`, `Gatos: ${gatosAchados()}/${CASOS_PRINC.length}`);
    } else if (c === 'GATOS' || c === 'GATO' || c === 'MIAU') {
      SFX.gato();
      out.push(' /\\_/\\ ', '( o.o )  miau.', ` > ^ <   ${gatosAchados()} de ${CASOS_PRINC.length} encontrados.`);
    } else if (c === 'ARQUIVISTA') {
      out.push(secretoLiberado() ? 'Caso 000 disponível na sua mesa.' : 'ACESSO NEGADO. Encontre os cinco gatos.');
    } else if (c === 'LIMPAR' || c === 'CLEAR') {
      termLog = []; termPrint(['Tela limpa.']); return;
    } else if (c === 'SAIR' || c === 'EXIT') {
      fechaModal(); return;
    } else {
      out.push('ARQUIVO NÃO ENCONTRADO.');
    }
    termPrint(out);
  }

  /* ================= PLANTÃO (casos gerados) ================= */
  const NOMES = ['Ana', 'Bruno', 'Carla', 'Davi', 'Elisa', 'Fábio', 'Gabi', 'Heitor', 'Iara', 'Júlio', 'Lia', 'Marcos', 'Nina', 'Otto', 'Paula', 'Rui', 'Sofia', 'Téo', 'Vera', 'Caio'];
  const LUGARES = [['Biblioteca', 'na'], ['Cozinha', 'na'], ['Jardim', 'no'], ['Porão', 'no'], ['Sótão', 'no'], ['Garagem', 'na'], ['Capela', 'na'], ['Estufa', 'na'], ['Adega', 'na'], ['Escritório', 'no']];
  const OBJS = ['uma lanterna', 'um guarda-chuva', 'uma chave inglesa', 'uma vela', 'uma lupa', 'um mapa', 'um rádio', 'uma câmera', 'um caderno', 'uma corda'];
  const SUMICOS = ['o colar da baronesa', 'o testamento do avô', 'a chave do cofre', 'o quadro mais caro da casa', 'o diário da família', 'a coleção de moedas', 'o anel de noivado', 'o mapa do tesouro'];
  function perms(n) { const r = []; const p = (a, rest) => { if (!rest.length) r.push(a); rest.forEach((x, i) => p(a.concat(x), rest.filter((_, j) => j !== i))); }; p([], [...Array(n).keys()]); return r; }
  const PERMS = { 3: perms(3), 4: perms(4) };
  function gerarPlantao(n) {
    for (let tent = 0; tent < 50; tent++) {
      const nomes = shuffle(NOMES).slice(0, n), lug = shuffle(LUGARES).slice(0, n), obj = shuffle(OBJS).slice(0, n);
      const PL = shuffle(PERMS[n])[0], PO = shuffle(PERMS[n])[0]; // pessoa i -> lugar PL[i], objeto PO[i]
      const crime = Math.floor(Math.random() * n);
      const culp = PL.indexOf(crime);
      // pistas verdadeiras possíveis
      const pool = [];
      for (let p = 0; p < n; p++) for (let l = 0; l < n; l++) if (PL[p] !== l) pool.push({ t: 'np', p, l });
      for (let p = 0; p < n; p++) for (let o = 0; o < n; o++) if (PO[p] !== o) pool.push({ t: 'no', p, o });
      for (let l = 0; l < n; l++) { const p = PL.indexOf(l); pool.push({ t: 'lo', l, o: PO[p] }); }
      for (let l = 0; l < n; l++) { const p = PL.indexOf(l); for (let o = 0; o < n; o++) if (o !== PO[p]) pool.push({ t: 'nlo', l, o }); }
      const ok = (cl, pl, po) => cl.every(k => k.t === 'np' ? pl[k.p] !== k.l : k.t === 'no' ? po[k.p] !== k.o : k.t === 'lo' ? po[pl.indexOf(k.l)] === k.o : k.t === 'nlo' ? po[pl.indexOf(k.l)] !== k.o : po[k.p] === k.o);
      const suspeitosDe = cl => { const s = new Set(); for (const pl of PERMS[n]) for (const po of PERMS[n]) if (ok(cl, pl, po)) s.add(pl.indexOf(crime)); return s; };
      // pista do objeto do culpado no local do crime (dá o fio da meada)
      const cl = [{ t: 'lo', l: crime, o: PO[culp] }];
      const resto = shuffle(pool.filter(k => !(k.t === 'lo' && k.l === crime)));
      for (const k of resto) { if (suspeitosDe(cl).size === 1) break; cl.push(k); }
      if (suspeitosDe(cl).size !== 1) continue;
      // tira pistas redundantes (menos a primeira)
      for (let i = cl.length - 1; i >= 1; i--) { const t = cl.slice(0, i).concat(cl.slice(i + 1)); if (suspeitosDe(t).size === 1) cl.splice(i, 1); }
      if (cl.length < n + 1) continue;
      const L = l => `${lug[l][1]} ${lug[l][0]}`;
      const txt = k => k.t === 'np' ? `${nomes[k.p]} não estava ${L(k.l)}.` : k.t === 'no' ? `${nomes[k.p]} não carregava ${obj[k.o]}.` : k.t === 'lo' ? `Quem estava ${L(k.l)} carregava ${obj[k.o]}.` : k.t === 'nlo' ? `Quem estava ${L(k.l)} não carregava ${obj[k.o]}.` : `${nomes[k.p]} carregava ${obj[k.o]}.`;
      return { n, nomes, lug, crime, culp, sumico: SUMICOS[Math.floor(Math.random() * SUMICOS.length)], pistas: shuffle(cl).map(txt), grade: {} };
    }
    return gerarPlantao(n);
  }
  function telaPlantao() {
    if (!P || P.fase === 'intro') {
      app.innerHTML = `<div class="plantao">
        <header class="topo simples"><button class="ic" data-act="mesa" aria-label="Voltar">${I.voltar}</button><div class="tt"><small class="mono">MODO INFINITO</small><b>Plantão</b></div><span></span></header>
        <div class="plantao-intro papel-doc">
          <h2>Noite de plantão</h2>
          <p>Os chamados não param. Em cada um, algo sumiu de um cômodo e você recebe as pistas das testemunhas.</p>
          <p>Cada pessoa estava num lugar diferente e carregava um objeto diferente. Descubra quem estava no lugar do sumiço.</p>
          <p>Use a grade para marcar o que já sabe. Acerte rápido para ganhar mais pontos. Errou ou o tempo acabou, o plantão termina.</p>
          <p class="mono pequeno">Recorde: ${S.plantao.melhor} pontos</p>
        </div>
        <button class="btn full grande" data-act="plantaoIni">Começar o plantão</button>
      </div>`;
      return;
    }
    if (P.fase === 'fim') {
      const rec = P.pontos > 0 && P.pontos >= S.plantao.melhor;
      app.innerHTML = `<div class="plantao">
        <header class="topo simples"><button class="ic" data-act="mesa" aria-label="Voltar">${I.voltar}</button><div class="tt"><small class="mono">MODO INFINITO</small><b>Plantão</b></div><span></span></header>
        <div class="papel-doc centro"><div class="carimbo-grande mono ${P.motivo === 'acerto' ? '' : 'vermelho'}">FIM DO PLANTÃO</div>
        <p>${esc(P.msgFim)}</p>
        <p class="pontos-fim mono">${P.pontos} pontos</p><p class="mono pequeno">${P.serie} caso(s) resolvido(s)${rec ? ' · NOVO RECORDE' : ''}</p></div>
        <button class="btn full grande" data-act="plantaoIni">Jogar de novo</button>
        <button class="btn full sec" data-act="mesa">Voltar para a mesa</button>
      </div>`;
      return;
    }
    const q = P.q;
    const cel = (p, l) => { const v = q.grade[p + ',' + l] || 0; return `<button class="cel v${v}" data-act="grade" data-arg="${p},${l}">${v === 1 ? '✕' : v === 2 ? '●' : ''}</button>`; };
    app.innerHTML = `<div class="plantao">
      <header class="topo simples"><button class="ic" data-act="plantaoSair" aria-label="Sair">${I.voltar}</button><div class="tt"><small class="mono">CHAMADO ${P.serie + 1}</small><b>${P.pontos} pts</b></div><span class="mono pequeno">Recorde ${S.plantao.melhor}</span></header>
      <div class="tempo"><i id="tbar"></i></div>
      <div class="chamado papel-doc"><p class="mono pequeno">OCORRÊNCIA</p><p><b>Sumiu ${esc(q.sumico)}</b>, que estava ${q.lug[q.crime][1]} <b>${esc(q.lug[q.crime][0])}</b>.</p>
      <ol class="pistas-pl">${q.pistas.map(t => `<li>${esc(t)}</li>`).join('')}</ol></div>
      <div class="grade-pl" style="grid-template-columns:auto repeat(${q.n},1fr)">
        <span></span>${q.lug.map((l, i) => `<span class="gh mono ${i === q.crime ? 'crime' : ''}">${esc(l[0])}</span>`).join('')}
        ${q.nomes.map((nm, p) => `<span class="gn mono">${esc(nm)}</span>${q.lug.map((_, l) => cel(p, l)).join('')}`).join('')}
      </div>
      <p class="ajuda-txt">Toque na grade: ✕ não estava, ● estava. A grade é só sua, não conta ponto.</p>
      <h4 class="mono acusar-tt">Quem estava ${q.lug[q.crime][1]} ${esc(q.lug[q.crime][0])}?</h4>
      <div class="acusar-pl">${q.nomes.map((nm, p) => `<button class="btn sec" data-act="plantaoAcusa" data-arg="${p}">${esc(nm)}</button>`).join('')}</div>
    </div>`;
    iniciaTimer();
  }
  function novoChamado() {
    const n = P.serie >= 4 ? 4 : 3;
    P.q = gerarPlantao(n);
    P.limite = n === 3 ? 60 : 90;
    P.t0 = Date.now();
    P.fase = 'jogo';
    telaPlantao();
  }
  function iniciaTimer() {
    if (P.timer) clearInterval(P.timer);
    P.timer = setInterval(() => {
      const rest = P.limite - (Date.now() - P.t0) / 1000;
      const b = document.getElementById('tbar');
      if (b) { b.style.width = Math.max(0, rest / P.limite * 100) + '%'; b.className = rest < 10 ? 'pouco' : ''; }
      if (rest <= 0) { fimPlantao('tempo', `O tempo acabou. Era ${P.q.nomes[P.q.culp]}.`); }
    }, 100);
  }
  function fimPlantao(motivo, msg) {
    clearInterval(P.timer); P.timer = null;
    P.fase = 'fim'; P.motivo = motivo; P.msgFim = msg;
    S.plantao.partidas = (S.plantao.partidas || 0) + 1;
    if (P.pontos > S.plantao.melhor) S.plantao.melhor = P.pontos;
    save();
    if (motivo !== 'acerto') SFX.erro();
    telaPlantao();
  }

  /* ================= AÇÕES ================= */
  const A = {
    abrir() { ac(); SFX.carimbo(); go('mesa'); if (!S.visto) { S.visto = true; save(); setTimeout(A.ajuda, 300); } },
    mesa() { fechaModal(); R = null; go('mesa'); },
    som() { S.som = !S.som; save(); if (S.som) SFX.tap(); render(); },
    logo() {
      const t = Date.now();
      if (t - logoTempo > 1500) logoToques = 0;
      logoTempo = t; logoToques++;
      SFX.tap();
      const el = document.querySelector('.logo-btn'); if (el) { el.classList.remove('pulo'); void el.offsetWidth; el.classList.add('pulo'); }
      if (logoToques >= 5) { logoToques = 0; abrirTerminal(); }
    },
    ajuda() {
      modal(`<h3>Como jogar</h3>
        <ol class="como">
        <li><b>Investigue a cena.</b> Toque nos objetos para achar provas. Algumas cenas só abrem depois.</li>
        <li><b>Interrogue.</b> Quando uma prova desmente uma fala, conteste. Errou, perde um coração. São três.</li>
        <li><b>Resolva o enigma.</b> Cadeados, códigos, linhas do tempo, sinais de rádio.</li>
        <li><b>Acuse.</b> Quem, como e por quê. As três precisam estar certas.</li>
        <li><b>Estrelas.</b> Menos erros e menos pistas valem mais estrelas e sobem sua patente.</li>
        </ol>
        <p class="segredo">Segredos: tem um gato preto escondido em cada caso. E dizem que o carimbo do arquivo esconde mais coisa do que parece.</p>
        <button class="btn full" data-act="fechaModal">Entendi</button>`, { cls: 'papel' });
    },
    real() { go('real'); },
    caso(id) { fechaModal(); SFX.abre(); iniciarCaso(id); },
    recomecar() { fechaModal(); iniciarCaso(R.c.id); },
    sairCaso() {
      modal(`<h3>Sair do caso?</h3><p>O progresso deste caso não fica salvo.</p><button class="btn full" data-act="mesa">Sair</button><button class="btn full sec" data-act="fechaModal">Continuar investigando</button>`, { cls: 'papel' });
    },
    fechaModal() { fechaModal(); },
    aba(k) { SFX.tap(); R.aba = k; if (k !== 'suspeitos') R.susp = null; telaCaso(); document.getElementById('corpo').scrollTop = 0; },
    cena(id) {
      const s = R.c.cenas.find(x => x.id === id);
      if (s.requer && !R.flags.has(s.requer)) { toast('Lugar ainda desconhecido. Continue investigando.'); return; }
      SFX.tap(); R.cena = id; telaCaso();
    },
    hot(id) { tocarHot(id); },
    gato() { achouGato(); },
    vazio(_, el, ev) {
      const box = document.getElementById('cena'); if (!box) return;
      const r = box.getBoundingClientRect();
      const sp = document.createElement('span'); sp.className = 'ripple';
      sp.style.left = (ev.clientX - r.left) + 'px'; sp.style.top = (ev.clientY - r.top) + 'px';
      box.appendChild(sp); setTimeout(() => sp.remove(), 600);
    },
    verProva(id) { mostraProva(id, null, false); },
    susp(id) { SFX.tap(); R.susp = id || null; telaCaso(); document.getElementById('corpo').scrollTop = 0; },
    contestar(fid) { contestar(fid); },
    usar(pid) { usarProva(pid); },
    pista() { pedirPista(); },
    novaPista() { R.pistas++; SFX.tap(); pedirPista(); },
    dig(arg) { const [i, d] = arg.split(',').map(Number); R.en.dig[i] = (R.en.dig[i] + d + 10) % 10; SFX.tecla(); telaCaso(); },
    abrirCadeado() { if (R.en.dig.join('') === R.c.enigma.resposta) acertouEnigma(); else errouEnigma('O cadeado não abriu.'); },
    testarCifra() {
      const v = norm((document.getElementById('resp') || {}).value || '');
      if (!v) { toast('Digite uma resposta.'); return; }
      if (v === norm(R.c.enigma.resposta)) acertouEnigma(); else errouEnigma('Não é essa palavra.');
    },
    ouvirMorse() {
      const s = R.c.enigma.som; let t = 0; const a = ac(); if (!a) return;
      for (const ch of s) {
        if (ch === '.') { tone(620, 0.12, 'sine', 0.16, t); t += 0.24; }
        else if (ch === '-') { tone(620, 0.38, 'sine', 0.16, t); t += 0.5; }
        else if (ch === '/') t += 0.45;
      }
    },
    ord(id) {
      const seq = R.en.seq; if (seq.includes(id)) return;
      seq.push(id); SFX.tap();
      const e = R.c.enigma;
      if (seq.length === e.itens.length) {
        if (seq.join() === e.resposta.join()) { acertouEnigma(); return; }
        R.en.seq = []; errouEnigma('A ordem não bate com as datas das provas.');
      }
      telaCaso();
    },
    ordLimpa() { R.en.seq = []; telaCaso(); },
    travar() { if (Math.abs(R.en.f - R.c.enigma.alvo) < 0.03) acertouEnigma(); else errouEnigma('As ondas ainda não batem.'); },
    acu(arg) { const [k, i] = arg.split(':'); R.acusa[k] = +i; SFX.tap(); telaCaso(); },
    fechar() { fecharCaso(); },
    plantao() { P = { fase: 'intro' }; go('plantao'); },
    plantaoIni() { ac(); P = { fase: 'jogo', serie: 0, pontos: 0 }; SFX.abre(); novoChamado(); },
    plantaoSair() { fimPlantao('saiu', 'Você encerrou o plantão.'); },
    grade(arg) { const g = P.q.grade; g[arg] = ((g[arg] || 0) + 1) % 3; SFX.tecla(); const el = document.querySelector(`[data-arg="${arg}"].cel`); if (el) { const v = g[arg]; el.className = 'cel v' + v; el.textContent = v === 1 ? '✕' : v === 2 ? '●' : ''; } },
    plantaoAcusa(p) {
      p = +p;
      if (p === P.q.culp) {
        const rest = Math.max(0, P.limite - (Date.now() - P.t0) / 1000);
        const pts = 100 + Math.round(rest * 5) + (P.q.n === 4 ? 100 : 0);
        P.pontos += pts; P.serie++;
        if (P.pontos > S.plantao.melhor) { S.plantao.melhor = P.pontos; save(); }
        SFX.achou(); toast(`Certo! +${pts} pontos`, 'ok');
        if (P.serie === 4) setTimeout(() => toast('Agora com 4 suspeitos.'), 900);
        novoChamado();
      } else fimPlantao('erro', `Não era ${P.q.nomes[p]}. Era ${P.q.nomes[P.q.culp]}.`);
    }
  };

  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const f = A[el.dataset.act];
    if (f) { e.preventDefault(); f(el.dataset.arg, el, e); }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'freq' && R) { R.en.f = parseFloat(e.target.value); desenhaOnda(); if (Math.random() < 0.3) SFX.tecla(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'resp') { e.preventDefault(); A.testarCifra(); }
  });

  // teste: expõe para depuração
  window.__AO = { S, get R() { return R; }, A, gerarPlantao };
  render();
})();
