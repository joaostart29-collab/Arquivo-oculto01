// Caso 036: Voo 19 (Flórida, 1945). Batidas = Moments de productions/036-voo-19.
// Palco 1080 x 960. Desenhos são ilustração própria.

const aviao = (x, y, s = 1, cor = "#5a6a7a") => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-60" y="-9" width="120" height="18" rx="9" fill="${cor}"/><rect x="-14" y="-52" width="28" height="104" rx="6" fill="${cor}"/><rect x="44" y="-22" width="12" height="44" rx="4" fill="${cor}"/><circle cx="-60" cy="0" r="8" fill="#2a2a2a"/></g>`;

const formacao = (w = 760, n = 5) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect width="760" height="380" rx="18" fill="#2a4a6a"/><rect y="250" width="760" height="130" fill="#1a3048"/>
  ${[[380, 110], [250, 160], [510, 160], [130, 210], [630, 210]].slice(0, n).map(([x, y]) => aviao(x, y, 0.8)).join("")}
</svg>`;

const mapa = (w = 760) => `<svg viewBox="0 0 760 460" width="${w}" height="${w * 460 / 760}">
  <rect width="760" height="460" rx="18" fill="#1d3b5a"/>
  <path d="M60 0 L140 0 L170 120 L190 260 L150 360 L120 300 L90 160 Z" fill="#3a6a3a"/>
  <path d="M150 380 Q220 400 300 392" stroke="#3a6a3a" stroke-width="10" fill="none" stroke-dasharray="6 14"/>
  ${[[420, 250], [470, 300], [520, 230], [560, 340], [380, 330]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="10" fill="#3a6a3a"/>`).join("")}
  <path d="M170 180 L480 170 L540 110 L620 60" stroke="#e8c040" stroke-width="5" fill="none" stroke-dasharray="14 10"/>
  <text x="640" y="50" fill="#e8c040" font-size="44" font-family="monospace">?</text>
  <text x="80" y="440" fill="#cfe" font-size="22" font-family="monospace">FLÓRIDA</text><text x="420" y="440" fill="#cfe" font-size="22" font-family="monospace">BAHAMAS</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>5 AVIÕES SAÍRAM</span><span class="red">NENHUM VOLTOU</span></div>
  <div class="art" style="left:160px;top:330px" data-in="treino" data-anim="rise">${formacao(760)}</div>
  <div class="tab" style="left:120px;top:760px">DATA <b data-in="s01" data-anim="type" data-delay="10" data-dur="10">05/12/1945</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="avenger" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>VOO</span><em data-in="voo19" data-anim="type" data-dur="6">19</em></div>
    <div class="row big"><span>AVIÕES</span><em data-in="avenger" data-anim="type" data-delay="6" data-dur="10">5 AVENGER</em></div>
    <div class="row big"><span>BASE</span><em data-in="florida" data-anim="type" data-dur="10">FORT LAUDERDALE</em></div>
    <div class="row big"><span>HORA</span><em class="red" data-in="florida" data-anim="type" data-delay="40" data-dur="6">14H10</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper index" style="left:160px;top:140px" data-in="taylor" data-anim="drop" data-r="-2">
    <div class="avatar"><b>CT</b></div><div class="index-text"><div class="small-label">TEN. CHARLES TAYLOR</div><div class="tiny">LÍDER DO VOO</div></div>
  </div>
  <div class="stamp" style="left:130px;top:480px;font-size:68px" data-in="pacifico" data-anim="stamp" data-r="-4">VETERANO DO PACÍFICO</div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:150px;top:120px;font-size:76px" data-in="bussola" data-anim="stamp" data-r="-4">BÚSSOLA FALHANDO</div>
  <div class="note center" style="top:420px" data-in="keys" data-anim="rise">"ESTOU SOBRE AS KEYS"?</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:160px;top:40px" data-in="bahamas" data-anim="fade">${mapa(760)}</div>
  <div class="stamp" style="left:220px;top:600px;font-size:84px" data-in="mar" data-anim="stamp" data-r="-3">MAR ADENTRO?</div>
</section>

<section class="sc" id="s06">
  <div class="paper index" style="left:160px;top:100px" data-in="cox" data-anim="drop" data-r="2">
    <div class="avatar"><b>RC</b></div><div class="index-text"><div class="small-label">TEN. ROBERT COX</div><div class="tiny">INSTRUTOR NO RÁDIO</div></div>
  </div>
  <div class="note center" style="top:460px" data-in="combustivel" data-anim="rise">COMBUSTÍVEL ACABANDO</div>
</section>

<section class="sc" id="s07">
  <div class="bignum" style="top:300px" data-in="silencio" data-anim="type" data-dur="10">SILÊNCIO</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">BUSCA <b data-in="mariner" data-anim="type" data-dur="8">PBM MARINER</b></div>
  <div class="note center" style="top:300px" data-in="s08" data-anim="rise" data-delay="90">13 HOMENS A BORDO</div>
  <div class="stamp" style="left:200px;top:460px;font-size:96px" data-in="sumiu" data-anim="stamp" data-r="-5">SUMIU TAMBÉM</div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:160px" data-in="s09" data-anim="rise" data-delay="10">HIPÓTESE DA MARINHA</div>
  <div class="stamp" style="left:220px;top:340px;font-size:110px" data-in="fogo" data-anim="stamp" data-r="-4">FOGO NO AR</div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:180px;color:#c8102e" data-in="s10" data-anim="type" data-delay="20" data-dur="8">27 HOMENS</div>
  <div class="stamp" style="left:160px;top:460px;font-size:80px" data-in="destroco" data-anim="stamp" data-r="-4">NENHUM DESTROÇO</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="erro" data-anim="drop" data-r="1">
    <div class="form-title">RELATÓRIO DA MARINHA</div>
    <div class="row big"><span>ANTES</span><em data-in="erro" data-anim="type" data-delay="10" data-dur="10">ERRO DO LÍDER</em></div>
    <div class="row big"><span>DEPOIS</span><em class="red" data-in="desconhecida" data-anim="type" data-dur="10">DESCONHECIDA</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>NASCE A LENDA</span><span class="red">DO TRIÂNGULO</span></div>
  <div class="art" style="left:260px;top:330px" data-in="triangulo" data-anim="rise">${mapa(560)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["avenger", "taylor", "bussola", "mariner", "desconhecida"];
export const hits = ["silencio"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
