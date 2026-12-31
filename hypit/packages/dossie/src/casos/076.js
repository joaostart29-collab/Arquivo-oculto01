// Caso 076: Serra da Capivara (PI) e o carvão de 32 mil anos. Batidas = Moments de productions/076-serra-da-capivara.
// Palco 1080 x 960. Desenhos são ilustração própria (figuras no estilo de pintura rupestre, não cópias).

const humano = (x, y, s = 1, arco = false) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#b3361f" stroke-width="7" stroke-linecap="round" fill="none">
  <circle cx="0" cy="-34" r="9" fill="#b3361f" stroke="none"/><path d="M0 -24 V16 M0 16 L-14 46 M0 16 L14 46 M0 -12 L-20 4 M0 -12 L22 -20"/>
  ${arco ? `<path d="M22 -40 Q40 -20 22 0" /><path d="M20 -20 L60 -26" stroke-width="4"/>` : ""}
</g>`;
const veado = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#b3361f">
  <ellipse cx="0" cy="0" rx="46" ry="18"/><rect x="-36" y="10" width="7" height="34" rx="3"/><rect x="-18" y="10" width="7" height="34" rx="3"/>
  <rect x="16" y="10" width="7" height="34" rx="3"/><rect x="32" y="10" width="7" height="34" rx="3"/>
  <path d="M40 -6 L62 -30 L70 -26 L50 -2 Z"/><path d="M62 -30 l-6 -20 M66 -28 l10 -18" stroke="#b3361f" stroke-width="4"/>
</g>`;

const rocha = (w = 600, cena = "caca") => `<svg viewBox="0 0 600 380" width="${w}" height="${w * 380 / 600}">
  <defs><clipPath id="rc${cena}"><rect width="600" height="380" rx="18"/></clipPath></defs>
  <g clip-path="url(#rc${cena})">
    <rect width="600" height="380" fill="#c99a66"/>
    <path d="M0 60 Q160 40 300 80 T600 70 V0 H0 Z" fill="#b5844f"/><path d="M0 330 Q200 300 360 340 T600 320 V380 H0 Z" fill="#a8774a"/>
    ${cena === "caca"
      ? `${veado(380, 190, 1.2)}${humano(140, 200, 1.1, true)}${humano(230, 220, 0.9, true)}`
      : `${humano(150, 200, 1)}${humano(250, 190, 1)}${humano(350, 200, 1)}${humano(450, 190, 1)}`}
  </g>
</svg>`;

const carvao = (w = 420) => `<svg viewBox="0 0 420 200" width="${w}" height="${w * 200 / 420}">
  ${[[60, 120, 70, 40, -10], [170, 100, 90, 50, 8], [290, 125, 60, 34, -4], [120, 60, 50, 28, 20]].map(([x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})" fill="#1b1916" stroke="#3a3530" stroke-width="4"/>`).join("")}
</svg>`;

const fogueira = (w = 440) => `<svg viewBox="0 0 440 320" width="${w}" height="${w * 320 / 440}">
  <path d="M220 40 Q290 130 260 200 Q300 170 300 120 Q350 210 290 270 H150 Q90 210 140 120 Q140 170 180 200 Q150 120 220 40 Z" fill="#e0662a"/>
  <path d="M220 130 Q260 190 240 240 H200 Q180 190 220 130 Z" fill="#f2c230"/>
  <rect x="100" y="262" width="240" height="26" rx="13" fill="#5a3b22" transform="rotate(-8 220 275)"/>
  <rect x="100" y="262" width="240" height="26" rx="13" fill="#6b4728" transform="rotate(8 220 275)"/>
</svg>`;

const lasca = (w = 360) => `<svg viewBox="0 0 360 240" width="${w}" height="${w * 240 / 360}">
  <path d="M40 180 L120 40 L250 30 L320 150 L210 210 Z" fill="#9c958a" stroke="#cfc8bb" stroke-width="5"/>
  <path d="M120 40 L170 140 L250 30 M170 140 L210 210 M170 140 L40 180" stroke="#6e685f" stroke-width="4" fill="none"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s01" data-anim="type" data-delay="8" data-dur="6">1986</b></div>
  <div class="note center" style="top:230px" data-in="nature" data-anim="rise">REVISTA NATURE</div>
  <div class="art" style="left:330px;top:340px" data-in="carvao" data-anim="drop">${carvao(420)}</div>
  <div class="bignum" style="top:580px;font-size:140px" data-in="trinta" data-anim="type" data-dur="10">32 MIL ANOS</div>
</section>

