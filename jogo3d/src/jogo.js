/* Arquivo Oculto 3D: motor do jogo (Three.js r128). */
(function () {
  'use strict';
  const C = window.CASO, FICHAS = window.FICHAS_CODIGO, T3 = window.THREE;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const TOQUE = matchMedia('(pointer: coarse)').matches;

  /* ================= SAVE ================= */
  const KEY = 'arquivo-oculto-3d-v1';
  let S = { som: true, qual: TOQUE ? 'media' : 'alta', fichas: {}, feito: false, estrelas: 0, jogo: null, sens: 1 };
  try { const t = localStorage.getItem(KEY); if (t) S = Object.assign(S, JSON.parse(t)); } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  /* ================= SOM ================= */
  let AC = null, chuvaG = null;
  function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; }
  function tone(f, d, type, v, when, f2) {
    const a = ac(); if (!a || !S.som) return;
    const t = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(v || 0.1, t); g.gain.exponentialRampToValueAtTime(0.0008, t + d);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.05);
  }
  function ruido(d, v, when, freq, tipo) {
    const a = ac(); if (!a || !S.som) return;
    const t = a.currentTime + (when || 0), n = Math.floor(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), ch = b.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const s = a.createBufferSource(); s.buffer = b;
    const fl = a.createBiquadFilter(); fl.type = tipo || 'lowpass'; fl.frequency.value = freq || 800;
    const g = a.createGain(); g.gain.value = v || 0.2;
    s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(t);
  }
  function chuva() {
    const a = ac(); if (!a || chuvaG) return;
    const n = a.sampleRate * 3, b = a.createBuffer(1, n, a.sampleRate), ch = b.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(); s.buffer = b; s.loop = true;
    const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.4;
    chuvaG = a.createGain(); chuvaG.gain.value = S.som ? 0.035 : 0;
    s.connect(f); f.connect(chuvaG); chuvaG.connect(a.destination); s.start();
  }
  const SFX = {
    tap: () => tone(500, 0.05, 'square', 0.025),
    tecla: () => { tone(1500 + Math.random() * 400, 0.02, 'square', 0.02); ruido(0.03, 0.08, 0, 3000, 'highpass'); },
    achou: () => { tone(660, 0.12, 'triangle', 0.12); tone(990, 0.25, 'triangle', 0.1, 0.09); },
    erro: () => { tone(150, 0.25, 'sawtooth', 0.08); tone(110, 0.3, 'sawtooth', 0.07, 0.1); },
    contra: () => { ruido(0.2, 0.5, 0, 500); tone(880, 0.35, 'triangle', 0.12, 0.12); },
    carimbo: () => { ruido(0.25, 0.7, 0, 380); tone(70, 0.22, 'sine', 0.3); },
    vitoria: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.11, i * 0.12)),
    gato: () => { tone(760, 0.35, 'sine', 0.11, 0, 520); tone(900, 0.2, 'sine', 0.05, 0.05, 700); },
    porta: () => { tone(90, 0.5, 'sawtooth', 0.04, 0, 60); ruido(0.4, 0.15, 0, 300); },
    passo: () => ruido(0.07, 0.09, 0, 600),
    trovao: () => { ruido(2.6, 0.6, 0.15, 160); ruido(1.2, 0.4, 0.05, 400); },
    clique: () => { ruido(0.04, 0.4, 0, 2500, 'highpass'); tone(120, 0.06, 'square', 0.05); },
    luz: () => { tone(60, 0.8, 'sawtooth', 0.05); ruido(0.1, 0.3, 0, 4000, 'highpass'); [0.1, 0.25, 0.4].forEach(t => ruido(0.05, 0.25, t, 3000, 'highpass')); },
    pedra: () => { ruido(1.1, 0.35, 0, 220); tone(55, 1, 'sine', 0.15); }
  };

  /* ================= THREE: base ================= */
  const canvas = $('cv');
  const renderer = new T3.WebGLRenderer({ canvas, antialias: S.qual === 'alta', powerPreference: 'high-performance' });
  renderer.outputEncoding = T3.sRGBEncoding;
  const scene = new T3.Scene();
  scene.background = new T3.Color(0x06070a);
  scene.fog = new T3.Fog(0x06070a, 7, 24);
  const camera = new T3.PerspectiveCamera(64, 1, 0.05, 80);
  function qualidade() {
    const pr = { alta: Math.min(devicePixelRatio, 1.6), media: Math.min(devicePixelRatio, 1), baixa: 0.7 }[S.qual] || 1;
    renderer.setPixelRatio(pr);
    resize();
  }
  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.fov = w < h ? 72 : 62; camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);

  /* texturas desenhadas em canvas */
  function tex(w, h, draw, rep) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T3.CanvasTexture(c); t.encoding = T3.sRGBEncoding; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = T3.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
    return t;
  }
  let semente = 7; const rnd = () => (semente = (semente * 9301 + 49297) % 233280) / 233280;
  const madeira = (base) => (g, w, h) => {
    const n = 8, ph = h / n;
    for (let i = 0; i < n; i++) {
      const v = 0.82 + rnd() * 0.3; const [r, gg, b] = base;
      g.fillStyle = `rgb(${r * v | 0},${gg * v | 0},${b * v | 0})`; g.fillRect(0, i * ph, w, ph);
      const off = rnd() * w; g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(off, i * ph, 2, ph);
      g.fillRect(0, i * ph, w, 1.5);
      g.strokeStyle = 'rgba(0,0,0,.08)';
      for (let k = 0; k < 5; k++) { g.beginPath(); const y = i * ph + rnd() * ph; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + rnd() * 6 - 3, w * .6, y + rnd() * 6 - 3, w, y); g.stroke(); }
    }
  };
  const TX = {
    piso: tex(512, 512, madeira([120, 78, 48]), [3, 3]),
    pisoEsc: tex(512, 512, madeira([84, 54, 34]), [3, 3]),
    azulejo: tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = (i + j) % 2 ? '#d8d2c4' : '#2a2a2e'; g.fillRect(i * 32, j * 32, 32, 32); } g.strokeStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); } }, [4, 4]),
    cimento: tex(256, 256, (g, w, h) => { g.fillStyle = '#5a5650'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${rnd() > .5 ? '255,255,255' : '0,0,0'},${rnd() * .07})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 4, 2 + rnd() * 4); } }, [3, 3]),
    tapete: tex(256, 256, (g, w, h) => { g.fillStyle = '#5e1f1c'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9a24a'; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 2; g.strokeRect(28, 28, w - 56, h - 56); g.fillStyle = '#2b3a5a'; g.beginPath(); g.moveTo(w / 2, 50); g.lineTo(w - 50, h / 2); g.lineTo(w / 2, h - 50); g.lineTo(50, h / 2); g.fill(); g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(w / 2, h / 2, 18, 0, 7); g.fill(); })
  };
  function papelParede(cor, faixa) {
    return tex(256, 256, (g, w, h) => {
      g.fillStyle = cor; g.fillRect(0, 0, w, h);
      g.fillStyle = faixa; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 10, h * 0.62);
      g.fillStyle = 'rgba(255,255,255,.05)'; for (let x = 16; x < w; x += 32) for (let y = 10; y < h * .6; y += 26) { g.beginPath(); g.arc(x + 5, y, 3, 0, 7); g.fill(); }
      g.fillStyle = '#3a2416'; g.fillRect(0, h * 0.64, w, h * 0.36);
      g.fillStyle = '#4e3220'; for (let x = 8; x < w; x += 64) g.fillRect(x, h * 0.68, 48, h * 0.26);
      g.fillStyle = '#25170e'; g.fillRect(0, h * 0.62, w, 6); g.fillRect(0, h - 8, w, 8);
    });
  }
  const PAREDES = { hall: papelParede('#2e3b33', '#34443a'), biblioteca: papelParede('#3b2a26', '#45312c'), cozinha: papelParede('#c9c2b2', '#d6cfbf'), escritorio: papelParede('#24303f', '#2b394a'), sala: papelParede('#4a2a2e', '#563036'), deposito: tex(64, 64, g => { g.fillStyle = '#4b4842'; g.fillRect(0, 0, 64, 64); }) };

  const MCACHE = {};
  const M = (c, o) => {
    const k = (o && (o.map || o.emissive)) ? null : c + JSON.stringify(o || {});
    if (k && MCACHE[k]) return MCACHE[k];
    const m = new T3.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85, metalness: 0 }, o || {}));
    if (k) MCACHE[k] = m; return m;
  };
  const MAT = {
    madeira: M('#5a3a24'), madeiraClara: M('#8a6040'), escura: M('#2e1d12'), metal: M('#8a8a8a', { metalness: 0.7, roughness: 0.35 }),
    ouro: M('#c9a24a', { metalness: 0.9, roughness: 0.3 }), branco: M('#e8e2d4'), preto: M('#141414'), tecido: M('#6b2a2a'),
    tecidoVerde: M('#2f4a3a'), papel: M('#efe4cc'), vidro: M('#9fb4c8', { roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.35 }),
    pedra: M('#6b6560'), cinza: M('#7a7670'), fogo: new T3.MeshBasicMaterial({ color: 0xff8a2a })
  };

  /* ================= MUNDO ================= */
  const W = { cols: [], paredes: [], inter: [], uv: [], luzesSala: [], lampadas: [], janelas: [], anim: [] };
  const H = 3, TK = 0.18;
  function box(w, h, d, mat, x, y, z, par) { const m = new T3.Mesh(new T3.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); (par || scene).add(m); return m; }
  function cil(rt, rb, h, mat, x, y, z, seg, par) { const m = new T3.Mesh(new T3.CylinderGeometry(rt, rb, h, seg || 16), mat); m.position.set(x, y, z); (par || scene).add(m); return m; }
  function col(x, z, hx, hz) { const c = { x, z, hx, hz, on: true }; W.cols.push(c); return c; }
  function solido(m, pad) { const b = new T3.Box3().setFromObject(m); return col((b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2, (b.max.x - b.min.x) / 2 + (pad || 0), (b.max.z - b.min.z) / 2 + (pad || 0)); }

  const SALAS = [
    { id: 'biblioteca', nome: 'Biblioteca', x1: -10, x2: -4, z1: 2, z2: 8, piso: 'pisoEsc' },
    { id: 'hall', nome: 'Hall de entrada', x1: -4, x2: 4, z1: 2, z2: 8, piso: 'piso' },
    { id: 'cozinha', nome: 'Cozinha', x1: 4, x2: 10, z1: 2, z2: 8, piso: 'azulejo' },
    { id: 'escritorio', nome: 'Escritório', x1: -10, x2: -4, z1: -6, z2: 2, piso: 'pisoEsc' },
    { id: 'sala', nome: 'Sala de estar', x1: -4, x2: 4, z1: -6, z2: 2, piso: 'piso' },
    { id: 'deposito', nome: 'Depósito', x1: 4, x2: 10, z1: -6, z2: 2, piso: 'cimento' }
  ];
  function salaDe(x, z) {
    if (x > -8 && x < -6 && z > 1.8 && z < 2.75) return 'passagem';
    for (const s of SALAS) if (x >= s.x1 && x <= s.x2 && z >= s.z1 && z <= s.z2) return s.id;
    return 'hall';
  }
  const NOME_SALA = Object.fromEntries(SALAS.map(s => [s.id, s.nome])); NOME_SALA.passagem = 'Passagem secreta';

  // pisos e luzes por cômodo
  for (const s of SALAS) {
    const w = s.x2 - s.x1, d = s.z2 - s.z1;
    const t = TX[s.piso].clone(); t.needsUpdate = true; t.repeat.set(w / 2.4, d / 2.4);
    const p = new T3.Mesh(new T3.PlaneGeometry(w, d), M('#ffffff', { map: t, roughness: s.piso === 'azulejo' ? 0.4 : 0.8 }));
    p.rotation.x = -Math.PI / 2; p.position.set((s.x1 + s.x2) / 2, 0, (s.z1 + s.z2) / 2); scene.add(p);
    const L = { position: new T3.Vector3((s.x1 + s.x2) / 2, 2.75, (s.z1 + s.z2) / 2) };
    W.luzesSala.push({ id: s.id, pos: L.position, base: s.id === 'deposito' ? 0.7 : 1.05 });
    // lustre
    const g = new T3.Group(); g.position.copy(L.position); scene.add(g);
    cil(0.005, 0.005, 0.5, MAT.preto, 0, 0.1, 0, 6, g);
    const cup = new T3.Mesh(new T3.SphereGeometry(0.16, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#f2e2b0', { emissive: '#ffcf80', emissiveIntensity: 0, side: T3.DoubleSide }));
    cup.rotation.x = Math.PI; cup.position.y = -0.12; g.add(cup); W.lampadas.push(cup);
  }
  // paredes
  const matParede = {};
  function matDe(id, len) {
    const t = PAREDES[id].clone(); t.needsUpdate = true; t.wrapS = T3.RepeatWrapping; t.repeat.set(Math.max(1, len / 1.6), 1);
    return M('#ffffff', { map: t, roughness: 0.9 });
  }
  function seg(x1, z1, x2, z2, ida, idb) {
    const horiz = z1 === z2, len = horiz ? Math.abs(x2 - x1) : Math.abs(z2 - z1);
    if (len < 0.01) return;
    const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
    const mats = [];
    const ma = matDe(ida, len), mb = matDe(idb || ida, len), topo = MAT.escura;
    // BoxGeometry faces: +x,-x,+y,-y,+z,-z
    if (horiz) { mats.push(topo, topo, topo, topo, mb, ma); } else { mats.push(mb, ma, topo, topo, topo, topo); }
    const m = new T3.Mesh(new T3.BoxGeometry(horiz ? len : TK, H, horiz ? TK : len), mats);
    m.position.set(cx, H / 2, cz); scene.add(m); W.paredes.push(m);
    col(cx, cz, horiz ? len / 2 : TK / 2, horiz ? TK / 2 : len / 2);
  }
  // ida = lado de z menor/x menor, idb = lado de z maior/x maior
  function paredeZ(z, x1, x2, vaos, sala) {
    let cur = x1;
    for (const [a, b] of vaos) { seg(cur, z, a, z, sala(cur, a, -1), sala(cur, a, 1)); const lt = box(b - a, H - 2.35, TK, MAT.escura, (a + b) / 2, 2.35 + (H - 2.35) / 2, z); W.paredes.push(lt); cur = b; }
    seg(cur, z, x2, z, sala(cur, x2, -1), sala(cur, x2, 1));
  }
  function paredeX(x, z1, z2, vaos, sala) {
    let cur = z1;
    for (const [a, b] of vaos) { seg(x, cur, x, a, sala(cur, a, -1), sala(cur, a, 1)); const lt = box(TK, H - 2.35, b - a, MAT.escura, x, 2.35 + (H - 2.35) / 2, (a + b) / 2); W.paredes.push(lt); cur = b; }
    seg(x, cur, x, z2, sala(cur, z2, -1), sala(cur, z2, 1));
  }
  const sz = z => (a, b, lado) => salaDe((a + b) / 2, z + lado * 0.5);
  const sx = x => (a, b, lado) => salaDe(x + lado * 0.5, (a + b) / 2);
  paredeZ(-6, -10, 10, [], (a, b) => salaDe((a + b) / 2, -5.5));
  paredeZ(8, -10, 10, [[-0.8, 0.8]], (a, b) => salaDe((a + b) / 2, 7.5));
  paredeZ(2, -10, 10, [[-8, -6], [-1, 1]], sz(2));
  paredeX(-10, -6, 8, [], (a, b) => salaDe(-9.5, (a + b) / 2));
  paredeX(10, -6, 8, [[-3.6, -2.4]], (a, b) => salaDe(9.5, (a + b) / 2));
  paredeX(-4, -6, 8, [[-3, -1], [4, 6]], sx(-4));
  paredeX(4, -6, 8, [[-3, -1], [4, 6]], sx(4));
  // nicho da passagem
  seg(-8, 2, -8, 2.75, 'biblioteca'); seg(-6, 2, -6, 2.75, 'biblioteca');

  // portas
  function porta(x, z, eixo, larg, cor) {
    const piv = new T3.Group(); piv.position.set(x, 0, z); scene.add(piv);
    const folha = box(eixo === 'z' ? 0.07 : larg, 2.3, eixo === 'z' ? larg : 0.07, M(cor || '#4a2e1c'), eixo === 'z' ? 0 : larg / 2, 1.15, eixo === 'z' ? larg / 2 : 0, piv);
    box(0.05, 0.05, 0.12, MAT.ouro, eixo === 'z' ? 0.06 : larg - 0.15, 1.1, eixo === 'z' ? larg - 0.15 : 0.06, piv);
    for (let i = 0; i < 2; i++) box(eixo === 'z' ? 0.08 : larg * 0.7, 0.7, eixo === 'z' ? larg * 0.7 : 0.08, M('#3a2214'), eixo === 'z' ? 0 : larg / 2, 0.6 + i * 1.05, eixo === 'z' ? larg / 2 : 0, piv);
    W.paredes.push(folha);
    const c = eixo === 'z' ? col(x, z + larg / 2, 0.1, larg / 2) : col(x + larg / 2, z, larg / 2, 0.1);
    return { piv, c, folha };
  }
  const portaEsc = porta(-4, -3, 'z', 2, '#5a3620');
  porta(-0.8, 8, 'x', 1.6, '#3a2214');
  porta(10, -3.6, 'z', 1.2, '#4a4038');

  // janelas (com relâmpago)
  function janela(x, z, rotY) {
    const g = new T3.Group(); g.position.set(x, 1.65, z); g.rotation.y = rotY; scene.add(g);
    const vid = new T3.Mesh(new T3.PlaneGeometry(1.2, 1.4), new T3.MeshBasicMaterial({ color: 0x0b1424 })); g.add(vid); W.janelas.push(vid.material);
    box(1.34, 0.08, 0.06, MAT.escura, 0, 0.72, 0.02, g); box(1.34, 0.08, 0.06, MAT.escura, 0, -0.72, 0.02, g);
    box(0.08, 1.5, 0.06, MAT.escura, -0.64, 0, 0.02, g); box(0.08, 1.5, 0.06, MAT.escura, 0.64, 0, 0.02, g);
    box(0.05, 1.4, 0.05, MAT.escura, 0, 0, 0.03, g); box(1.2, 0.05, 0.05, MAT.escura, 0, 0, 0.03, g);
    const cort = M('#5e1f1c'); box(0.35, 1.9, 0.05, cort, -0.85, -0.1, 0.06, g); box(0.35, 1.9, 0.05, cort, 0.85, -0.1, 0.06, g);
  }
  janela(-2.4, 7.9, Math.PI); janela(2.4, 7.9, Math.PI); janela(-8.6, 7.9, Math.PI); janela(9.9, 6, -Math.PI / 2);
  janela(-9.9, -1.6, Math.PI / 2); janela(-3.2, -5.9, 0); janela(7, 7.9, Math.PI);

  /* ---------- interativos ---------- */
  const brilhoTex = tex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,236,170,1)'); r.addColorStop(0.35, 'rgba(255,210,120,.55)'); r.addColorStop(1, 'rgba(255,200,100,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  function inter(id, x, z, y, label, extra) {
    const sp = new T3.Sprite(new T3.SpriteMaterial({ map: brilhoTex, transparent: true, depthWrite: false, blending: T3.AdditiveBlending }));
    sp.position.set(x, y, z); sp.scale.set(0.22, 0.22, 0.22); scene.add(sp);
    const it = Object.assign({ id, x, z, y, label, sala: salaDe(x, z), r: 1.55, sp }, extra || {});
    W.inter.push(it); return it;
  }
  function relogioTex(h, m, cor, s) {
    s = s || 256;
    return tex(s, s, g => desenhaRelogio(g, s, h, m, cor));
  }
  function desenhaRelogio(g, s, h, m, cor) {
    g.fillStyle = '#2b1a10'; g.fillRect(0, 0, s, s);
    g.fillStyle = '#efe4cc'; g.beginPath(); g.arc(s / 2, s / 2, s * 0.46, 0, 7); g.fill();
    g.lineWidth = s * 0.03; g.strokeStyle = '#3b2a1c'; g.stroke();
    g.fillStyle = '#2b221d'; g.font = `bold ${s * 0.1}px Georgia`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.fillText(String(i), s / 2 + Math.sin(a) * s * 0.35, s / 2 - Math.cos(a) * s * 0.35); }
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r1 = s * 0.43, r2 = i % 5 ? s * 0.415 : s * 0.4; g.lineWidth = i % 5 ? 1 : 2.5; g.beginPath(); g.moveTo(s / 2 + Math.sin(a) * r1, s / 2 - Math.cos(a) * r1); g.lineTo(s / 2 + Math.sin(a) * r2, s / 2 - Math.cos(a) * r2); g.stroke(); }
    if (cor) { g.fillStyle = cor; g.beginPath(); g.arc(s / 2, s * 0.68, s * 0.05, 0, 7); g.fill(); }
    const mao = (ang, len, w) => { g.strokeStyle = '#1a1210'; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(s / 2, s / 2); g.lineTo(s / 2 + Math.sin(ang) * len, s / 2 - Math.cos(ang) * len); g.stroke(); };
    mao(((h % 12) + m / 60) / 12 * Math.PI * 2, s * 0.22, s * 0.035);
    mao(m / 60 * Math.PI * 2, s * 0.33, s * 0.022);
    g.fillStyle = '#1a1210'; g.beginPath(); g.arc(s / 2, s / 2, s * 0.03, 0, 7); g.fill();
  }
  function rotulo(txt, w, h, fundo, cor, fonte) {
    return tex(w, h, g => { g.fillStyle = fundo; g.fillRect(0, 0, w, h); g.fillStyle = cor; g.font = fonte || `bold ${h * 0.5}px Courier New`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2); });
  }
  function quadro(x, y, z, rotY, w, h, draw) {
    const g = new T3.Group(); g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
    box(w + 0.12, h + 0.12, 0.05, MAT.ouro, 0, 0, 0, g);
    const p = new T3.Mesh(new T3.PlaneGeometry(w, h), M('#fff', { map: tex(256, Math.round(256 * h / w), draw) })); p.position.z = 0.03; g.add(p);
    return g;
  }
  function plano(w, h, mat, x, y, z, rx, ry) { const p = new T3.Mesh(new T3.PlaneGeometry(w, h), mat); p.position.set(x, y, z); p.rotation.set(rx || 0, ry || 0, 0); scene.add(p); return p; }
  function livros(g, x0, y, z, larg, prof) {
    let x = x0; const cores = ['#6e2a20', '#2e4a6b', '#3a5a2e', '#7a5a2a', '#4a2a4a', '#2a2a2a', '#8a3a2a', '#c9a24a'];
    while (x < x0 + larg - 0.05) { const w = 0.04 + rnd() * 0.05, h = 0.22 + rnd() * 0.12; box(w, h, prof, M(cores[(rnd() * cores.length) | 0]), x + w / 2, y + h / 2, z, g); x += w + 0.005; }
  }
  function estante(x, z, rotY, larg, alt) {
    const g = new T3.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
    box(larg, alt, 0.06, MAT.escura, 0, alt / 2, -0.17, g);
    box(0.06, alt, 0.4, MAT.madeira, -larg / 2, alt / 2, 0, g); box(0.06, alt, 0.4, MAT.madeira, larg / 2, alt / 2, 0, g);
    for (let i = 0; i <= 4; i++) box(larg, 0.04, 0.4, MAT.madeira, 0, 0.05 + i * (alt - 0.1) / 4, 0, g);
    for (let i = 0; i < 4; i++) livros(g, -larg / 2 + 0.05, 0.07 + i * (alt - 0.1) / 4, 0, larg - 0.1, 0.28);
    return g;
  }
  function relogioParede(x, y, z, rotY, h, m, cor, r) {
    const g = new T3.Group(); g.position.set(x, y, z); g.rotation.y = rotY; scene.add(g);
    cil(r + 0.04, r + 0.04, 0.06, MAT.madeira, 0, 0, 0, 24, g).rotation.x = Math.PI / 2;
    const f = new T3.Mesh(new T3.CircleGeometry(r, 32), M('#fff', { map: relogioTex(h, m, cor) })); f.position.z = 0.035; g.add(f);
    return g;
  }

  /* ----- HALL ----- */
  { // relógio de pé (vermelho, 8h)
    const g = new T3.Group(); g.position.set(-3.45, 0, 2.55); g.rotation.y = Math.PI / 2; scene.add(g);
    box(0.6, 2.2, 0.4, MAT.madeira, 0, 1.1, 0, g); box(0.7, 0.2, 0.45, MAT.escura, 0, 2.25, 0, g);
    const f = new T3.Mesh(new T3.CircleGeometry(0.22, 32), M('#fff', { map: relogioTex(8, 0, C.relogios.hall.cor) })); f.position.set(0, 1.85, 0.205); g.add(f);
    box(0.36, 0.9, 0.02, MAT.vidro, 0, 1.05, 0.205, g);
    const pend = new T3.Group(); pend.position.set(0, 1.5, 0.15); g.add(pend);
    cil(0.008, 0.008, 0.55, MAT.ouro, 0, -0.28, 0, 6, pend); cil(0.08, 0.08, 0.02, MAT.ouro, 0, -0.58, 0, 20, pend).rotation.x = Math.PI / 2;
    solido(box(0.6, 0.1, 0.4, MAT.escura, -3.45, 0.05, 2.55));
    inter('relogioHall', -3.0, 2.6, 1.85, 'Relógio de pé');
  }
  plano(3.2, 2.2, M('#fff', { map: TX.tapete }), 0, 0.01, 5, -Math.PI / 2);
  { // cabideiro
    const g = new T3.Group(); g.position.set(3.4, 0, 7.3); scene.add(g);
    cil(0.03, 0.03, 1.8, MAT.escura, 0, 0.9, 0, 8, g); cil(0.22, 0.25, 0.04, MAT.escura, 0, 0.02, 0, 16, g);
    const casaco = cil(0.18, 0.28, 1.0, M('#2f3b52'), 0.12, 1.1, 0.05, 10, g); casaco.rotation.z = 0.08;
    cil(0.12, 0.2, 0.7, M('#6b4a2a'), -0.12, 1.25, -0.05, 10, g);
    col(3.4, 7.3, 0.25, 0.25);
    inter('casaco', 3.4, 7.0, 1.3, 'Casacos no cabideiro');
  }
  { // aparador + retrato
    const a = box(1.6, 0.85, 0.45, MAT.madeira, 2.6, 0.43, 2.35); solido(a);
    cil(0.12, 0.08, 0.3, M('#2e4a6b'), 2.2, 1.0, 2.35); quadro(2.6, 1.85, 2.11, 0, 1.0, 0.75, (g, w, h) => { g.fillStyle = '#3a4a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#d9b48a'; g.beginPath(); g.arc(w / 2, h * 0.4, 34, 0, 7); g.fill(); g.fillStyle = '#2a2a2a'; g.fillRect(w / 2 - 50, h * 0.6, 100, h); g.fillStyle = '#ddd'; g.fillRect(w / 2 - 34, h * 0.22, 68, 14); });
    inter('retratoHall', 2.6, 2.7, 1.85, 'Retrato');
  }
  inter('portaFrente', 0, 7.4, 1.4, 'Porta da frente');

  /* ----- BIBLIOTECA ----- */
  estante(-9.75, 3.7, Math.PI / 2, 2.6, 2.6); col(-9.75, 3.7, 0.25, 1.3);
  estante(-9.75, 6.7, Math.PI / 2, 2.2, 2.6); col(-9.75, 6.7, 0.25, 1.1);
  // estante da passagem
  const estPass = estante(-7, 2.97, 0, 2.4, 2.6);
  const colPass = col(-7, 2.97, 1.2, 0.22);
  // marca de mão UV no livro certo
  const maoUV = plano(0.1, 0.13, new T3.MeshBasicMaterial({ map: tex(64, 80, g => { g.fillStyle = '#c9a0ff'; g.beginPath(); g.ellipse(32, 52, 18, 22, 0, 0, 7); g.fill(); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(14 + i * 12, 18, 5, 14, (i - 1.5) * 0.15, 0, 7); g.fill(); } g.beginPath(); g.ellipse(52, 42, 5, 12, 0.8, 0, 7); g.fill(); }), transparent: true, depthWrite: false }), -6.6, 1.5, 3.2, 0, 0);
  maoUV.parent.remove(maoUV); estPass.add(maoUV); maoUV.position.set(0.35, 1.45, 0.215); W.uv.push(maoUV);
  inter('estante', -7, 3.4, 1.5, 'Estante grande');
  { // mesa de leitura + livro VOYNICH
    const t = box(1.6, 0.06, 0.9, MAT.madeiraClara, -6.5, 0.78, 5.7); solido(t, 0.05);
    [[-0.7, -0.38], [0.7, -0.38], [-0.7, 0.38], [0.7, 0.38]].forEach(([dx, dz]) => box(0.06, 0.76, 0.06, MAT.madeira, -6.5 + dx, 0.38, 5.7 + dz));
    const lv = box(0.32, 0.05, 0.24, M('#fff', { map: rotulo('VOYNICH', 128, 96, '#5a2a1c', '#d9b48a', 'bold 22px Georgia') }), -6.3, 0.835, 5.65); lv.rotation.y = 0.3;
    const lum = new T3.Group(); lum.position.set(-7, 0.81, 5.5); scene.add(lum);
    cil(0.08, 0.1, 0.03, MAT.ouro, 0, 0, 0, 12, lum); cil(0.01, 0.01, 0.4, MAT.ouro, 0, 0.2, 0, 6, lum); cil(0.06, 0.13, 0.12, MAT.tecidoVerde, 0, 0.42, 0, 12, lum);
    inter('mesaLeitura', -6.5, 5.1, 1.0, 'Mesa de leitura');
  }
  { // poltrona + gato
    const g = new T3.Group(); g.position.set(-8.6, 0, 7.1); g.rotation.y = Math.PI * 0.8; scene.add(g);
    box(0.9, 0.45, 0.85, MAT.tecido, 0, 0.3, 0, g); box(0.9, 0.8, 0.18, MAT.tecido, 0, 0.75, -0.36, g);
    box(0.16, 0.55, 0.8, MAT.tecido, -0.45, 0.52, 0, g); box(0.16, 0.55, 0.8, MAT.tecido, 0.45, 0.52, 0, g);
    col(-8.6, 7.1, 0.5, 0.5);
    // gato preto
    const gt = new T3.Group(); gt.position.set(0, 0.55, 0.05); g.add(gt);
    const pm = M('#0a0a0c', { roughness: 0.6 });
    const corpo = new T3.Mesh(new T3.SphereGeometry(0.16, 16, 12), pm); corpo.scale.set(1, 0.8, 1.4); gt.add(corpo);
    const cab = new T3.Mesh(new T3.SphereGeometry(0.1, 16, 12), pm); cab.position.set(0, 0.12, 0.2); gt.add(cab);
    [-1, 1].forEach(s => { const o = new T3.Mesh(new T3.ConeGeometry(0.035, 0.07, 4), pm); o.position.set(s * 0.05, 0.22, 0.2); gt.add(o); const olho = new T3.Mesh(new T3.SphereGeometry(0.016, 8, 6), new T3.MeshBasicMaterial({ color: 0xe8d34a })); olho.position.set(s * 0.035, 0.14, 0.29); gt.add(olho); });
    const rabo = cil(0.02, 0.025, 0.35, pm, 0.1, 0.02, -0.25, 6, gt); rabo.rotation.set(1.2, 0, 0.5);
    W.gato = gt;
    inter('gato', -8.4, 6.6, 0.9, 'Gato preto', { r: 1.4 });
  }
  relogioParede(-7, 2.05, 7.9, Math.PI, 3, 0, C.relogios.biblioteca.cor, 0.24);
  inter('relogioBib', -7, 7.3, 2.05, 'Relógio de parede');
  // pegadas UV na biblioteca e no escritório
  const pegadaTex = tex(32, 64, g => { g.fillStyle = '#d0aaff'; g.beginPath(); g.ellipse(16, 22, 11, 18, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(16, 52, 9, 10, 0, 0, 7); g.fill(); });
  const pegMat = new T3.MeshBasicMaterial({ map: pegadaTex, transparent: true, depthWrite: false, opacity: 0.9 });
  function rastro(pts) {
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1], d = Math.hypot(bx - ax, bz - az), n = Math.floor(d / 0.42), ang = Math.atan2(bx - ax, bz - az);
      for (let k = 0; k < n; k++) {
        const t = k / n, lado = (k % 2 ? 1 : -1) * 0.1, x = ax + (bx - ax) * t + Math.cos(ang) * lado, z = az + (bz - az) * t - Math.sin(ang) * lado;
        const p = plano(0.13, 0.26, pegMat, x, 0.012, z, -Math.PI / 2); p.rotation.z = ang + Math.PI; W.uv.push(p);
      }
    }
  }
  rastro([[-4.2, 5.1], [-5.6, 4.6], [-6.8, 3.4]]);
  rastro([[-7, 0.7], [-7.8, -0.8], [-9.0, -3.7]]);
  inter('pegadasBib', -5.6, 4.4, 0.3, 'Chão da biblioteca', { soUV: true });

  /* ----- PASSAGEM ----- */
  { const cx = box(0.26, 0.1, 0.18, MAT.madeiraClara, -7.5, 0.05, 2.35); cx.rotation.y = 0.4; box(0.26, 0.02, 0.18, M('#8a3a2a'), -7.5, 0.11, 2.35).rotation.y = 0.4; }
  const botao = cil(0.02, 0.02, 0.01, M('#d8d8d8', { metalness: 0.9, roughness: 0.2 }), -6.6, 0.01, 2.2, 12);
  inter('caixaCharutos', -7.4, 2.3, 0.4, 'Caixa de charutos', { r: 1.1 });
  inter('abotoadura', -6.6, 2.25, 0.25, 'Algo brilha no chão', { r: 1.0 });
  inter('fundoArmario', -7, 2.0, 1.2, 'Fundo de madeira', { r: 1.0 });

  /* ----- COZINHA ----- */
  { const bal = box(4.6, 0.9, 0.6, MAT.branco, 7, 0.45, 2.4); solido(bal); box(4.6, 0.05, 0.64, MAT.pedra, 7, 0.92, 2.4);
    for (let i = 0; i < 6; i++) box(0.68, 0.4, 0.02, M('#cfc8b8'), 5.1 + i * 0.76, 0.55, 2.71);
    box(4.6, 0.7, 0.35, MAT.branco, 7, 2.1, 2.2);
    const fog = box(0.9, 0.9, 0.62, M('#2b2b2b'), 9.3, 0.45, 2.4); box(0.9, 0.04, 0.62, MAT.metal, 9.3, 0.92, 2.4);
    const gel = box(0.85, 1.9, 0.7, M('#d8d2c4'), 9.5, 0.95, 7.5); solido(gel); box(0.05, 0.4, 0.05, MAT.metal, 9.1, 1.3, 7.15);
    inter('gaveta', 6.4, 3.0, 0.75, 'Gavetas do balcão');
    const mesa = box(1.6, 0.06, 1.0, MAT.madeiraClara, 6.8, 0.76, 5.4); solido(mesa, 0.05);
    [[-0.7, -0.42], [0.7, -0.42], [-0.7, 0.42], [0.7, 0.42]].forEach(([dx, dz]) => box(0.06, 0.74, 0.06, MAT.madeira, 6.8 + dx, 0.37, 5.4 + dz));
    plano(0.18, 0.07, M('#fff', { map: rotulo('1872', 128, 48, '#8a6040', '#4a2e1c', 'bold 30px Georgia') }), 7.3, 0.795, 5.7, -Math.PI / 2);
    inter('mesaCozinha', 6.8, 4.7, 1.0, 'Mesa da cozinha');
    relogioParede(9.89, 2.1, 5, -Math.PI / 2, 3, 17, null, 0.2);
    inter('relogioCoz', 9.3, 5, 2.1, 'Relógio elétrico');
  }

  /* ----- DEPÓSITO ----- */
  { const qd = box(0.08, 0.7, 0.55, M('#5a5a55', { metalness: 0.5, roughness: 0.5 }), 9.9, 1.4, -0.6); W.quadroLuz = qd;
    box(0.02, 0.6, 0.45, M('#2a2a2a'), 9.85, 1.4, -0.6);
    inter('quadroLuz', 9.2, -0.6, 1.4, 'Quadro de luz');
    const bota = M('#3a2614'); box(0.12, 0.25, 0.3, bota, 9.2, 0.13, -2.0); box(0.12, 0.25, 0.3, bota, 9.42, 0.13, -1.95);
    plano(0.7, 0.5, M('#3a2a1a', { transparent: true, opacity: 0.7 }), 9.3, 0.011, -2.4, -Math.PI / 2);
    inter('botas', 9.0, -2.0, 0.5, 'Botas', { r: 1.3 });
    inter('portaFundos', 9.4, -3.0, 1.3, 'Porta dos fundos');
    for (const [x, z, s] of [[5, -5.3, 0.7], [5.8, -5.4, 0.55], [5.1, -4.5, 0.5], [8.8, -5.3, 0.8]]) { solido(box(s, s, s, M('#8a6a44'), x, s / 2, z)); }
    const pr = box(2.2, 0.04, 0.5, MAT.madeira, 7.2, 1.3, -5.7); box(2.2, 0.04, 0.5, MAT.madeira, 7.2, 0.6, -5.7); solido(box(2.2, 1.5, 0.05, MAT.escura, 7.2, 0.75, -5.93));
    const radio = box(0.45, 0.28, 0.2, M('#6b4a2a'), 6.9, 1.46, -5.7); box(0.2, 0.18, 0.01, M('#c9b37e'), 6.82, 1.46, -5.59);
    plano(0.12, 0.04, M('#fff', { map: rotulo('6EQUJ5', 128, 40, '#efe4cc', '#2b221d', 'bold 26px Courier New') }), 7.05, 1.39, -5.594);
    inter('radio', 6.9, -5.0, 1.5, 'Rádio velho');
  }

  /* ----- SALA ----- */
  let fogoL;
  { const lar = new T3.Group(); lar.position.set(0, 0, -5.8); scene.add(lar);
    box(2.2, 1.3, 0.4, MAT.pedra, 0, 0.65, 0, lar); box(2.5, 0.1, 0.5, M('#4a4540'), 0, 1.35, 0.03, lar); box(1.1, 0.8, 0.42, MAT.preto, 0, 0.45, 0.02, lar);
    const chama = new T3.Mesh(new T3.ConeGeometry(0.18, 0.45, 8), MAT.fogo); chama.position.set(0, 0.3, 0.12); lar.add(chama); W.chama = chama;
    fogoL = new T3.PointLight(0xff7a2a, 1.1, 7, 1.8); fogoL.position.set(0, 0.6, -5.2); scene.add(fogoL);
    col(0, -5.8, 1.25, 0.3);
    // relógio da lareira (verde, 1h)
    const rg = new T3.Group(); rg.position.set(0.75, 1.4, -5.7); scene.add(rg);
    box(0.36, 0.4, 0.16, MAT.madeira, 0, 0.2, 0, rg);
    const f = new T3.Mesh(new T3.CircleGeometry(0.13, 32), M('#fff', { map: relogioTex(1, 0, C.relogios.sala.cor) })); f.position.set(0, 0.22, 0.081); rg.add(f);
    inter('relogioSala', 0.75, -5.0, 1.6, 'Relógio da lareira');
    quadro(-1.6, 1.9, -5.9, 0, 1.1, 0.8, (g, w, h) => { g.fillStyle = '#1e2a3a'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(w * 0.7, h * 0.3, 18, 0, 7); g.fill(); g.fillStyle = '#0d1520'; g.beginPath(); g.moveTo(0, h); g.lineTo(w * 0.3, h * 0.5); g.lineTo(w * 0.6, h * 0.8); g.lineTo(w, h * 0.45); g.lineTo(w, h); g.fill(); });
  }
  { const sof = new T3.Group(); sof.position.set(0, 0, -2.4); scene.add(sof);
    box(2.2, 0.42, 0.9, MAT.tecidoVerde, 0, 0.3, 0, sof); box(2.2, 0.6, 0.2, MAT.tecidoVerde, 0, 0.75, 0.38, sof); box(0.2, 0.55, 0.9, MAT.tecidoVerde, -1.1, 0.48, 0, sof); box(0.2, 0.55, 0.9, MAT.tecidoVerde, 1.1, 0.48, 0, sof);
    col(0, -2.4, 1.2, 0.48);
    const mc = box(1.1, 0.05, 0.6, MAT.madeira, 0, 0.42, -3.6); solido(mc, 0.05); box(0.9, 0.38, 0.45, MAT.escura, 0, 0.2, -3.6);
    for (const dx of [-0.25, 0.05, 0.3]) { cil(0.025, 0.025, 0.18, MAT.branco, dx, 0.54, -3.6, 8); const ch = new T3.Mesh(new T3.ConeGeometry(0.015, 0.04, 6), MAT.fogo); ch.position.set(dx, 0.66, -3.6); scene.add(ch); }
  }
  { // piano + banco (chave)
    const p = new T3.Group(); p.position.set(2.9, 0, -5.3); scene.add(p);
    box(1.5, 1.25, 0.6, MAT.preto, 0, 0.63, 0, p); box(1.5, 0.06, 0.3, MAT.preto, 0, 0.75, 0.42, p); box(1.3, 0.03, 0.18, MAT.branco, 0, 0.79, 0.45, p);
    for (let i = 0; i < 12; i++) box(0.03, 0.03, 0.1, MAT.preto, -0.55 + i * 0.1, 0.81, 0.42, p);
    col(2.9, -5.3, 0.78, 0.4);
    const banco = box(0.8, 0.45, 0.35, MAT.preto, 2.9, 0.23, -4.45); solido(banco);
    inter('banco', 2.9, -3.9, 0.5, 'Banco do piano', { r: 1.3 });
  }
  { const mesinha = cil(0.3, 0.3, 0.04, MAT.madeira, -3.3, 0.6, 0.8, 20); cil(0.04, 0.04, 0.6, MAT.madeira, -3.3, 0.3, 0.8, 8); col(-3.3, 0.8, 0.32, 0.32);
    box(0.2, 0.04, 0.14, M('#2a3a5a'), -3.25, 0.64, 0.8).rotation.y = 0.6;
    inter('livroHeitor', -3.3, 0.2, 0.75, 'Livro na mesinha', { r: 1.2 });
    const pol = new T3.Group(); pol.position.set(-3.1, 0, -0.6); pol.rotation.y = Math.PI * 0.6; scene.add(pol);
    box(0.85, 0.42, 0.8, M('#6b4a2a'), 0, 0.3, 0, pol); box(0.85, 0.75, 0.16, M('#6b4a2a'), 0, 0.72, -0.34, pol); col(-3.1, -0.6, 0.45, 0.45);
  }
  inter('portaEsc', -3.5, -2, 1.3, 'Porta do escritório', { r: 1.4 });

  /* ----- ESCRITÓRIO ----- */
  { const mesa = new T3.Group(); mesa.position.set(-6.6, 0, -3.3); scene.add(mesa);
    box(1.8, 0.07, 0.9, MAT.madeira, 0, 0.78, 0, mesa); box(0.5, 0.74, 0.85, MAT.madeira, -0.6, 0.37, 0, mesa); box(0.5, 0.74, 0.85, MAT.madeira, 0.6, 0.37, 0, mesa);
    for (let i = 0; i < 3; i++) { box(0.44, 0.2, 0.02, MAT.madeiraClara, 0.6, 0.6 - i * 0.24, 0.43, mesa); box(0.08, 0.02, 0.03, MAT.ouro, 0.6, 0.6 - i * 0.24, 0.45, mesa); }
    box(0.3, 0.005, 0.22, MAT.papel, -0.2, 0.82, 0.1, mesa).rotation.y = -0.2; box(0.22, 0.005, 0.16, M('#f5e27a'), 0.25, 0.82, -0.05, mesa).rotation.y = 0.3;
    col(-6.6, -3.3, 0.95, 0.5);
    const cad = new T3.Group(); cad.position.set(-6.6, 0, -4.2); scene.add(cad);
    box(0.5, 0.06, 0.5, MAT.tecido, 0, 0.5, 0, cad); box(0.5, 0.6, 0.06, MAT.tecido, 0, 0.85, -0.22, cad);
    inter('mesaEsc', -6.6, -2.6, 0.9, 'Escrivaninha');
    inter('gavetaEsc', -6.0, -2.55, 0.55, 'Gaveta trancada', { r: 1.2 });
  }
  { // cofre aberto
    const g = new T3.Group(); g.position.set(-9.55, 0, -4.6); g.rotation.y = Math.PI / 2; scene.add(g);
    box(0.7, 0.9, 0.6, M('#3a3e44', { metalness: 0.6, roughness: 0.4 }), 0, 0.45, 0, g); box(0.5, 0.6, 0.02, MAT.preto, 0, 0.5, 0.3, g);
    const p = new T3.Group(); p.position.set(0.3, 0.5, 0.31); p.rotation.y = 1.9; g.add(p); box(0.55, 0.65, 0.06, M('#4a4f56', { metalness: 0.6, roughness: 0.4 }), -0.27, 0, 0, p);
    cil(0.07, 0.07, 0.03, MAT.metal, -0.27, 0, 0.04, 16, p).rotation.x = Math.PI / 2;
    col(-9.55, -4.6, 0.35, 0.4);
    quadro(-9.9, 1.75, -3.5, Math.PI / 2, 0.6, 0.75, (g2, w, h) => { g2.fillStyle = '#c9b8a0'; g2.fillRect(0, 0, w, h); g2.fillStyle = '#5a4a3a'; g2.beginPath(); g2.arc(w * 0.35, h * 0.35, 30, 0, 7); g2.arc(w * 0.65, h * 0.35, 30, 0, 7); g2.fill(); g2.fillStyle = '#efefef'; g2.fillRect(w * 0.5, h * 0.48, w * 0.4, h); g2.fillStyle = '#2a2a2a'; g2.fillRect(w * 0.1, h * 0.48, w * 0.4, h); g2.fillStyle = '#2b221d'; g2.font = 'bold 26px Georgia'; g2.textAlign = 'center'; g2.fillText('12/06/58', w / 2, h - 18); });
    inter('cofre', -8.9, -4.4, 0.9, 'Cofre');
  }
  relogioParede(-9.89, 2.1, -0.6, Math.PI / 2, 6, 0, C.relogios.escritorio.cor, 0.22);
  inter('relogioEsc', -9.3, -0.6, 2.1, 'Relógio de parede');
  { // máquina de escrever
    const t = box(0.7, 0.05, 0.5, MAT.madeira, -8.3, 0.72, -5.4); box(0.05, 0.7, 0.05, MAT.madeira, -8.3, 0.36, -5.4); solido(t, 0.05);
    box(0.4, 0.14, 0.3, M('#1d1d1d', { metalness: 0.4, roughness: 0.4 }), -8.3, 0.82, -5.4); cil(0.03, 0.03, 0.45, MAT.preto, -8.3, 0.93, -5.5, 10).rotation.z = Math.PI / 2;
    box(0.2, 0.005, 0.26, MAT.papel, -8.3, 1.0, -5.55).rotation.x = -1.2;
    inter('maquina', -8.3, -4.8, 1.0, 'Máquina de escrever');
  }
  estante(-5.2, -5.75, 0, 1.4, 2.2); col(-5.2, -5.75, 0.7, 0.25);
  // armário (entre escritório e passagem)
  const armario = new T3.Group(); armario.position.set(-7, 0, 1.4); scene.add(armario);
  box(1.6, 2.2, 0.7, MAT.madeira, 0, 1.1, 0, armario); box(0.02, 2.0, 0.02, MAT.escura, 0, 1.1, -0.36, armario);
  box(0.06, 0.15, 0.04, MAT.ouro, -0.1, 1.1, -0.37, armario); box(0.06, 0.15, 0.04, MAT.ouro, 0.1, 1.1, -0.37, armario);
  const colArm = col(-7, 1.4, 0.8, 0.36);
  inter('armario', -7, 0.6, 1.2, 'Armário');

  /* ================= PERSONAGENS ================= */
  function boneco(o) {
    const g = new T3.Group();
    const mc = M(o.casaco), mp = M(o.calca), ms = M(o.pele, { roughness: 0.7 }), mh = M(o.cabelo || '#222');
    const perna = (s) => { const p = new T3.Group(); p.position.set(s * 0.1, 0.86, 0); g.add(p); box(0.15, 0.8, 0.17, mp, 0, -0.42, 0, p); box(0.16, 0.08, 0.28, M('#1a1410'), 0, -0.84, 0.05, p); return p; };
    const pe = perna(-1), pd = perna(1);
    box(0.46, 0.6, 0.27, mc, 0, 1.2, 0, g);
    if (o.saia) cil(0.24, 0.34, 0.55, mc, 0, 0.72, 0, 12, g);
    else if (o.sobretudo) cil(0.25, 0.31, 0.5, mc, 0, 0.78, 0, 12, g);
    box(0.47, 0.06, 0.28, M('#2a1a10'), 0, 0.92, 0, g);
    const braco = (s) => { const p = new T3.Group(); p.position.set(s * 0.29, 1.46, 0); g.add(p); box(0.12, 0.58, 0.14, mc, 0, -0.28, 0, p); box(0.1, 0.1, 0.1, ms, 0, -0.6, 0, p); return p; };
    const be = braco(-1), bd = braco(1);
    box(0.1, 0.08, 0.1, ms, 0, 1.53, 0, g);
    const cab = new T3.Mesh(new T3.SphereGeometry(0.15, 18, 14), ms); cab.scale.set(1, 1.12, 1); cab.position.y = 1.7; g.add(cab);
    [-1, 1].forEach(s => { const e = new T3.Mesh(new T3.SphereGeometry(0.018, 8, 6), MAT.preto); e.position.set(s * 0.05, 1.72, 0.135); g.add(e); });
    if (o.chapeu) { cil(0.27, 0.27, 0.025, M(o.chapeu), 0, 1.82, 0, 24, g); cil(0.14, 0.16, 0.17, M(o.chapeu), 0, 1.91, 0, 20, g); cil(0.165, 0.165, 0.04, M('#1a1210'), 0, 1.86, 0, 20, g); }
    else { const c = new T3.Mesh(new T3.SphereGeometry(0.155, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2.1), mh); c.position.set(0, 1.71, -0.01); g.add(c); }
    if (o.coque) { const q = new T3.Mesh(new T3.SphereGeometry(0.07, 12, 10), mh); q.position.set(0, 1.86, -0.08); g.add(q); }
    if (o.gola) { box(0.5, 0.12, 0.3, mc, 0, 1.5, 0, g); }
    return { g, pe, pd, be, bd, cab, fase: Math.random() * 6 };
  }
  function animar(b, t, vel) {
    const a = Math.sin(t * 9.5 + b.fase) * 0.6 * vel;
    b.pe.rotation.x = a; b.pd.rotation.x = -a; b.be.rotation.x = -a * 0.8; b.bd.rotation.x = a * 0.8;
    b.g.children.forEach(() => { });
    b.g.position.y = Math.abs(Math.sin(t * 9.5 + b.fase)) * 0.04 * vel;
    if (vel < 0.05) { const r = Math.sin(t * 1.6 + b.fase) * 0.012; b.be.rotation.x = r; b.bd.rotation.x = -r; }
  }
  const jog = boneco({ casaco: '#8a7350', calca: '#2a2620', pele: '#c68a5e', chapeu: '#2b1f17', sobretudo: true, gola: true });
  scene.add(jog.g);
  const NPC = {};
  const posNPC = { rodrigo: [-2.2, -4.2, 0.6], celeste: [2.3, -3.4, -0.9], heitor: [-2.2, 0.4, 2.2] };
  C.suspeitos.forEach(s => {
    const b = boneco(Object.assign({ coque: s.id === 'celeste' }, s.cor));
    const [x, z, r] = posNPC[s.id]; b.g.position.set(x, 0, z); b.g.rotation.y = r; scene.add(b.g);
    NPC[s.id] = b; col(x, z, 0.25, 0.25);
    inter('npc_' + s.id, x, z + 0.0, 2.15, 'Conversar com ' + s.nome.split(' ')[0], { r: 1.7, npc: s.id });
  });

  /* ---------- juntar o que não se mexe (menos chamadas de desenho) ---------- */
  (function juntaEstaticos() {
    const din = new Set([estPass, armario, portaEsc.piv, jog.g, W.gato, W.chama, ...Object.values(NPC).map(b => b.g), ...W.uv, ...W.lampadas]);
    scene.updateMatrixWorld(true);
    const grupos = new Map(), sair = [];
    const poe = (mat, g, ini, cnt) => { if (!grupos.has(mat)) grupos.set(mat, []); grupos.get(mat).push({ g, ini, cnt }); };
    scene.traverse(o => {
      if (!o.isMesh || !o.geometry.attributes.uv) return;
      for (let a = o; a; a = a.parent) if (din.has(a)) return;
      const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld);
      if (Array.isArray(o.material)) g.groups.forEach(gr => poe(o.material[gr.materialIndex], g, gr.start, gr.count));
      else poe(o.material, g, 0, g.attributes.position.count);
      sair.push(o);
    });
    for (const [mat, lista] of grupos) {
      const n = lista.reduce((t, p) => t + p.cnt, 0);
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2); let i = 0;
      lista.forEach(({ g, ini, cnt }) => {
        const A = g.attributes;
        pos.set(A.position.array.subarray(ini * 3, (ini + cnt) * 3), i * 3); nor.set(A.normal.array.subarray(ini * 3, (ini + cnt) * 3), i * 3); uv.set(A.uv.array.subarray(ini * 2, (ini + cnt) * 2), i * 2); i += cnt;
      });
      const geo = new T3.BufferGeometry();
      geo.setAttribute('position', new T3.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T3.BufferAttribute(nor, 3)); geo.setAttribute('uv', new T3.BufferAttribute(uv, 2));
      geo.computeBoundingSphere();
      scene.add(new T3.Mesh(geo, mat));
    }
    sair.forEach(m => m.parent.remove(m)); // continuam valendo para o raio da câmera
  })();

  /* ---------- luzes globais ---------- */
  const hemi = new T3.HemisphereLight(0x8a9ac0, 0x20160e, 0.1); scene.add(hemi);
  const raio = new T3.DirectionalLight(0xaab8ff, 0); raio.position.set(4, 10, 12); scene.add(raio);
  const lanterna = new T3.SpotLight(0xfff0d0, 2.4, 15, 0.42, 0.55, 1.3); scene.add(lanterna); scene.add(lanterna.target);
  const apoio = new T3.PointLight(0xc8d4ff, 0.55, 5, 1.6); scene.add(apoio);
  const luzTeto = new T3.PointLight(0xffd6a0, 0, 11, 1.5); scene.add(luzTeto);
  function luzDoComodo(sid) {
    const l = W.luzesSala.find(x => x.id === sid) || W.luzesSala.find(x => x.id === 'hall');
    luzTeto.position.copy(l.pos); luzTeto.intensity = G && tem('flags', 'luz') ? l.base : 0;
  }

  /* ================= ESTADO DO JOGO ================= */
  let G = null;
  function novoJogo() {
    G = { flags: [], provas: [], itens: [], notas: [], contra: [], falou: [], vistos: [], erros: 0, pistas: 0, coracoes: 3, x: 0, z: 6.6, yaw: 0, ini: Date.now(), ordem: null };
    G.ordem = {}; ['quem', 'como', 'porque'].forEach(k => G.ordem[k] = embaralha(C.acusar[k].o.map((_, i) => i)));
  }
  function embaralha(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const tem = (lista, v) => G[lista].includes(v);
  const add = (lista, v) => { if (!G[lista].includes(v)) { G[lista].push(v); return true; } return false; };
  function salvaJogo() { if (!G) return; G.x = jog.g.position.x; G.z = jog.g.position.z; G.yaw = cam.yaw; S.jogo = G; save(); }
  function aplicaMundo() {
    const luz = tem('flags', 'luz');
    luzDoComodo(salaAtual || 'hall');
    W.lampadas.forEach(m => m.material.emissiveIntensity = luz ? 1.4 : 0);
    hemi.intensity = luz ? 0.42 : 0.16;
    if (tem('flags', 'portaEsc')) { portaEsc.piv.rotation.y = -Math.PI / 2 * 0.92; portaEsc.c.on = false; }
    if (tem('flags', 'passagem')) { estPass.position.x = -5.25; colPass.x = -5.25; }
    if (tem('flags', 'armario')) { armario.position.x = -8.5; armario.rotation.y = 0; colArm.x = -8.5; }
  }

  /* ================= CÂMERA E CONTROLES ================= */
  const cam = { yaw: Math.PI, pitch: 0.32, dist: 3.1, fp: false };
  const input = { x: 0, z: 0, kx: 0, kz: 0, run: false };
  let joyId = null, lookId = null, joyO = null, lookP = null;
  const joy = $('joy'), joyK = $('joyk');
  canvas.addEventListener('pointerdown', e => {
    if (!jogando()) return;
    ac();
    if (e.pointerType !== 'mouse' && e.clientX < innerWidth * 0.45 && joyId === null) {
      joyId = e.pointerId; joyO = { x: e.clientX, y: e.clientY };
      joy.style.left = (e.clientX - 60) + 'px'; joy.style.top = (e.clientY - 60) + 'px'; joy.classList.add('on');
    } else if (lookId === null) { lookId = e.pointerId; lookP = { x: e.clientX, y: e.clientY }; }
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (e.pointerId === joyId) {
      let dx = e.clientX - joyO.x, dy = e.clientY - joyO.y; const d = Math.hypot(dx, dy), m = 50;
      if (d > m) { dx = dx / d * m; dy = dy / d * m; }
      input.x = dx / m; input.z = dy / m;
      joyK.style.transform = `translate(${dx}px,${dy}px)`;
    } else if (e.pointerId === lookId) {
      const k = (e.pointerType === 'mouse' ? 0.005 : 0.007) * S.sens;
      cam.yaw -= (e.clientX - lookP.x) * k; cam.pitch += (e.clientY - lookP.y) * k * (cam.fp ? -1 : 1);
      cam.pitch = cam.fp ? Math.max(-1.2, Math.min(1.2, cam.pitch)) : Math.max(0.05, Math.min(1.05, cam.pitch));
      lookP = { x: e.clientX, y: e.clientY };
    }
  });
  const solta = e => {
    if (e.pointerId === joyId) { joyId = null; input.x = input.z = 0; joyK.style.transform = ''; joy.classList.remove('on'); }
    if (e.pointerId === lookId) lookId = null;
  };
  canvas.addEventListener('pointerup', solta); canvas.addEventListener('pointercancel', solta);
  const teclas = {};
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    teclas[e.code] = true;
    if (!jogando()) return;
    if (e.code === 'KeyE' || e.code === 'Enter') { e.preventDefault(); acao(); }
    if (e.code === 'KeyF') trocaLuz();
    if (e.code === 'KeyV') trocaCam();
    if (e.code === 'Tab') { e.preventDefault(); abreDossie(); }
  });
  addEventListener('keyup', e => { teclas[e.code] = false; });
  function lerTeclas() {
    input.kx = (teclas.KeyD || teclas.ArrowRight ? 1 : 0) - (teclas.KeyA || teclas.ArrowLeft ? 1 : 0);
    input.kz = (teclas.KeyS || teclas.ArrowDown ? 1 : 0) - (teclas.KeyW || teclas.ArrowUp ? 1 : 0);
    input.run = !!(teclas.ShiftLeft || teclas.ShiftRight);
  }

  /* ================= LOOP ================= */
  const ray = new T3.Raycaster();
  let tPrev = performance.now(), tempo = 0, proxRaio = 6, raioT = 0, passoT = 0, alvo = null, modo = 'titulo', luzUV = false, salaAtual = '', salvaT = 0;
  function jogando() { return modo === 'jogo' && !overlayAberto(); }
  function colide(p, r) {
    for (let it = 0; it < 3; it++) for (const c of W.cols) {
      if (!c.on) continue;
      const qx = Math.max(c.x - c.hx, Math.min(p.x, c.x + c.hx)), qz = Math.max(c.z - c.hz, Math.min(p.z, c.z + c.hz));
      const dx = p.x - qx, dz = p.z - qz, d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        if (d2 > 1e-8) { const d = Math.sqrt(d2), f = (r - d) / d; p.x += dx * f; p.z += dz * f; }
        else { // dentro: empurra pelo eixo menor
          const ox = c.hx - Math.abs(p.x - c.x) + r, oz = c.hz - Math.abs(p.z - c.z) + r;
          if (ox < oz) p.x += Math.sign(p.x - c.x || 1) * ox; else p.z += Math.sign(p.z - c.z || 1) * oz;
        }
      }
    }
  }
  let fpsT = 0, fpsN = 0, autoQ = false;
  function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - tPrev) / 1000); tPrev = now; tempo += dt;
    if (modo === 'jogo') passoJogo(dt); else passoTitulo(dt);
    // celular fraco: baixa a qualidade sozinho uma vez
    if (modo === 'jogo' && !overlayAberto() && !autoQ && S.qual !== 'baixa') {
      fpsT += dt; fpsN++;
      if (fpsT > 4) { if (fpsN / fpsT < 24) { autoQ = true; S.qual = S.qual === 'alta' ? 'media' : 'baixa'; save(); qualidade(); toast('Qualidade ajustada para o seu celular.'); } fpsT = 0; fpsN = 0; }
    } else { fpsT = 0; fpsN = 0; }
    // ambiente
    if (W.chama) { const f = 1 + Math.sin(tempo * 13) * 0.08 + Math.sin(tempo * 7.3) * 0.06; W.chama.scale.set(f, 1 + Math.sin(tempo * 9) * 0.12, f); fogoL.intensity = 1.0 + Math.sin(tempo * 11) * 0.15 + Math.random() * 0.08; }
    proxRaio -= dt;
    if (proxRaio <= 0) { raioT = 0.5; proxRaio = 9 + Math.random() * 14; if (modo === 'jogo' || modo === 'titulo') SFX.trovao(); }
    if (raioT > 0) {
      raioT -= dt; const k = raioT > 0.38 || (raioT < 0.28 && raioT > 0.2) ? 1 : 0;
      raio.intensity = k * 1.6; W.janelas.forEach(m => m.color.setHex(k ? 0xb8c8ff : 0x0b1424));
    }
    if (W.gato) W.gato.rotation.y = Math.sin(tempo * 0.7) * 0.25;
    W.inter.forEach(it => { if (it.sp.visible) { const s = 0.18 + Math.sin(tempo * 4 + it.x) * 0.05; it.sp.scale.set(s, s, s); } });
    renderer.render(scene, camera);
  }
  function passoTitulo(dt) {
    const a = tempo * 0.12;
    camera.position.set(Math.sin(a) * 2.5, 1.7, 3.2 + Math.cos(a) * 1.2);
    camera.lookAt(-2.5, 1.3, 2.6);
    lanterna.position.copy(camera.position); lanterna.target.position.set(-3.4, 1.4, 2.6);
    jog.g.visible = false;
  }
  function passoJogo(dt) {
    lerTeclas();
    let ix = input.x + input.kx, iz = input.z + input.kz;
    const mag = Math.min(1, Math.hypot(ix, iz));
    if (!jogando()) { ix = iz = 0; }
    const fx = -Math.sin(cam.yaw), fz = -Math.cos(cam.yaw), rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);
    let mx = fx * -iz + rx * ix, mz = fz * -iz + rz * ix; const ml = Math.hypot(mx, mz);
    const vel = (input.run ? 4.2 : 2.7) * (ml > 0.01 ? Math.min(1, mag) : 0);
    const p = jog.g.position;
    if (ml > 0.01) {
      mx /= ml; mz /= ml;
      p.x += mx * vel * dt; p.z += mz * vel * dt;
      const ang = Math.atan2(mx, mz); let d = ang - jog.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); jog.g.rotation.y += d * Math.min(1, dt * 12);
      passoT -= dt * vel; if (passoT <= 0) { SFX.passo(); passoT = 0.62; }
    }
    colide(p, 0.28);
    animar(jog, tempo, vel / 2.7);
    // NPCs olham para o jogador
    for (const id in NPC) {
      const b = NPC[id]; animar(b, tempo, 0);
      const dx = p.x - b.g.position.x, dz = p.z - b.g.position.z;
      if (dx * dx + dz * dz < 9) { const a = Math.atan2(dx, dz); let d = a - b.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); b.g.rotation.y += d * Math.min(1, dt * 4); }
    }
    // câmera
    const cabeca = new T3.Vector3(p.x, 1.62, p.z);
    if (cam.fp) {
      jog.g.visible = false;
      camera.position.set(p.x - Math.sin(jog.g.rotation.y) * 0.05, 1.66, p.z);
      const d = new T3.Vector3(-Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), -Math.cos(cam.yaw) * Math.cos(cam.pitch));
      camera.lookAt(camera.position.clone().add(d));
      if (ml > 0.01) jog.g.rotation.y = Math.atan2(mx, mz);
    } else {
      jog.g.visible = true;
      const off = new T3.Vector3(Math.sin(cam.yaw) * Math.cos(cam.pitch), Math.sin(cam.pitch), Math.cos(cam.yaw) * Math.cos(cam.pitch));
      let dist = cam.dist;
      ray.set(cabeca, off); ray.far = cam.dist + 0.3;
      const hit = ray.intersectObjects(W.paredes, false)[0];
      if (hit) dist = Math.max(0.35, hit.distance - 0.25);
      const des = cabeca.clone().add(off.multiplyScalar(dist));
      camera.position.lerp(des, Math.min(1, dt * 14));
      if (hit) camera.position.copy(des);
      camera.lookAt(cabeca.x, 1.45, cabeca.z);
    }
    // lanterna
    const fw = new T3.Vector3(); camera.getWorldDirection(fw);
    if (cam.fp) { lanterna.position.copy(camera.position).add(new T3.Vector3(0, -0.15, 0)); lanterna.target.position.copy(camera.position).add(fw.multiplyScalar(5)); }
    else { const dirJ = new T3.Vector3(Math.sin(jog.g.rotation.y), 0, Math.cos(jog.g.rotation.y)); const mix = fw.clone().setY(fw.y * 0.6).add(dirJ.multiplyScalar(0.6)).normalize(); lanterna.position.set(p.x + Math.sin(jog.g.rotation.y) * 0.3, 1.45, p.z + Math.cos(jog.g.rotation.y) * 0.3); lanterna.target.position.copy(lanterna.position).add(mix.multiplyScalar(5)).setY(0.6); }
    lanterna.color.setHex(luzUV ? 0x9a6bff : 0xfff0d0); lanterna.intensity = luzUV ? 2.0 : (tem('flags', 'luz') ? 1.2 : 2.4);
    apoio.position.set(camera.position.x * 0.5 + p.x * 0.5, 2.3, camera.position.z * 0.5 + p.z * 0.5); apoio.intensity = tem('flags', 'luz') ? 0.2 : 0.55;
    // UV
    W.uv.forEach(m => { m.visible = luzUV; });
    // sala atual
    const sa = salaDe(p.x, p.z);
    if (sa !== salaAtual) { salaAtual = sa; $('salaNome').textContent = NOME_SALA[sa]; luzDoComodo(sa === 'passagem' ? 'biblioteca' : sa); }
    // interativo mais próximo
    let melhor = null, md = 9;
    for (const it of W.inter) {
      const vis = !feito(it.id) && (!it.soUV || luzUV);
      const dx = it.x - p.x, dz = it.z - p.z, d = Math.hypot(dx, dz);
      it.sp.visible = vis && d < 5 && (it.sala === sa || d < 1.6) && !it.npc;
      if (it.soUV && !luzUV) continue;
      if (d > it.r) continue;
      if (it.sala !== sa) continue;
      const fa = Math.atan2(dx, dz); let df = fa - jog.g.rotation.y; df = Math.abs(Math.atan2(Math.sin(df), Math.cos(df)));
      const sc = d + df * 0.5;
      if (sc < md) { md = sc; melhor = it; }
    }
    if (melhor !== alvo) { alvo = melhor; mostraAcao(); }
    salvaT += dt; if (salvaT > 4) { salvaT = 0; salvaJogo(); }
  }

  /* ================= INTERAÇÕES ================= */
  function feito(id) {
    if (!G) return false;
    const pv = { casaco: 'cobranca', banco: 'chave', relogioCoz: 'relogioCoz', botas: 'botas', abotoadura: 'abotoadura', caixaCharutos: 'relogioOuro', cofre: 'cofre', pegadasBib: 'pegadas' }[id];
    if (pv) return tem('provas', pv);
    if (id === 'gaveta') return tem('itens', 'fusivel');
    if (id === 'quadroLuz') return tem('flags', 'luz');
    if (id === 'gavetaEsc') return tem('flags', 'gaveta');
    if (id === 'portaEsc') return tem('flags', 'portaEsc');
    if (id === 'estante') return tem('flags', 'passagem');
    if (id === 'fundoArmario' || id === 'armario') return tem('flags', 'armario');
    if (id === 'gato') return !!S.gatoVisto;
    if (id.startsWith('npc_')) return false;
    return tem('vistos', id);
  }
  function mostraAcao() {
    const b = $('bAcao');
    if (!alvo) { b.hidden = true; return; }
    b.hidden = false;
    $('acaoLbl').textContent = alvo.label;
    $('acaoVerbo').textContent = alvo.npc ? 'Conversar' : 'Examinar';
  }
  function acao() { if (alvo && jogando()) { SFX.tap(); usar(alvo); } }
  function nota(txt) { if (add('notas', txt)) toast('Anotado no dossiê.'); }
  function msg(t, extra) { modal(`<p class="obs">${t}</p>${extra || ''}<button class="btn full" data-act="fecha">Ok</button>`, 'papel'); }
  function ganhaProva(id, texto) {
    if (!add('provas', id)) { mostraProva(id, texto, false); return; }
    SFX.achou(); mostraProva(id, texto, true); atualizaHUD(); salvaJogo();
  }
  function mostraProva(id, texto, nova) {
    const p = C.provas[id];
    modal(`${nova ? '<div class="selo">Nova prova</div>' : ''}${texto ? `<p class="obs">${texto}</p>` : ''}<div class="prova-det"><div class="prova-ico">${icone(p.i, 40)}</div><div><b>${esc(p.nome)}</b><p>${esc(p.desc)}</p></div></div><button class="btn full" data-act="fecha">${nova ? 'Guardar no dossiê' : 'Fechar'}</button>`, 'papel');
  }
  function usar(it) {
    const id = it.id;
    add('vistos', id);
    const R = C.relogios;
    switch (id) {
      case 'relogioHall': case 'relogioBib': case 'relogioSala': case 'relogioEsc': {
        const k = { relogioHall: 'hall', relogioBib: 'biblioteca', relogioSala: 'sala', relogioEsc: 'escritorio' }[id], r = R[k];
        modal(`<canvas id="cvRel" width="320" height="320" class="relogio-big"></canvas><p class="obs">${esc(NOME_SALA[k])}: um relógio parado. Tem um ponto <b>${r.nome}</b> no mostrador.</p><button class="btn full" data-act="fecha">Ok</button>`, 'papel');
        desenhaRelogio($('cvRel').getContext('2d'), 320, r.h, 0, r.cor);
        add('notas', `Relógio ${r.nome} (${NOME_SALA[k].toLowerCase()}): parado às ${r.h} em ponto.`);
        break;
      }
      case 'relogioCoz': ganhaProva('relogioCoz', 'Um relógio elétrico, diferente dos outros da casa, que são de corda.'); break;
      case 'casaco': ganhaProva('cobranca', 'Dois casacos. No bolso do azul-marinho, de Rodrigo, um bilhete dobrado.'); break;
      case 'retratoHall': msg('Augusto Lenz, aos 80 anos, na frente da relojoaria. Embaixo: “O tempo não para. Quem para somos nós.”'); break;
      case 'portaFrente': msg('Trancada por dentro. Lá fora, a chuva não dá trégua. Ninguém saiu por aqui esta noite.'); break;
      case 'gaveta':
        if (add('itens', 'fusivel')) { SFX.achou(); modal(`<div class="selo">Item</div><p class="obs">Na gaveta de ferramentas, entre pilhas e barbante, um <b>fusível reserva</b>.</p><button class="btn full" data-act="fecha">Pegar</button>`, 'papel'); atualizaHUD(); }
        break;
      case 'mesaCozinha': msg('Na madeira da mesa, alguém entalhou um número: <b>1872</b>. Parece antigo.'); break;
      case 'quadroLuz':
        if (!tem('provas', 'quadro')) { add('provas', 'quadro'); SFX.achou(); }
        if (!tem('itens', 'fusivel')) { msg('A tampa do quadro está aberta. O encaixe do fusível principal está vazio: alguém arrancou. Sem um fusível novo, nada feito.', `<p class="pequeno">Prova adicionada: Quadro de luz aberto.</p>`); atualizaHUD(); break; }
        puzzleLuz(); break;
      case 'botas': ganhaProva('botas', 'Ao lado da porta dos fundos, um par de botas pingando lama.'); break;
      case 'portaFundos': msg('A porta dos fundos está destrancada. O chão em volta está molhado de lama.'); break;
      case 'radio': msg('Um rádio velho, sem pilha. Colado no painel, um adesivo amarelado com uma sequência: <b>6EQUJ5</b>.'); break;
      case 'banco': ganhaProva('chave', 'Você levanta a tampa do banco do piano. Entre partituras velhas, uma chave.'); add('itens', 'chave'); atualizaHUD(); break;
      case 'livroHeitor': msg('“Rubaiyat”, de Omar Khayyam, o livro que Heitor está lendo. A última página foi arrancada. Na margem, a lápis: <b>TAMAM SHUD</b>.'); break;
      case 'portaEsc':
        if (tem('itens', 'chave')) { add('flags', 'portaEsc'); SFX.porta(); aplicaMundo(); msg('A chave gira. A porta do escritório se abre com um rangido.'); }
        else msg('Trancada. Dona Celeste disse que a chave fica com ela.');
        break;
      case 'mesaEsc': {
        const nova = add('provas', 'carta'); if (nova) SFX.achou();
        add('notas', 'Bilhete amarelo na escrivaninha: “A gaveta guarda o que mais importa. As horas da casa sabem o número. Leia na ordem do arco-íris. A.”');
        modal(`${nova ? '<div class="selo">Nova prova</div>' : ''}<p class="obs">Sobre a escrivaninha, uma carta e um bilhete amarelo com a letra de Augusto:</p><p class="bilhete">“A gaveta guarda o que mais importa. As horas da casa sabem o número. Leia na ordem do arco-íris.” A.</p><div class="prova-det"><div class="prova-ico">${icone('papel', 36)}</div><div><b>${C.provas.carta.nome}</b><p>${esc(C.provas.carta.desc)}</p></div></div><button class="btn full" data-act="fecha">Ok</button>`, 'papel');
        break;
      }
      case 'gavetaEsc': puzzleGaveta(); break;
      case 'cofre': ganhaProva('cofre', 'O cofre está aberto e vazio. Ao lado, um retrato de casamento.'); break;
      case 'maquina': abrirTerminal(); break;
      case 'armario':
        if (tem('flags', 'armario')) break;
        msg('Casacos velhos de Augusto e cheiro de naftalina. O fundo do armário parece solto, mas não abre deste lado.'); break;
      case 'fundoArmario': add('flags', 'armario'); SFX.pedra(); aplicaMundo(); msg('Você empurra a madeira. É o fundo do armário do escritório, que desliza para o lado. Daqui dá para chegar ao cofre sem passar por porta nenhuma.'); break;
      case 'estante': puzzleEstante(); break;
      case 'mesaLeitura': msg('Um livro antigo aberto sobre a mesa, com plantas desenhadas que não existem. Na capa: <b>VOYNICH</b>.'); break;
      case 'pegadasBib': ganhaProva('pegadas', 'Na luz ultravioleta, pegadas de lama seca brilham no chão.'); break;
      case 'caixaCharutos': ganhaProva('relogioOuro', 'Dentro da caixa de charutos, embrulhado num lenço: o relógio de bolso de ouro.'); toast('Você pode fazer a acusação quando quiser.'); break;
      case 'abotoadura': ganhaProva('abotoadura', 'Uma abotoadura de prata, caída no canto da passagem.'); break;
      case 'gato':
        SFX.gato(); S.gatoVisto = true; save();
        msg('O gato preto da casa abre um olho e volta a dormir. Na coleira, uma plaquinha: <b>BLOOP</b>.'); break;
      default:
        if (it.npc) abreConversa(it.npc);
    }
    atualizaHUD();
  }

  /* ---------- puzzles ---------- */
  let PZ = {};
  function puzzleLuz() {
    PZ.luz = PZ.luz || [1, 0, 0, 1];
    const s = PZ.luz;
    modal(`<h3>Quadro de luz</h3><p class="obs">Você encaixa o fusível novo. Agora os quatro circuitos precisam ficar ligados. Cada alavanca mexe nela e nas vizinhas.</p>
      <div class="lampadas">${s.map(v => `<span class="lamp ${v ? 'on' : ''}"></span>`).join('')}</div>
      <div class="alavancas">${s.map((v, i) => `<button class="alav ${v ? 'on' : ''}" data-act="alav" data-arg="${i}"><i></i><small>${['Hall', 'Cozinha', 'Sala', 'Fundos'][i]}</small></button>`).join('')}</div>
      <button class="btn full sec" data-act="fecha">Sair</button>`, 'metal');
  }
  function puzzleGaveta() {
    if (tem('flags', 'gaveta')) return;
    PZ.dig = PZ.dig || [0, 0, 0, 0];
    modal(`<h3>Gaveta com segredo</h3><p class="obs">Quatro rodinhas de latão, de 0 a 9.</p>
      <div class="cadeado">${PZ.dig.map((d, i) => `<div class="disco"><button data-act="dig" data-arg="${i},1">▲</button><span>${d}</span><button data-act="dig" data-arg="${i},-1">▼</button></div>`).join('')}</div>
      <button class="btn full" data-act="abreGaveta">Tentar abrir</button><button class="btn full sec" data-act="verNotas">Ver anotações</button><button class="btn full sec" data-act="fecha">Sair</button>`, 'papel');
  }
  function puzzleEstante() {
    if (!tem('provas', 'diario') && !luzUV) { msg('Uma estante enorme, colada à parede do escritório. Os livros da segunda prateleira estão menos empoeirados que os outros.'); return; }
    modal(`<h3>Estante grande</h3><p class="obs">${luzUV ? 'Na luz UV, uma marca de mão brilha num dos livros.' : 'Seis livros na prateleira do meio. Algum deles é diferente?'}</p>
      <div class="lombadas">${C.livros.map((l, i) => `<button class="lombada ${luzUV && i === C.livroCerto ? 'uv' : ''}" data-act="livro" data-arg="${i}" style="--c:${['#6e2a20', '#2e4a6b', '#3a5a2e', '#7a5a2a', '#4a2a4a', '#2a2a2a'][i]}"><span>${esc(l)}</span></button>`).join('')}</div>
      <button class="btn full sec" data-act="fecha">Sair</button>`, 'papel');
  }

  /* ---------- conversa ---------- */
  let conversa = null, contestando = null;
  function abreConversa(sid) {
    conversa = sid; add('falou', sid);
    const s = C.suspeitos.find(x => x.id === sid);
    const luz = tem('flags', 'luz');
    modal(`<div class="perfil">${retrato(s.r, 84)}<div><h3>${esc(s.nome)}</h3><p>${esc(s.papel)}</p><p class="bio">${esc(s.bio)}</p></div></div>
      ${s.falas.map(f => {
      const ok = tem('contra', f.id);
      return `<div class="fala ${ok ? 'quebrada' : ''}"><p class="fala-txt">${esc(f.txt)}</p>${ok ? `<div class="carimbo-mini">Contradição</div><p class="revela">${esc(f.revela)}</p>` : `<button class="btn sm sec" data-act="contestar" data-arg="${f.id}">Contestar com prova</button>`}</div>`;
    }).join('')}
      <p class="pequeno">Só conteste quando uma prova desmente a fala. Errou, perde um coração.</p>
      <button class="btn full" data-act="fecha">Encerrar conversa</button>`, 'papel conversa');
    atualizaHUD();
  }
  function contestar(fid) {
    contestando = fid;
    if (!G.provas.length) { toast('Você ainda não tem provas.'); return; }
    modal(`<h3>Qual prova desmente isso?</h3><div class="lista-escolha">${G.provas.map(id => `<button class="escolha" data-act="usarProva" data-arg="${id}">${icone(C.provas[id].i, 24)}<span>${esc(C.provas[id].nome)}</span></button>`).join('')}</div><button class="btn full sec" data-act="voltaConversa">Voltar</button>`, 'papel sheet');
  }
  function usarProva(pid) {
    const s = C.suspeitos.find(x => x.id === conversa), f = s.falas.find(x => x.id === contestando);
    if (f.contra === pid) {
      add('contra', f.id); SFX.contra();
      modal(`<div class="carimbo-grande">Contradição!</div><p class="fala-txt">${esc(f.txt)}</p><p class="revela">${esc(f.revela)}</p><button class="btn full" data-act="voltaConversa">Continuar</button>`, 'papel');
      salvaJogo();
    } else { perde('Essa prova não desmente o que foi dito.'); if (G.coracoes > 0) abreConversa(conversa); }
  }
  function perde(m) {
    G.coracoes--; G.erros++; SFX.erro();
    document.body.classList.remove('tremer'); void document.body.offsetWidth; document.body.classList.add('tremer');
    atualizaHUD(); salvaJogo();
    if (G.coracoes <= 0) {
      G.coracoes = 3;
      modal(`<div class="carimbo-grande escuro">Sem confiança</div><p>Os suspeitos se fecharam e o delegado pediu calma. Você recupera os três corações, mas o erro conta na nota final.</p><button class="btn full" data-act="fecha">Respirar e continuar</button>`, 'papel');
      G.erros += 2; atualizaHUD(); return;
    }
    toast(m, 'erro');
  }

  /* ---------- acusação ---------- */
  function abreAcusar() {
    const a = C.acusar; G.acusa = G.acusa || {};
    const grupo = k => `<div class="pergunta"><h4>${esc(a[k].p)}</h4><div class="opcoes">${G.ordem[k].map(i => `<button class="opc ${G.acusa[k] === i ? 'on' : ''}" data-act="acu" data-arg="${k}:${i}">${esc(a[k].o[i])}</button>`).join('')}</div></div>`;
    modal(`<h3>Reunir todos na sala</h3><p class="pequeno">Responda as três perguntas. Cada acusação errada custa um coração.</p>${grupo('quem')}${grupo('como')}${grupo('porque')}<button class="btn full" data-act="fechar">Fechar o caso</button><button class="btn full sec" data-act="fecha">Ainda não</button>`, 'papel');
  }
  function fecharCaso() {
    const a = C.acusar;
    if (['quem', 'como', 'porque'].some(k => G.acusa[k] === undefined)) { toast('Responda as três perguntas.'); return; }
    const n = ['quem', 'como', 'porque'].filter(k => G.acusa[k] === a[k].certo).length;
    if (n === 3) vitoria(); else { fechaModal(); perde(`${n} de 3 respostas fecham. Algo ainda não bate.`); }
  }
  function vitoria() {
    fechaModal();
    let est = 3; if (G.erros >= 3) est--; if (G.pistas >= 3) est--; est = Math.max(1, est);
    const seg = Math.round((Date.now() - G.ini) / 1000), mm = Math.floor(seg / 60);
    S.feito = true; S.estrelas = Math.max(S.estrelas || 0, est); S.jogo = null; save();
    modo = 'fim'; $('hud').hidden = true;
    SFX.carimbo(); setTimeout(SFX.vitoria, 250);
    const contras = G.contra.length, totC = C.suspeitos.reduce((s, x) => s + x.falas.filter(f => f.contra).length, 0);
    $('telaFim').innerHTML = `<div class="fim-in">
      <div class="carimbo-vit">Caso<br>resolvido</div>
      <div class="estrelas-vit">${[0, 1, 2].map(i => `<span style="animation-delay:${0.5 + i * 0.25}s">${estrela(i < est)}</span>`).join('')}</div>
      <p class="pequeno centro">${mm} min · ${G.provas.length}/${Object.keys(C.provas).length} provas · ${contras}/${totC} contradições · ${G.erros} erros · ${G.pistas} pistas</p>
      <article class="doc"><h2>${esc(C.titulo)}</h2>${C.solucao.map(p => `<p>${esc(p)}</p>`).join('')}</article>
      <article class="ficha-real"><div class="selo-real">Ficha real</div><h3>${esc(C.ficha.titulo)}</h3><p>${esc(C.ficha.texto)}</p><p class="pequeno">Mais casos reais no canal Arquivo Oculto · @arquivo.oculto012</p></article>
      ${est < 3 ? '<p class="pequeno centro">Menos de 3 erros e no máximo 2 pistas valem 3 estrelas.</p>' : ''}
      <p class="centro mais">Novos casos estão chegando ao arquivo.</p>
      <button class="btn full" data-act="inicio">Voltar ao início</button></div>`;
    $('telaFim').hidden = false;
  }

  /* ---------- terminal (máquina de escrever) ---------- */
  let termLog = [];
  function abrirTerminal() {
    if (!termLog.length) termLog = ['A máquina de escrever de Augusto.', 'Uma folha presa no rolo diz: “Para o arquivo. Escreva o código.”', 'Digite AJUDA.'];
    modal(`<div class="term"><div class="term-log" id="tlog"></div><form class="term-in" id="tform"><span>&gt;</span><input id="tin" autocomplete="off" autocapitalize="characters" spellcheck="false"></form></div><button class="btn full sec" data-act="fecha">Sair</button>`, 'maquina');
    termPrint([]);
    $('tform').addEventListener('submit', e => { e.preventDefault(); comando($('tin').value); $('tin').value = ''; });
    setTimeout(() => { const i = $('tin'); if (i) i.focus(); }, 60);
  }
  function termPrint(l) { termLog.push(...l); const el = $('tlog'); if (el) { el.innerHTML = termLog.map(x => `<div>${esc(x)}</div>`).join(''); el.scrollTop = el.scrollHeight; } }
  function comando(t) {
    const c = norm(t); if (!c) return; SFX.tecla();
    const out = ['> ' + t.toUpperCase()];
    const f = FICHAS.find(x => x.cod.includes(c));
    if (f) { if (S.fichas[f.id]) out.push('Arquivo já aberto: ' + f.titulo + '.'); else { S.fichas[f.id] = true; save(); SFX.achou(); out.push('Ficha real liberada: ' + f.titulo + '.', 'Veja no menu, em Fichas reais.'); } }
    else if (c === 'AJUDA') out.push('Há cinco códigos escondidos pela casa.', 'Números e palavras que não deveriam estar ali.', `Encontrados: ${FICHAS.filter(x => S.fichas[x.id]).length} de ${FICHAS.length}.`);
    else if (c === 'AUGUSTO' || c === 'LENZ') out.push('“O tempo não para. Quem para somos nós.”');
    else if (c === 'GATO' || c === 'MIAU') { SFX.gato(); out.push('Ele está dormindo na biblioteca.'); }
    else out.push('Nada acontece.');
    termPrint(out);
  }

  /* ================= UI GERAL ================= */
  let modalEl = null;
  function overlayAberto() { return !!modalEl; }
  function modal(html, cls) {
    fechaModal();
    const ov = document.createElement('div'); ov.className = 'ov' + (/sheet/.test(cls || '') ? ' sheet' : '');
    ov.innerHTML = `<div class="modal ${cls || ''}">${html}</div>`;
    ov.addEventListener('pointerdown', e => { if (e.target === ov) fechaModal(); });
    document.body.appendChild(ov); modalEl = ov; requestAnimationFrame(() => ov.classList.add('on'));
    input.x = input.z = 0; joyId = lookId = null; joy.classList.remove('on'); joyK.style.transform = '';
  }
  function fechaModal() { if (modalEl) { modalEl.remove(); modalEl = null; } }
  function toast(m, tipo) {
    const t = document.createElement('div'); t.className = 'toast ' + (tipo || ''); t.textContent = m; document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('on')); setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 300); }, 2600);
  }
  const estrela = on => `<svg viewBox="0 0 24 24" width="40" height="40"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" fill="${on ? '#d9a441' : 'none'}" stroke="#d9a441" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const ICON = {
    chave: '<circle cx="8" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12.5 12H21M18 12v3M21 12v4" stroke="currentColor" stroke-width="2"/>',
    papel: '<path d="M6 3h9l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 10h7M9 14h7M9 18h5" stroke="currentColor" stroke-width="1.6"/>',
    aparelho: '<rect x="3" y="6" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 10h4M7 14h4M7 18h4" stroke="currentColor" stroke-width="1.6"/><circle cx="16" cy="13" r="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/>',
    livro: '<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
    tenis: '<path d="M3 16c0-3 1-7 3-7l3 3 5-1 5 3c1.5.8 2 2 2 3v1H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3 18h18" stroke="currentColor" stroke-width="2"/>',
    grafico: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    relogio: '<circle cx="12" cy="14" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 4v3M10 4h4M12 11v3l2 1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'
  };
  const icone = (t, s) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}">${ICON[t] || ICON.papel}</svg>`;
  function retrato(p, size) {
    const c = p.cor, pele = p.pele; let fr = '';
    if (p.cabelo === 'curto') fr = `<path d="M24 33 Q23 14 40 14 Q57 14 56 33 Q53 22 40 22 Q27 22 24 33Z" fill="${c}"/>`;
    if (p.cabelo === 'coque') fr = `<circle cx="40" cy="13" r="7" fill="${c}"/><path d="M24 33 Q23 16 40 16 Q57 16 56 33 Q52 23 40 23 Q28 23 24 33Z" fill="${c}"/>`;
    if (p.cabelo === 'careca') fr = `<path d="M24.5 37 Q24 28 27 25 M55.5 37 Q56 28 53 25" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    const oc = p.oc ? '<g fill="none" stroke="#1a1412" stroke-width="1.6"><circle cx="34" cy="34" r="4.6"/><circle cx="46" cy="34" r="4.6"/><path d="M38.6 34h2.8"/></g>' : '';
    const barba = p.barba ? `<path d="M26 38 Q27 52 40 53 Q53 52 54 38 Q50 47 40 47 Q30 47 26 38Z" fill="${c}"/>` : '';
    const grav = p.gravata ? `<path d="M37 56 L43 56 L41.5 60 L44 74 L40 78 L36 74 L38.5 60Z" fill="${p.gravata}"/><path d="M33 55 L40 60 L47 55" stroke="#efe4cc" stroke-width="2" fill="none"/>` : '';
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}"><rect width="80" height="80" rx="10" fill="#2b2420"/><path d="M13 80 Q13 56 40 54 Q67 56 67 80Z" fill="${p.roupa}"/>${grav}<rect x="35" y="44" width="10" height="12" fill="${pele}"/><ellipse cx="40" cy="34" rx="15" ry="17" fill="${pele}"/><circle cx="34" cy="34" r="1.9" fill="#1a1412"/><circle cx="46" cy="34" r="1.9" fill="#1a1412"/><path d="M36 43 Q40 45.5 44 43" stroke="#5a2f22" stroke-width="1.6" fill="none"/>${barba}${fr}${oc}</svg>`;
  }

  function objetivo() {
    if (!G) return '';
    if (!tem('flags', 'luz')) return tem('itens', 'fusivel') ? 'Leve o fusível ao quadro de luz, no depósito.' : 'A casa está no escuro. Ache um jeito de devolver a luz.';
    if (G.falou.length < 3) return 'Converse com os três hóspedes na sala de estar.';
    if (!tem('flags', 'portaEsc') && !tem('flags', 'armario')) return 'O escritório está trancado. Descubra onde foi parar a chave.';
    if (!tem('flags', 'gaveta')) return 'Investigue o escritório. A gaveta da escrivaninha tem segredo.';
    if (!tem('flags', 'passagem')) return 'Use a luz UV e siga o rastro que o ladrão deixou.';
    if (!tem('provas', 'relogioOuro')) return 'Explore a passagem secreta.';
    return 'Confronte os suspeitos com as provas e faça a acusação.';
  }
  const PISTAS = [
    () => !tem('itens', 'fusivel') && !tem('flags', 'luz') && 'Sem luz não dá para investigar direito. Procure um fusível nas gavetas da cozinha.',
    () => !tem('flags', 'luz') && 'O quadro de luz fica no depósito, pela porta leste da sala de estar. Cada alavanca mexe nela e nas vizinhas. Tente começar pelas pontas.',
    () => G.falou.length < 3 && 'Converse com Rodrigo, Dona Celeste e Heitor, na sala de estar. Ouça tudo antes de contestar.',
    () => !tem('itens', 'chave') && !tem('flags', 'armario') && 'Dona Celeste jura que a chave não sai do avental. Ela serviu chá na sala. Procure perto do piano.',
    () => !tem('flags', 'gaveta') && 'O bilhete fala em arco-íris: vermelho, laranja, amarelo, verde, azul. Cada relógio tem um ponto colorido. Anote a hora de cada um e use na ordem das cores.',
    () => !tem('flags', 'passagem') && 'Ligue a luz UV na biblioteca e olhe para o chão e para a estante grande. Uma mão suja marcou um livro.',
    () => !tem('provas', 'relogioOuro') && 'Dentro da passagem, procure no chão. Tem uma caixa e algo pequeno que brilha.',
    () => 'Confronte cada suspeito com o que encontrou: botas, bilhete de cobrança, abotoadura. Depois toque em Acusar.'
  ];
  function pistaAtual() { for (const f of PISTAS) { const t = f(); if (t) return t; } }

  function atualizaHUD() {
    if (!G) return;
    $('objTxt').textContent = objetivo();
    $('vidas').innerHTML = [0, 1, 2].map(i => `<span class="${i < G.coracoes ? '' : 'off'}"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.3 4.3 2.5h2c.7-1.2 2.1-2.5 4.3-2.5 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg></span>`).join('');
    $('nProvas').textContent = G.provas.length;
    $('bLuz').hidden = !tem('itens', 'uv');
    $('bLuz').classList.toggle('uv', luzUV);
    $('bAcusar').hidden = !tem('provas', 'relogioOuro');
  }
  function trocaLuz() { if (!tem('itens', 'uv')) return; luzUV = !luzUV; SFX.clique(); atualizaHUD(); if (luzUV) toast('Luz ultravioleta ligada.'); }
  function trocaCam() { cam.fp = !cam.fp; cam.pitch = cam.fp ? 0 : 0.32; $('bCam').textContent = cam.fp ? '3ª pessoa' : '1ª pessoa'; SFX.clique(); if (cam.fp) cam.yaw = jog.g.rotation.y + Math.PI; }

  function abreDossie(aba) {
    aba = aba || 'provas';
    const ids = Object.keys(C.provas);
    let corpo = '';
    if (aba === 'provas') corpo = `<div class="grade-provas">${ids.map(id => tem('provas', id) ? `<button class="prova" data-act="verProva" data-arg="${id}">${icone(C.provas[id].i, 28)}<b>${esc(C.provas[id].nome)}</b></button>` : '<div class="prova vazia"><b>?</b></div>').join('')}</div>`;
    if (aba === 'notas') corpo = G.notas.length ? `<ul class="notas">${G.notas.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : '<p class="pequeno">Nada anotado ainda. Examine relógios, bilhetes e objetos estranhos.</p>';
    if (aba === 'itens') corpo = G.itens.length ? `<ul class="notas">${G.itens.map(i => `<li><b>${{ fusivel: 'Fusível reserva', chave: 'Chave do escritório', uv: 'Lanterna UV' }[i]}</b></li>`).join('')}</ul>` : '<p class="pequeno">Bolsos vazios.</p>';
    if (aba === 'suspeitos') corpo = C.suspeitos.map(s => { const n = s.falas.filter(f => tem('contra', f.id)).length; return `<div class="susp-linha">${retrato(s.r, 52)}<div><b>${esc(s.nome)}</b><p>${esc(s.papel)}</p><span class="pequeno">${tem('falou', s.id) ? `Contradições: ${n}` : 'Ainda não conversou'}</span></div></div>`; }).join('');
    modal(`<h3>Dossiê</h3><div class="abas-d">${[['provas', `Provas ${G.provas.length}/${ids.length}`], ['notas', 'Anotações'], ['itens', 'Itens'], ['suspeitos', 'Suspeitos']].map(([k, n]) => `<button class="${k === aba ? 'on' : ''}" data-act="dossie" data-arg="${k}">${n}</button>`).join('')}</div>${corpo}<button class="btn full" data-act="fecha">Voltar ao jogo</button>`, 'papel');
  }
  function abreFichas() {
    const lista = [{ ok: S.feito, titulo: C.ficha.titulo, texto: C.ficha.texto, dica: 'Resolva o caso.' }].concat(FICHAS.map(f => ({ ok: S.fichas[f.id], titulo: f.titulo, texto: f.texto, dica: 'Código escondido em algum canto da casa.' })));
    modal(`<h3>Fichas reais</h3><p class="pequeno">Fatos reais, de casos que já passaram no canal. Os códigos vão na máquina de escrever do escritório.</p>${lista.map(f => f.ok ? `<div class="ficha"><h4>${esc(f.titulo)}</h4><p>${esc(f.texto)}</p></div>` : `<div class="ficha trancada"><h4>Ficha lacrada</h4><p>${esc(f.dica)}</p></div>`).join('')}<button class="btn full" data-act="fecha">Voltar</button>`, 'papel');
  }
  function abreMenu() {
    modal(`<h3>Pausa</h3>
      <button class="btn full" data-act="fecha">Continuar</button>
      <button class="btn full sec" data-act="fichas">Fichas reais</button>
      <button class="btn full sec" data-act="controles">Controles</button>
      <div class="opcoes-linha"><span>Qualidade</span>${['baixa', 'media', 'alta'].map(q => `<button class="mini ${S.qual === q ? 'on' : ''}" data-act="qual" data-arg="${q}">${q === 'media' ? 'média' : q}</button>`).join('')}</div>
      <div class="opcoes-linha"><span>Som</span><button class="mini ${S.som ? 'on' : ''}" data-act="som" data-arg="1">ligado</button><button class="mini ${S.som ? '' : 'on'}" data-act="som" data-arg="0">desligado</button></div>
      <div class="opcoes-linha"><span>Câmera</span>${[0.6, 1, 1.5].map(v => `<button class="mini ${S.sens === v ? 'on' : ''}" data-act="sens" data-arg="${v}">${v === 0.6 ? 'lenta' : v === 1 ? 'normal' : 'rápida'}</button>`).join('')}</div>
      <button class="btn full sec" data-act="inicio">Sair para o início</button>`, 'papel');
  }
  function controles() {
    modal(`<h3>Controles</h3><ul class="notas">
      <li><b>Celular:</b> arraste no lado esquerdo da tela para andar e no lado direito para girar a câmera.</li>
      <li><b>Computador:</b> WASD ou setas para andar, Shift para correr, arraste o mouse para olhar.</li>
      <li><b>Examinar</b> (tecla E): aparece quando você chega perto de algo. Os pontos dourados marcam o que ainda não foi visto.</li>
      <li><b>1ª / 3ª pessoa</b> (tecla V): troca a câmera.</li>
      <li><b>Luz UV</b> (tecla F): aparece quando você achar a lanterna ultravioleta.</li>
      <li><b>Dossiê</b> (Tab): provas, anotações, itens e suspeitos.</li></ul>
      <p class="pequeno">Dizem que tem um gato preto morando na casa.</p><button class="btn full" data-act="fecha">Ok</button>`, 'papel');
  }
  function briefing(cb) {
    modal(`<div class="brief"><p class="brief-topo">Caso 1 · Petrópolis, RJ</p><h2>${esc(C.titulo)}</h2><div class="tw" id="tw"></div><button class="btn full" data-act="fecha" id="bbtn">Pular</button></div>`, 'papel');
    const el = $('tw'); let li = 0, ci = 0, cur;
    const tick = () => {
      if (!$('tw')) return;
      if (li >= C.briefing.length) { $('bbtn').textContent = 'Entrar na casa'; return; }
      if (!ci) { cur = document.createElement('p'); el.appendChild(cur); }
      cur.textContent = C.briefing[li].slice(0, ++ci); if (ci % 2) SFX.tecla();
      if (ci >= C.briefing[li].length) { li++; ci = 0; setTimeout(tick, 280); } else setTimeout(tick, 17);
    };
    tick();
  }

  function comecar(continuar) {
    ac(); chuva(); if (chuvaG) chuvaG.gain.value = S.som ? 0.035 : 0;
    if (continuar && S.jogo) { G = S.jogo; ['flags', 'provas', 'itens', 'notas', 'contra', 'falou', 'vistos'].forEach(k => G[k] = G[k] || []); }
    else { novoJogo(); PZ = {}; }
    jog.g.position.set(G.x, 0, G.z); cam.yaw = G.yaw || 0; jog.g.rotation.y = cam.yaw + Math.PI; luzUV = false;
    camera.position.set(G.x, 2.6, G.z + 3);
    aplicaMundo();
    modo = 'jogo'; $('telaTitulo').hidden = true; $('telaFim').hidden = true; $('hud').hidden = false;
    atualizaHUD(); alvo = null; mostraAcao();
    if (!continuar) briefing();
  }
  function telaTitulo() {
    modo = 'titulo'; fechaModal(); $('hud').hidden = true; $('telaFim').hidden = true; $('telaTitulo').hidden = false;
    $('bContinuar').hidden = !S.jogo;
    $('tituloEst').innerHTML = S.feito ? [0, 1, 2].map(i => estrela(i < S.estrelas)).join('') : '';
  }

  /* ---------- ações (cliques) ---------- */
  const A = {
    fecha: () => fechaModal(),
    novo: () => { if (S.jogo) modal('<h3>Começar de novo?</h3><p>O progresso salvo deste caso será apagado.</p><button class="btn full" data-act="novoSim">Começar de novo</button><button class="btn full sec" data-act="fecha">Cancelar</button>', 'papel'); else comecar(false); },
    novoSim: () => { fechaModal(); S.jogo = null; save(); comecar(false); },
    continuar: () => comecar(true),
    inicio: () => { salvaJogo(); telaTitulo(); },
    controles: () => controles(),
    fichas: () => abreFichas(),
    menu: () => abreMenu(),
    dossie: a => abreDossie(a),
    pista: () => {
      const t = pistaAtual();
      modal(`<h3>Pista</h3><p class="obs">${esc(t)}</p><p class="pequeno">Pistas usadas: ${G.pistas + 1}. Mais de 2 pistas tiram uma estrela no final.</p><button class="btn full" data-act="fecha">Ok</button>`, 'papel');
      G.pistas++; salvaJogo();
    },
    acusar: () => abreAcusar(),
    acu: arg => { const [k, i] = arg.split(':'); G.acusa[k] = +i; SFX.tap(); abreAcusar(); },
    fechar: () => fecharCaso(),
    verProva: id => mostraProva(id, null, false),
    verNotas: () => abreDossie('notas'),
    contestar: f => contestar(f),
    usarProva: p => usarProva(p),
    voltaConversa: () => abreConversa(conversa),
    qual: q => { S.qual = q; save(); qualidade(); abreMenu(); },
    som: v => { S.som = v === '1'; save(); if (chuvaG) chuvaG.gain.value = S.som ? 0.035 : 0; abreMenu(); },
    sens: v => { S.sens = +v; save(); abreMenu(); },
    alav: i => {
      i = +i; const s = PZ.luz; [i - 1, i, i + 1].forEach(k => { if (k >= 0 && k < 4) s[k] ^= 1; }); SFX.clique();
      if (s.every(v => v)) { add('flags', 'luz'); fechaModal(); SFX.luz(); aplicaMundo(); setTimeout(() => msg('As luzes da casa voltam, uma por uma. Na sala, alguém solta um suspiro de alívio.'), 500); atualizaHUD(); salvaJogo(); }
      else puzzleLuz();
    },
    dig: arg => { const [i, d] = arg.split(',').map(Number); PZ.dig[i] = (PZ.dig[i] + d + 10) % 10; SFX.tecla(); puzzleGaveta(); },
    abreGaveta: () => {
      if (PZ.dig.join('') === C.codigoGaveta) {
        add('flags', 'gaveta'); add('itens', 'uv'); add('provas', 'diario'); SFX.porta(); SFX.achou();
        modal(`<div class="carimbo-grande">Aberta</div><p class="obs">Dentro da gaveta: o diário de Augusto e uma <b>lanterna de luz ultravioleta</b>, dessas que relojoeiros usam para ver marcas no metal.</p><div class="prova-det"><div class="prova-ico">${icone('livro', 36)}</div><div><b>${C.provas.diario.nome}</b><p>${esc(C.provas.diario.desc)}</p></div></div><p class="pequeno">Novo botão: luz UV. Toque nele para alternar.</p><button class="btn full" data-act="fecha">Continuar</button>`, 'papel');
        atualizaHUD(); salvaJogo();
      } else { G.erros++; SFX.erro(); toast('A gaveta não abriu.', 'erro'); }
    },
    livro: i => {
      if (+i === C.livroCerto) { add('flags', 'passagem'); fechaModal(); SFX.pedra(); aplicaMundo(); setTimeout(() => msg('Você puxa “Relojoaria Fina”. Um estalo, e a estante inteira desliza para o lado. Atrás dela, uma passagem estreita.'), 300); atualizaHUD(); salvaJogo(); }
      else { G.erros++; SFX.erro(); toast('O livro sai na sua mão. Nada acontece.', 'erro'); }
    }
  };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const f = A[el.dataset.act]; if (f) { e.preventDefault(); f(el.dataset.arg); }
  });
  $('bAcao').addEventListener('click', acao);
  $('bLuz').addEventListener('click', trocaLuz);
  $('bCam').addEventListener('click', trocaCam);
  $('bDossie').addEventListener('click', () => abreDossie());
  $('bPista').addEventListener('click', () => A.pista());
  $('bMenu').addEventListener('click', abreMenu);
  $('bAcusar').addEventListener('click', abreAcusar);
  addEventListener('visibilitychange', () => { if (document.hidden) salvaJogo(); });
  // app Android: botão voltar e saída do app
  window.appVoltar = () => {
    if (overlayAberto()) { fechaModal(); return true; }
    if (modo === 'jogo') { abreMenu(); return true; }
    return false;
  };
  window.appPausa = () => { salvaJogo(); if (AC && AC.state === 'running') AC.suspend(); };

  window.__G = { camera, get G() { return G; }, A, usar: id => usar(W.inter.find(x => x.id === id)), W, jog, cam, comecar, tp: (x, z) => jog.g.position.set(x, 0, z), get alvo() { return alvo; }, renderer, scene, trocaLuz, trocaCam, abreAcusar, colide, salaDe, aplicaMundo };
  qualidade();
  $('carregando').remove();
  telaTitulo();
  requestAnimationFrame(loop);
})();
