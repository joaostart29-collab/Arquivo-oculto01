// Caso 026: a erupção do lago Nyos (Camarões, 1986). Batidas = Moments de productions/026-lago-nyos.
// Palco 1080 x 960. Desenhos são ilustração própria.

const lake = (w = 760, color = "#2c6a8a", cloud = false, pipes = 0) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect x="0" y="0" width="760" height="380" rx="18" fill="#2a3a2a"/>
  <path d="M0 150 L120 60 L240 140 L380 40 L520 140 L640 70 L760 150 V380 H0 Z" fill="#3e5a3a"/>
  <ellipse cx="380" cy="250" rx="300" ry="95" fill="${color}" stroke="#1e2a1e" stroke-width="8"/>
  ${Array.from({ length: pipes }, (_, i) => `<rect x="${330 + i * 50}" y="200" width="14" height="60" fill="#ece2ca"/><circle cx="${337 + i * 50}" cy="195" r="12" fill="#ece2ca" opacity=".5"/>`).join("")}
  ${cloud ? `<path d="M40 210 Q200 150 380 190 Q560 150 720 210 L760 290 Q560 250 380 280 Q200 250 0 290 Z" fill="#ece2ca" opacity=".35"/>` : ""}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O LAGO QUE</span><span class="red">SOLTOU UMA NUVEM</span></div>
  <div class="art" style="left:160px;top:310px" data-in="s01" data-anim="rise" data-delay="10">${lake(760)}</div>
  <div class="tab" style="left:120px;top:720px">CAMARÕES <b data-in="camaroes" data-anim="type" data-dur="10">1986</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">FICHA DO LAGO</div>
    <div class="row big"><span>NOME</span><em data-in="nyos" data-anim="type" data-dur="8">NYOS</em></div>
    <div class="row big"><span>ONDE</span><em data-in="nyos" data-anim="type" data-delay="20" data-dur="12">CRATERA DE VULCÃO</em></div>
    <div class="row big"><span>REGIÃO</span><em data-in="nyos" data-anim="type" data-delay="50" data-dur="10">NOROESTE</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:160px;top:40px" data-in="s03" data-anim="fade">${lake(760)}</div>
  <div class="note center" style="top:470px" data-in="fundo" data-anim="rise">NO FUNDO: GÁS CARBÔNICO</div>
  <div class="tab" style="left:120px;top:620px">FONTE <b data-in="magma" data-anim="type" data-dur="10">MAGMA</b></div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:0px">21 DE AGOSTO DE <b data-in="s04" data-anim="type" data-delay="10" data-dur="10">1986</b></div>
  <div class="note center" style="top:260px" data-in="mexeu" data-anim="rise">O EQUILÍBRIO QUEBROU</div>
  <div class="paper news" style="left:150px;top:400px" data-in="deslizamento" data-anim="drop" data-r="-2">
    <div class="form-title">TEORIA MAIS ACEITA</div><b style="font-size:96px">DESLIZAMENTO</b>
  </div>
</section>

<section class="sc" id="s05">
  <div class="stamp" style="left:160px;top:60px;font-size:96px" data-in="s05" data-anim="stamp" data-delay="10" data-r="-4">DE UMA VEZ</div>
  <div class="art" style="left:160px;top:300px" data-in="refrigerante" data-anim="fade">${lake(760, "#2c6a8a", true)}</div>
  <div class="art" style="left:160px;top:300px" data-in="ferrugem" data-anim="fade" data-delay="10">${lake(760, "#8a3a1a", true)}</div>
</section>

<section class="sc" id="s06">
  <div class="paper form" style="left:140px;top:60px" data-in="s06" data-anim="drop" data-delay="6" data-r="1">
    <div class="form-title">A NUVEM</div>
    <div class="row big"><span>GÁS</span><em data-in="pesado" data-anim="type" data-dur="10">MAIS PESADO</em></div>
    <div class="row big"><span>CAMADA</span><em data-in="vales" data-anim="type" data-delay="20" data-dur="8">~50 M</em></div>
    <div class="row big"><span>ALCANCE</span><em class="red" data-in="vales" data-anim="type" data-delay="60" data-dur="8">+20 KM</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:160px" data-in="s07" data-anim="rise" data-delay="10">ERA NOITE</div>
  <div class="bignum" style="top:330px" data-in="pessoas" data-anim="type" data-dur="12">~1.700</div>
  <div class="note center" style="top:560px" data-in="pessoas" data-anim="rise" data-delay="20">VIDAS PERDIDAS</div>
</section>

<section class="sc" id="s08">
  <div class="paper news" style="left:150px;top:120px" data-in="s08" data-anim="drop" data-delay="6" data-r="-2">
    <div class="form-title">NOME DO FENÔMENO</div><b data-in="erupcao" data-anim="type" data-dur="10" style="font-size:110px">ERUPÇÃO</b>
    <div class="tiny" style="font-size:40px">LÍMNICA</div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:0px">LAGOS CONHECIDOS <b data-in="s09" data-anim="type" data-delay="10" data-dur="6">3</b></div>
  <div class="open-q" style="top:200px" data-in="tres" data-anim="slideL"><i></i><span>NYOS</span><b>!</b></div>
  <div class="open-q" style="top:370px" data-in="tres" data-anim="slideL" data-delay="30"><i></i><span>MONOUN</span><b>!</b></div>
  <div class="open-q" style="top:540px" data-in="kivu" data-anim="slideL"><i></i><span>KIVU</span><b>!</b></div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:0px">PRIMEIRO CANO <b data-in="s10" data-anim="type" data-delay="10" data-dur="10">2001</b></div>
  <div class="art" style="left:160px;top:200px" data-in="cano" data-anim="rise">${lake(760, "#2c6a8a", false, 1)}</div>
  <div class="note center" style="top:620px" data-in="devagar" data-anim="rise">O GÁS SAI AOS POUCOS</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:0px">MAIS DOIS CANOS <b data-in="s11" data-anim="type" data-delay="10" data-dur="10">2011</b></div>
  <div class="art" style="left:160px;top:200px" data-in="dois" data-anim="rise">${lake(760, "#2c6a8a", false, 3)}</div>
  <div class="stamp" style="left:220px;top:620px;font-size:96px" data-in="dois" data-anim="stamp" data-delay="40" data-r="-4">MAIS SEGURO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>E O LAGO</span><span class="red">KIVU?</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${lake(760)}</div>
  <div class="cta" data-in="lago" data-anim="pop" data-delay="20"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["nyos", "magma", "deslizamento", "pesado", "erupcao"];
export const hits = ["ferrugem"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
