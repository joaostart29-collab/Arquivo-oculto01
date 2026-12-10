// Caso 014: o mecanismo de Anticítera. Batidas = Moments de productions/014-mecanismo-de-anticitera.
// Palco 1080 x 960; a legenda vive abaixo. O que é dedução do modelo de 2021 aparece como dedução.

const gear = (r, teeth, c = "#b08d57") => {
  const pts = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (Math.PI * i) / teeth, rr = i % 2 ? r : r * 0.86;
    pts.push(`${(r + rr * Math.cos(a)).toFixed(1)},${(r + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<svg viewBox="0 0 ${r * 2} ${r * 2}" width="${r * 2}" height="${r * 2}"><polygon points="${pts.join(" ")}" fill="${c}" stroke="#5a4426" stroke-width="3"/>
  <circle cx="${r}" cy="${r}" r="${r * 0.55}" fill="none" stroke="#5a4426" stroke-width="6"/><circle cx="${r}" cy="${r}" r="${r * 0.12}" fill="#5a4426"/>
  ${[0, 1, 2, 3].map(k => `<line x1="${r}" y1="${r}" x2="${r + r * 0.55 * Math.cos(k * Math.PI / 2)}" y2="${r + r * 0.55 * Math.sin(k * Math.PI / 2)}" stroke="#5a4426" stroke-width="6"/>`).join("")}</svg>`;
};

const lump = `<svg viewBox="0 0 360 300" width="360" height="300"><path d="M30 120 Q20 40 120 30 Q240 10 320 70 Q360 160 300 240 Q200 300 90 270 Q10 230 30 120 Z" fill="#3c5a46" stroke="#22352a" stroke-width="8"/>
  <path d="M90 110 Q150 80 210 120 M120 190 Q190 160 260 200" stroke="#2a4434" stroke-width="10" fill="none"/></svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>A MÁQUINA</span><span class="red">ANTICÍTERA</span></div>
  <div class="gx" style="left:360px;top:280px" data-in="bloco" data-anim="fade">${lump}</div>
  <div class="gx" data-rot="1" style="left:600px;top:470px" data-in="engrenagens" data-anim="pop">${gear(110, 24)}</div>
  <div class="stamp" style="left:220px;top:740px;font-size:82px" data-in="engrenagens" data-anim="stamp" data-delay="20" data-r="-6">+ 2.000 ANOS</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:0px">MAR EGEU <b data-in="anticitera" data-anim="type" data-dur="14">ANTICÍTERA</b></div>
  <div class="note center" style="top:200px" data-in="esponjas" data-anim="rise">PESCADORES DE ESPONJA</div>
  <div class="wave" style="left:110px;top:360px" data-in="s02" data-anim="fade" data-delay="30"></div>
  <div class="stamp" style="left:230px;top:620px;font-size:96px" data-in="naufragio" data-anim="stamp" data-r="-6">NAUFRÁGIO</div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:140px;top:40px" data-in="estatuas" data-anim="drop" data-r="-1">
    <div class="form-title">ACHADOS NO NAVIO</div>
    <div class="row"><span>ESTÁTUAS DE BRONZE</span><em>✓</em></div>
    <div class="row"><span>VASOS E MOEDAS</span><em>✓</em></div>
    <div class="row"><span>BLOCO CORROÍDO</span><em class="red" data-in="roda" data-anim="type" data-dur="10">1902</em></div>
  </div>
  <div class="gx" data-rot="1" style="left:420px;top:640px" data-in="roda" data-anim="pop" data-delay="8">${gear(110, 20)}</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:0px">MUSEU DE ATENAS <b data-in="fragmentos" data-anim="type" data-dur="8">82</b></div>
  <div class="frags" style="left:150px;top:190px">${Array.from({ length: 18 }, (_, i) => `<i style="left:${(i % 6) * 135}px;top:${Math.floor(i / 6) * 120}px;transform:rotate(${(i * 37) % 40 - 20}deg)" data-in="fragmentos" data-anim="pop" data-delay="${i * 2}"></i>`).join("")}</div>
  <div class="stamp" style="left:220px;top:620px;font-size:88px" data-in="terco" data-anim="stamp" data-r="-6">SOBROU 1/3</div>
</section>

<section class="sc" id="s05">
  <div class="gears3" style="left:130px;top:80px">
    <div class="gx" data-rot="1" style="left:0;top:120px" data-in="trinta" data-anim="pop">${gear(150, 30)}</div>
    <div class="gx" data-rot="-1" style="left:300px;top:0" data-in="trinta" data-anim="pop" data-delay="8">${gear(100, 20)}</div>
    <div class="gx" data-rot="1" style="left:500px;top:200px" data-in="trinta" data-anim="pop" data-delay="16">${gear(130, 26)}</div>
  </div>
  <div class="note center" style="top:700px" data-in="trinta" data-anim="rise" data-delay="24">~30 ENGRENAGENS</div>
  <div class="note center" style="top:820px" data-in="mao" data-anim="rise">DENTES CORTADOS À MÃO</div>
</section>

<section class="sc" id="s06">
  <div class="chip" style="left:120px;top:0px"><span data-in="s06" data-anim="type" data-dur="14">RAIOS X</span></div>
  <div class="xray" style="left:190px;top:170px" data-in="s06" data-anim="fade" data-delay="40">
    ${[0, 1, 2, 3].map(k => `<div class="gx" style="left:${k * 110}px;top:${(k % 2) * 60}px;opacity:.45">${gear(140, 24, "#cfe6ff")}</div>`).join("")}
  </div>
  <div class="note center" style="top:720px" data-in="achatadas" data-anim="rise">PEÇAS ACHATADAS, UMA SOBRE A OUTRA</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:0px">TOMOGRAFIA <b data-in="tomografia" data-anim="type" data-dur="10">2005</b></div>
  <div class="paper report" style="left:160px;top:170px;width:760px;height:420px" data-in="tomografia" data-anim="drop" data-delay="10" data-r="-1">
    <div class="glyphs">ΗΛΙΟΣ · ΣΕΛΗΝΗ · ΕΚΛΕΙΨΙΣ · ΑΦΡΟΔΙΤΗ · ΕΡΜΗΣ · ΑΡΗΣ</div>
  </div>
  <div class="stamp" style="left:220px;top:640px;font-size:96px" data-in="manual" data-anim="stamp" data-r="-6">MANUAL DE USO</div>
</section>

<section class="sc" id="s08">
  <div class="dial" style="left:290px;top:60px" data-in="manivela" data-anim="fade">
    <div class="sun"></div><div class="moon"></div>
  </div>
  <div class="stamp" style="left:240px;top:640px;font-size:100px" data-in="eclipses" data-anim="stamp" data-r="-6">PREVIA ECLIPSES</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:0px">UCL · LONDRES <b data-in="ucl" data-anim="type" data-dur="10">2021</b></div>
  <div class="orbits" style="left:240px;top:150px" data-in="planetas" data-anim="fade">
    ${[1, 2, 3, 4, 5].map(k => `<i style="width:${k * 120}px;height:${k * 120}px;left:${300 - k * 60}px;top:${300 - k * 60}px"><b style="left:${k * 60 - 14}px"></b></i>`).join("")}
  </div>
  <div class="note center" style="top:820px" data-in="planetas" data-anim="rise" data-delay="20">5 PLANETAS CONHECIDOS</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:270px;top:80px;font-size:110px" data-in="sumiu" data-anim="stamp" data-r="-7">SUMIU</div>
  <div class="paper form" style="left:140px;top:360px" data-in="deducao" data-anim="drop" data-r="1">
    <div class="form-title">ENGRENAGENS DOS PLANETAS</div>
    <div class="row big"><span>ORIGINAIS</span><em class="red">NÃO</em></div>
    <div class="row big"><span>DEDUZIDAS</span><em>SIM</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="chip" style="left:120px;top:0px"><span data-in="s11" data-anim="type" data-dur="14">SEM RESPOSTA</span></div>
  <div class="open-q" style="top:230px" data-in="quem" data-anim="slideL"><i></i><span>QUEM CONSTRUIU</span><b>?</b></div>
  <div class="open-q" style="top:420px" data-in="onde" data-anim="slideL"><i></i><span>ONDE FOI FEITA</span><b>?</b></div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>DOIS MIL ANOS</span><span class="red">DE ENGRENAGEM</span></div>
  <div class="choice" style="left:110px;top:330px" data-in="frente" data-anim="pop"><b>A</b><span>À FRENTE</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="subestima" data-anim="pop"><b>B</b><span>SUBESTIMAMOS</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["engrenagens", "roda", "terco", "manual", "eclipses"];
export const hits = ["sumiu"];

export const css = `
.gx{position:absolute;width:fit-content;filter:drop-shadow(0 12px 22px rgba(0,0,0,.6))}
.gears3{width:820px;height:560px}
.frags{width:820px;height:380px}
.frags i{position:absolute;width:100px;height:84px;border-radius:22px 40px 18px 34px;background:#3c5a46;border:5px solid #22352a}
.xray{width:720px;height:460px;background:#0c1622;border:6px solid #2a4a66;border-radius:18px;overflow:hidden}
.glyphs{font-family:var(--serif);font-size:54px;line-height:1.6;color:#3a3226;letter-spacing:2px;padding:20px}
.dial{width:500px;height:500px;border-radius:50%;border:14px solid #b08d57;background:radial-gradient(#1c2230,#0b0f16);position:absolute}
.dial .sun{position:absolute;left:330px;top:90px;width:90px;height:90px;border-radius:50%;background:#e0a83c;box-shadow:0 0 50px #e0a83c}
.dial .moon{position:absolute;left:120px;top:280px;width:80px;height:80px;border-radius:50%;background:#d8dde6;box-shadow:inset -24px 0 0 #3a3f4a}
.orbits{width:600px;height:600px}
.orbits i{position:absolute;border:3px solid rgba(236,226,202,.4);border-radius:50%}
.orbits i b{position:absolute;top:-14px;width:28px;height:28px;border-radius:50%;background:#e0a83c}
`;

// Engrenagens girando devagar (só deste caso).
export const tick = (root, frame) => {
  for (const el of root.querySelectorAll("[data-rot] svg")) el.style.transform = `rotate(${frame * 0.8 * Number(el.parentNode.dataset.rot)}deg)`;
};
