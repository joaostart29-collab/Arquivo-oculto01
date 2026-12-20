// Caso 045: Encontro das Águas (Manaus). Batidas = Moments de productions/045-encontro-das-aguas.
// Palco 1080 x 960. Desenhos são ilustração própria.

const rios = (w = 760) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#2f5a2a"/>
  <path d="M0 120 Q380 150 760 170 L760 300 Q380 280 0 300 Z" fill="#c9a060"/>
  <path d="M0 120 Q380 150 760 170 L760 225 Q380 215 0 210 Z" fill="#2a1a10"/>
  <path d="M0 210 Q380 215 760 225" stroke="#ece2ca" stroke-width="3" stroke-dasharray="14 10" fill="none"/>
</svg>`;

const barco = (w = 220) => `<svg viewBox="0 0 220 120" width="${w}" height="${w * 120 / 220}"><path d="M10 70 L210 70 L180 110 L40 110 Z" fill="#efe6cf"/><rect x="70" y="30" width="80" height="40" fill="#c8102e"/></svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>DOIS RIOS</span><span class="red">SEM SE MISTURAR</span></div>
  <div class="tab" style="left:120px;top:360px">PERTO DE <b data-in="manaus" data-anim="type" data-dur="6">MANAUS</b></div>
  <div class="art" style="left:160px;top:560px" data-in="lado" data-anim="rise">${rios(760)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="negro" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>RIO NEGRO</span><em data-in="negro" data-anim="type" data-delay="6" data-dur="8">ESCURO</em></div>
    <div class="row big"><span>SOLIMÕES</span><em class="red" data-in="solimoes" data-anim="type" data-delay="6" data-dur="8">BARRENTO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:100px" data-in="satelite" data-anim="rise">VISTO DO ESPAÇO</div>
  <div class="art" style="left:160px;top:260px" data-in="satelite" data-anim="fade" data-delay="20">${rios(760)}</div>
  <div class="art" style="left:430px;top:690px" data-in="perto" data-anim="pop">${barco(220)}</div>
</section>

<section class="sc" id="s04">
  <div class="bignum" style="top:180px" data-in="seis" data-anim="type" data-dur="8">+6 KM</div>
  <div class="note center" style="top:440px" data-in="s04" data-anim="rise" data-delay="120">LADO A LADO</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">MOTIVO 1 <b data-in="temperatura" data-anim="type" data-dur="8">TEMPERATURA</b></div>
  <div class="paper form" style="left:140px;top:260px;width:800px" data-in="temperatura" data-anim="drop" data-delay="30" data-r="1">
    <div class="row big"><span>NEGRO</span><em data-in="temperatura" data-anim="type" data-delay="60" data-dur="6">28 °C</em></div>
    <div class="row big"><span>SOLIMÕES</span><em class="red" data-in="temperatura" data-anim="type" data-delay="120" data-dur="6">22 °C</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">MOTIVO 2 <b data-in="velocidade" data-anim="type" data-dur="8">VELOCIDADE</b></div>
  <div class="paper form" style="left:140px;top:260px;width:800px" data-in="velocidade" data-anim="drop" data-delay="30" data-r="-1">
    <div class="row big"><span>NEGRO</span><em data-in="velocidade" data-anim="type" data-delay="60" data-dur="6">2 KM/H</em></div>
    <div class="row big"><span>SOLIMÕES</span><em class="red" data-in="quatro" data-anim="type" data-dur="6">4 A 6 KM/H</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">MOTIVO 3 <b data-in="densidade" data-anim="type" data-dur="8">DENSIDADE</b></div>
  <div class="note center" style="top:320px" data-in="terra" data-anim="rise">TERRA E AREIA DOS ANDES</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:160px" data-in="folhas" data-anim="rise">FOLHAS E PLANTAS</div>
  <div class="note center" style="top:340px" data-in="folhas" data-anim="rise" data-delay="40">DISSOLVIDAS NA ÁGUA</div>
  <div class="stamp" style="left:220px;top:520px;font-size:84px" data-in="s08" data-anim="stamp" data-delay="160" data-r="-3">POUCO SEDIMENTO</div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:160px" data-in="s09" data-anim="rise" data-delay="20">DEMORA A ENTRAR</div>
  <div class="stamp" style="left:220px;top:400px;font-size:96px" data-in="mistura" data-anim="stamp" data-r="-4">A MISTURA</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:140px" data-in="s10" data-anim="rise" data-delay="40">O RIO MUDA DE NOME</div>
  <div class="stamp" style="left:200px;top:380px;font-size:110px" data-in="amazonas" data-anim="stamp" data-r="-3">AMAZONAS</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s11" data-anim="type" data-delay="10" data-dur="6">2010</b></div>
  <div class="note center" style="top:260px" data-in="iphan" data-anim="rise">TOMBAMENTO PELO IPHAN</div>
  <div class="stamp" style="left:110px;top:440px;font-size:62px" data-in="nacional" data-anim="stamp" data-r="-3">PATRIMÔNIO NACIONAL</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UM DOS PASSEIOS</span><span class="red">MAIS FAMOSOS</span></div>
  <div class="art" style="left:260px;top:320px" data-in="passeio" data-anim="rise">${rios(560)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["negro", "solimoes", "temperatura", "velocidade", "densidade"];
export const hits = ["amazonas"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
