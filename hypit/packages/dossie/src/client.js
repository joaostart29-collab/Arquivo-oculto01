// Runs inside the frame page. Everything is a pure function of the frame number.
// Markup contract:
//   data-in="beat"     element appears at that beat (data-delay frames later)
//   data-anim="..."    fade | rise | drop | pop | stamp | slideL | slideR | type | draw | grow | none
//   data-out="beat"    element leaves at that beat; data-outmode="dim" keeps it at 35%
//   data-r="deg"       resting rotation, kept through every animation
// Generic moving parts (no beat needed unless noted):
//   [data-count="a:b"] data-from/data-to beats   number counts a -> b between the two beats
//   [data-split=beat]  .half.l / .half.r inside fly apart at that beat
//   [data-spin=beat]   rotates out and back (a phone dial) at that beat
//   .scan[data-in]     red scan line sweeping down from its beat
//   .helix > i         DNA rungs turning;  .wave  water lines drifting;  .blink  slow pulse
// data.clues advance the badge "PISTA n DE N"; data.hits shake like stamps.
export function client(root, data, tick) {
  const fam = (sel) => getComputedStyle(root.querySelector(sel)).fontFamily;
  root.style.setProperty("--display", fam(".fr-font>*"));
  root.style.setProperty("--mono", fam(".fr-mono>*"));
  root.style.setProperty("--serif", fam(".fr-serif>*"));

  const B = { start: 0, ...data.beats };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const out3 = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const back = (t) => {
    t = clamp(t);
    const c1 = 1.9, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const at = (name) => {
    if (B[name] === undefined) throw new Error("Missing beat " + name);
    return B[name];
  };
  const q = (s) => root.querySelector(s);
  const qa = (s) => [...root.querySelectorAll(s)];

  // Scenes: each one starts a few frames before its first word so the paper lands with the word.
  const LEAD = 5, EXIT = 8;
  const scenes = qa("section.sc").map((el, i) => ({ el, start: i === 0 ? 0 : at(el.id) - LEAD }));
  scenes.forEach((s, i) => (s.end = i + 1 < scenes.length ? scenes[i + 1].start : data.total));

  const items = qa("[data-in],[data-out]").map((el) => ({
    el,
    t0: el.dataset.in ? at(el.dataset.in) + Number(el.dataset.delay || 0) : -1e9,
    anim: el.dataset.in ? el.dataset.anim || "fade" : "none",
    dur: Number(el.dataset.dur || 0),
    r: Number(el.dataset.r || 0),
    out: el.dataset.out ? at(el.dataset.out) + Number(el.dataset.outdelay || 0) : null,
    outmode: el.dataset.outmode || "hide",
    text: el.dataset.anim === "type" ? el.textContent : null,
    until: el.dataset.until ? at(el.dataset.until) : null,
    len: el.dataset.anim === "draw" ? el.getTotalLength?.() || 1000 : 0,
  }));
  qa("[data-r]:not([data-in])").forEach((el) => (el.style.transform = `rotate(${el.dataset.r}deg)`));
  items.forEach((it) => {
    if (it.anim === "type") it.el.textContent = "";
    if (it.anim === "draw") it.el.style.strokeDasharray = String(it.len);
  });

  const stampFrames = items.filter((it) => it.anim === "stamp").map((it) => it.t0);
  const hitFrames = (data.hits || []).map(at);
  const clueFrames = (data.clues || []).map(at);

  const cam = q(".cam"), flash = q(".flash"), grain = q(".grain"), light = q(".light");
  const badge = q(".badge"), badgeN = q(".badge b");
  const counters = qa("[data-count]").map((el) => {
    const [a, b] = el.dataset.count.split(":").map(Number);
    return { el, a, b, t0: at(el.dataset.from), t1: at(el.dataset.to) };
  });
  const splits = qa("[data-split]").map((el) => ({ t: at(el.dataset.split), l: el.querySelector(".half.l"), r: el.querySelector(".half.r") }));
  const spins = qa("[data-spin]").map((el) => ({ el, t: at(el.dataset.spin) }));
  const scans = qa(".scan[data-in]").map((el) => ({ el, t: at(el.dataset.in) }));
  const helices = qa(".helix"), waves = qa(".wave"), blinks = qa(".blink");
  const lastScene = scenes[scenes.length - 1].start;
  const clueTotal = clueFrames.length;
  const badgeT = q(".badge i");
  if (badgeT) badgeT.textContent = String(clueTotal);

  function drawItem(it, f) {
    const el = it.el, age = f - it.t0;
    if (age < 0) {
      el.style.opacity = "0";
      if (it.anim === "type") el.textContent = "";
      return;
    }
    let op = 1, tf = "";
    const d = it.dur;
    switch (it.anim) {
      case "fade": op = out3(age / (d || 8)); break;
      case "rise": { const p = out3(age / (d || 9)); op = p; tf = `translateY(${(1 - p) * 46}px)`; break; }
      case "drop": { const p = back(age / (d || 11)); op = clamp(age / 5); tf = `translateY(${(1 - p) * 90}px) scale(${0.94 + 0.06 * p})`; break; }
      case "pop": { const p = back(age / (d || 9)); op = clamp(age / 4); tf = `scale(${0.55 + 0.45 * p})`; break; }
      case "slideL": { const p = out3(age / (d || 12)); op = clamp(age / 5); tf = `translateX(${(1 - p) * -420}px)`; break; }
      case "slideR": { const p = out3(age / (d || 12)); op = clamp(age / 5); tf = `translateX(${(1 - p) * 420}px)`; break; }
      case "stamp": { const p = out3(age / (d || 5)); op = 0.93 * clamp(age / 2); tf = `scale(${2.3 - 1.3 * p})`; break; }
      case "grow": { const p = out3(age / (d || 12)); tf = `scaleX(${p})`; break; }
      case "draw": { const p = out3(age / (d || 24)); el.style.strokeDashoffset = String(it.len * (1 - p)); break; }
      case "type": {
        const end = it.until !== null ? it.until : it.t0 + (d || Math.ceil(it.text.length * 1.6));
        const n = Math.round(it.text.length * clamp(age / Math.max(1, end - it.t0)));
        el.textContent = it.text.slice(0, n);
        el.classList.toggle("typing", n < it.text.length);
        break;
      }
      default: break;
    }
    if (it.out !== null && f >= it.out) {
      const p = out3((f - it.out) / 8);
      op *= it.outmode === "dim" ? 1 - 0.65 * p : 1 - p;
    }
    el.style.opacity = String(op);
    if (it.anim !== "draw" && it.anim !== "type") el.style.transform = `${tf} rotate(${it.r}deg)`;
  }

  function shake(f) {
    let x = 0, y = 0;
    for (const s of stampFrames.concat(hitFrames)) {
      const a = f - s;
      if (a < 0 || a > 14) continue;
      const amp = 13 * Math.exp(-a / 3.5);
      x += amp * Math.sin(a * 2.3);
      y += amp * Math.cos(a * 1.7);
    }
    return [x, y];
  }

  return (frame) => {
    const f = frame;
    // Scene lifetimes, entrances and exits.
    let current = 0;
    scenes.forEach((s, i) => {
      if (f >= s.start) current = i;
      const visible = f >= s.start && f < s.end + EXIT;
      s.el.style.display = visible ? "block" : "none";
      if (!visible) return;
      const a = f - s.start;
      let op = i === 0 ? 1 : out3(a / 9);
      let tf = i === 0 ? "" : `translateY(${(1 - back(a / 12)) * 70}px) rotate(${(1 - out3(a / 12)) * -2}deg)`;
      let blur = 0;
      if (f >= s.end) {
        const e = out3((f - s.end) / EXIT);
        op *= 1 - e;
        tf += ` scale(${1 + 0.08 * e})`;
        blur = 8 * e;
      }
      s.el.style.opacity = String(op);
      s.el.style.transform = tf;
      s.el.style.filter = blur ? `blur(${blur.toFixed(1)}px)` : "none";
    });

    for (const it of items) drawItem(it, f);

    // Slow push-in on every scene, alternating drift, plus impact shake.
    const s = scenes[current];
    const p = clamp((f - s.start) / Math.max(1, s.end - s.start));
    const dir = current % 2 ? -1 : 1;
    const [sx, sy] = shake(f);
    cam.style.transform = `translate(${sx + dir * 10 * p}px, ${sy - 8 * p}px) scale(${1.0 + 0.05 * p})`;

    // Flash at each cut, flicker of the desk lamp, moving film grain.
    const sinceCut = f - s.start;
    const sinceHit = Math.min(...stampFrames.concat(hitFrames).map((h) => (f >= h ? f - h : 999)));
    flash.style.opacity = String(Math.max(current > 0 ? 0.28 * (1 - sinceCut / 5) : 0, 0.22 * (1 - sinceHit / 4), 0));
    light.style.opacity = String(0.9 + 0.1 * Math.sin(f * 0.21) * Math.sin(f * 0.077));
    grain.style.backgroundPosition = `${(f * 73) % 256}px ${(f * 151) % 256}px`;

    // Clue counter.
    const n = clueFrames.filter((c) => f >= c).length;
    const end = lastScene;
    if (n === 0 || f >= end + 6) badge.style.opacity = "0";
    else {
      const last = clueFrames[n - 1], a = f - last;
      badge.style.opacity = String(f >= end ? 1 - (f - end) / 6 : 1);
      badgeN.textContent = String(n);
      badge.style.transform = `scale(${1 + 0.35 * Math.exp(-a / 4) * Math.abs(Math.cos(a * 0.6))})`;
      badge.classList.toggle("hot", a < 18);
    }

    for (const c of counters) {
      const t = clamp((f - c.t0) / Math.max(1, c.t1 - c.t0));
      c.el.textContent = String(Math.round(c.a + (c.b - c.a) * (t * t * (3 - 2 * t))));
    }
    for (const h of helices) {
      const rungs = h.children;
      for (let i = 0; i < rungs.length; i++) {
        const ph = f * 0.12 + i * 0.55, w = 70 * Math.sin(ph), z = Math.cos(ph);
        const r = rungs[i];
        r.style.transform = `translateX(${-Math.abs(w)}px)`;
        r.style.width = `${Math.abs(w) * 2}px`;
        r.style.borderLeftColor = z > 0 ? "#c8102e" : "#e9dfc8";
        r.style.borderRightColor = z > 0 ? "#e9dfc8" : "#c8102e";
      }
    }
    waves.forEach((w, i) => (w.style.transform = `translateX(${((f * (1.6 + i * 0.5)) % 120) - 120}px)`));
    blinks.forEach((b) => (b.style.opacity = String(0.55 + 0.45 * Math.abs(Math.sin(f * 0.11)))));
    for (const sc of scans) sc.el.style.top = `${40 + ((Math.max(0, f - sc.t) * 14) % 600)}px`;
    for (const sp of splits) {
      const c = out3((f - sp.t - 5) / 10);
      sp.l.style.transform = `translate(${-46 * c}px, ${10 * c}px) rotate(${-9 * c}deg)`;
      sp.r.style.transform = `translate(${52 * c}px, ${44 * c}px) rotate(${13 * c}deg)`;
    }
    for (const sp of spins) {
      const a = f - sp.t;
      const turn = a < 0 ? 0 : a < 14 ? 70 * out3(a / 14) : a < 34 ? 70 * (1 - out3((a - 14) / 20)) : 0;
      sp.el.style.transform = `rotate(${turn}deg)`;
    }
    if (tick) tick(root, f, at, { clamp, out3, back });
  };
}
