// Caso 025: o sumiço do USS Cyclops (1918). Batidas = Moments de productions/025-uss-cyclops.
// Palco 1080 x 960. Desenhos são ilustração própria.

const ship = (w = 760) => `<svg viewBox="0 0 760 300" width="${w}" height="${w * 300 / 760}">
  <rect x="0" y="0" width="760" height="300" rx="18" fill="#1c2a3a"/>
  <path d="M0 230 Q95 215 190 230 T380 230 T570 230 T760 230 V300 H0 Z" fill="#2c4a66"/>
  <path d="M90 200 L670 200 L630 250 L130 250 Z" fill="#3a3a40" stroke="#ece2ca" stroke-width="4"/>
  <rect x="520" y="150" width="90" height="50" fill="#ece2ca"/>
  <rect x="545" y="110" width="22" height="40" fill="#3a3a40"/>
  ${[160, 250, 340, 430].map(x => `<path d="M${x} 200 V70 M${x - 30} 90 H${x + 30} M${x} 80 L${x - 30} 150 M${x} 80 L${x + 30} 150" stroke="#ece2ca" stroke-width="5" fill="none"/>`).join("")}
</svg>`;

const map = (w = 760) => `<svg viewBox="0 0 760 520" width="${w}" height="${w * 520 / 760}">
  <rect x="0" y="0" width="760" height="520" rx="18" fill="#1c2a3a"/>
  <path d="M120 40 Q200 60 230 120 Q260 170 300 175 L330 210 Q290 230 270 200 Q220 190 190 150 Q140 110 120 40 Z" fill="#c9a874"/>
  <path d="M420 300 Q520 290 600 330 Q660 380 620 470 Q590 520 560 520 L480 520 Q450 430 420 380 Z" fill="#c9a874"/>
  <circle cx="300" cy="175" r="9" fill="#ece2ca"/><text x="250" y="160" fill="#ece2ca" font-size="22" font-family="monospace">BALTIMORE</text>
  <circle cx="470" cy="260" r="9" fill="#ece2ca"/><text x="490" y="255" fill="#ece2ca" font-size="22" font-family="monospace">BARBADOS</text>
  <circle cx="610" cy="470" r="9" fill="#ece2ca"/><text x="500" y="505" fill="#ece2ca" font-size="22" font-family="monospace">RIO</text>
  <path d="M610 470 Q560 340 470 260" stroke="#ece2ca" stroke-width="5" stroke-dasharray="14 10" fill="none"/>
  <path d="M470 260 Q400 220 360 210" stroke="#c8102e" stroke-width="6" stroke-dasharray="14 10" fill="none"/>
  <text x="330" y="250" fill="#c8102e" font-size="60" font-family="sans-serif" font-weight="bold">?</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>SUMIU NO MAR</span><span class="red">SEM PEDIR SOCORRO</span></div>
  <div class="art" style="left:160px;top:320px" data-in="s01" data-anim="rise" data-delay="10">${ship(760)}</div>
  <div class="tab" style="left:120px;top:680px">A BORDO <b data-in="trezentas" data-anim="type" data-dur="10">306 PESSOAS</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">FICHA DO NAVIO</div>
    <div class="row big"><span>NOME</span><em data-in="cyclops" data-anim="type" data-dur="10">USS CYCLOPS</em></div>
    <div class="row big"><span>TIPO</span><em data-in="cyclops" data-anim="type" data-delay="20" data-dur="10">CARVOEIRO</em></div>
    <div class="row"><span>FUNÇÃO</span><em data-in="frota" data-anim="type" data-dur="12">ABASTECER A FROTA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:0px">FEVEREIRO DE <b data-in="s03" data-anim="type" data-delay="10" data-dur="10">1918</b></div>
  <div class="paper form" style="left:140px;top:200px" data-in="brasil" data-anim="drop" data-r="1">
    <div class="form-title">CARGA</div>
    <div class="row big"><span>SAÍDA</span><em data-in="brasil" data-anim="type" data-delay="8" data-dur="10">RIO DE JANEIRO</em></div>
    <div class="row big"><span>MINÉRIO</span><em class="red" data-in="manganes" data-anim="type" data-dur="10">MANGANÊS</em></div>
    <div class="row big"><span>PESO</span><em data-in="manganes" data-anim="type" data-delay="24" data-dur="10">~10 MIL T</em></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:160px;top:40px" data-in="s04" data-anim="rise" data-delay="6">${map(760)}</div>
  <div class="stamp" style="left:180px;top:640px;font-size:80px" data-in="barbados" data-anim="stamp" data-r="-4">FORA DO PLANO</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:0px">ÚLTIMA VEZ VISTO <b data-in="s05" data-anim="type" data-delay="10" data-dur="10">4 DE MARÇO</b></div>
  <div class="open-q" style="top:220px" data-in="visto" data-anim="slideL"><i></i><span>DESTROÇOS</span><b>?</b></div>
  <div class="open-q" style="top:390px" data-in="visto" data-anim="slideL" data-delay="20"><i></i><span>RÁDIO</span><b>?</b></div>
  <div class="stamp" style="left:220px;top:600px;font-size:100px" data-in="visto" data-anim="stamp" data-delay="50" data-r="-5">NADA</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:0px">1º DE JUNHO DE <b data-in="s06" data-anim="type" data-delay="10" data-dur="10">1918</b></div>
  <div class="paper index" style="left:160px;top:240px" data-in="roosevelt" data-anim="drop" data-r="-2">
    <div class="avatar"><b>FR</b></div><div class="index-text"><div class="small-label">FRANKLIN ROOSEVELT</div><div class="tiny">SECRETÁRIO ASSISTENTE DA MARINHA</div></div>
  </div>
  <div class="stamp" style="left:170px;top:600px;font-size:96px" data-in="roosevelt" data-anim="stamp" data-delay="40" data-r="-4">NAVIO PERDIDO</div>
</section>

<section class="sc" id="s07">
  <div class="paper index" style="left:160px;top:60px" data-in="s07" data-anim="drop" data-delay="6" data-r="2">
    <div class="avatar"><b>GW</b></div><div class="index-text"><div class="small-label">GEORGE WORLEY</div><div class="tiny">CAPITÃO DO CYCLOPS</div></div>
  </div>
  <div class="note center" style="top:420px" data-in="worley" data-anim="rise" data-delay="10">NASCEU COMO JOHANN WICHMANN</div>
  <div class="stamp" style="left:250px;top:560px;font-size:100px" data-in="alemanha" data-anim="stamp" data-r="-5">ALEMANHA</div>
</section>

<section class="sc" id="s08">
  <div class="open-q" style="top:80px" data-in="s08" data-anim="slideL" data-delay="10"><i></i><span>MOTIM</span><b>?</b></div>
  <div class="open-q" style="top:250px" data-in="sabotagem" data-anim="slideL"><i></i><span>SABOTAGEM</span><b>?</b></div>
  <div class="open-q" style="top:420px" data-in="sabotagem" data-anim="slideL" data-delay="20"><i></i><span>SUBMARINO</span><b>?</b></div>
  <div class="note center" style="top:640px" data-in="negou" data-anim="rise">A ALEMANHA NEGOU</div>
</section>

<section class="sc" id="s09">
  <div class="paper index" style="left:160px;top:60px" data-in="s09" data-anim="drop" data-delay="6" data-r="-2">
    <div class="avatar"><b>CN</b></div><div class="index-text"><div class="small-label">CONRAD NERVIG</div><div class="tiny">OFICIAL QUE SERVIU NO NAVIO</div></div>
  </div>
  <div class="paper news" style="left:150px;top:380px" data-in="nervig" data-anim="drop" data-delay="20" data-r="1">
    <div class="form-title">SUSPEITA DELE</div><b data-in="carregada" data-anim="type" data-dur="10">A CARGA</b>
  </div>
</section>

<section class="sc" id="s10">
  <div class="paper form" style="left:140px;top:60px" data-in="s10" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">ESTADO DO NAVIO</div>
    <div class="row big"><span>MOTOR</span><em class="red" data-in="motores" data-anim="type" data-dur="10">COM DEFEITO</em></div>
    <div class="row big"><span>PESO</span><em class="red" data-in="motores" data-anim="type" data-delay="40" data-dur="10">ACIMA DO LIMITE</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:160px;top:40px" data-in="s11" data-anim="fade" data-delay="6">${map(760)}</div>
  <div class="stamp" style="left:70px;top:640px;font-size:58px" data-in="bermudas" data-anim="stamp" data-r="-4">TRIÂNGULO DAS BERMUDAS</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>NUNCA FOI</span><span class="red">ENCONTRADO</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${ship(760)}</div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["cyclops", "barbados", "worley", "nervig", "motores"];
export const hits = ["alemanha"];

export const css = `
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