<section class="sc" id="s02">
  <div class="note center" style="top:140px" data-in="fogueira" data-anim="rise">SE FOSSE UMA FOGUEIRA HUMANA</div>
  <div class="art" style="left:320px;top:260px" data-in="fogueira" data-anim="rise" data-delay="20">${fogueira(440)}</div>
  <div class="note center" style="top:640px" data-in="americas" data-anim="rise">CHEGADA ÀS AMÉRICAS MAIS ANTIGA</div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s03" data-anim="type" data-delay="8" data-dur="6">1963</b></div>
  <div class="paper form" style="left:140px;top:205px;width:800px" data-in="niede" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>QUEM</span><em data-in="niede" data-anim="type" data-delay="6" data-dur="10">NIÈDE GUIDON</em></div>
    <div class="row big"><span>OFÍCIO</span><em data-in="niede" data-anim="type" data-delay="30" data-dur="8">ARQUEÓLOGA</em></div>
    <div class="row big"><span>CIDADE</span><em class="red" data-in="saopaulo" data-anim="type" data-dur="8">SÃO PAULO</em></div>
  </div>
  <div class="note center" style="top:790px" data-in="pre" data-anim="rise">EXPOSIÇÃO DE PINTURAS PRÉ-HISTÓRICAS</div>
</section>

<section class="sc" id="s04">
  <div class="paper" style="left:220px;top:110px;width:640px;padding:20px 20px 60px" data-in="fotos" data-anim="drop" data-r="2">${rocha(600, "caca")}</div>
  <div class="note center" style="top:640px" data-in="raimundo" data-anim="rise">SÃO RAIMUNDO NONATO · PIAUÍ</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s05" data-anim="type" data-delay="8" data-dur="6">1973</b></div>
  <div class="note center" style="top:240px" data-in="franco" data-anim="rise">MISSÃO FRANCO-BRASILEIRA</div>
  <div class="bignum" style="top:340px" data-in="sitios" data-anim="type" data-dur="8">55 SÍTIOS</div>
  <div class="note center" style="top:570px" data-in="sitios" data-anim="rise" data-delay="40">COM PINTURAS NAS ROCHAS</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:240px;top:90px" data-in="vermelhos" data-anim="rise">${rocha(600, "caca")}</div>
  <div class="note center" style="top:520px" data-in="caca" data-anim="rise">CENAS DE CAÇA</div>
  <div class="note center" style="top:640px" data-in="danca" data-anim="rise">E DE DANÇA</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="8" data-dur="6">1979</b></div>
  <div class="stamp" style="left:90px;top:250px;font-size:92px" data-in="parque" data-anim="stamp" data-r="-3">PARQUE NACIONAL</div>
  <div class="note center" style="top:460px" data-in="parque" data-anim="rise" data-delay="30">SERRA DA CAPIVARA</div>
  <div class="note center" style="top:600px" data-in="boqueirao" data-anim="rise">BOQUEIRÃO DA PEDRA FURADA</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:330px;top:110px" data-in="s08" data-anim="rise" data-delay="10">${carvao(420)}</div>
  <div class="note center" style="top:360px" data-in="s08" data-anim="rise" data-delay="60">A TEORIA DA ÉPOCA</div>
  <div class="bignum" style="top:470px;font-size:140px" data-in="treze" data-anim="type" data-dur="10">13 MIL ANOS</div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:180px" data-in="eua" data-anim="rise">PESQUISADORES DOS EUA DUVIDARAM</div>
  <div class="stamp" style="left:110px;top:360px;font-size:100px" data-in="natural" data-anim="stamp" data-r="-3">FOGO NATURAL?</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="8" data-dur="6">1991</b></div>
  <div class="stamp" style="left:68px;top:240px;font-size:56px" data-in="unesco" data-anim="stamp" data-r="-2">PATRIMÔNIO DA HUMANIDADE</div>
  <div class="paper form" style="left:140px;top:420px;width:800px" data-in="morte" data-anim="drop" data-r="1">
    <div class="form-title">NIÈDE GUIDON</div>
    <div class="row big"><span>MORTE</span><em data-in="morte" data-anim="type" data-dur="6">2025</em></div>
    <div class="row big"><span>IDADE</span><em class="red" data-in="morte" data-anim="type" data-delay="40" data-dur="6">92 ANOS</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s11" data-anim="type" data-delay="8" data-dur="6">2021</b></div>
  <div class="note center" style="top:230px" data-in="boeda" data-anim="rise">EQUIPE DE ERIC BOËDA</div>
  <div class="art" style="left:360px;top:330px" data-in="ferramenta" data-anim="drop">${lasca(360)}</div>
  <div class="bignum" style="top:590px;font-size:140px" data-in="vinte" data-anim="type" data-dur="10">24 MIL ANOS</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>FOGUEIRA DE GENTE</span><span class="red">OU FOGO DA NATUREZA?</span></div>
  <div class="art" style="left:340px;top:330px" data-in="incendio" data-anim="rise">${fogueira(400)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["carvao", "niede", "sitios", "boqueirao", "ferramenta"];
export const hits = ["natural", "unesco"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
