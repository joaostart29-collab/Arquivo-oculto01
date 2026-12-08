import { australiaPath, adelaide } from "../art.js";

// Twelve scenes of the Somerton file. Beat names come from the Script's Moments.
// Stage coordinates: 1080 x 960, placed at canvas y = 300 (captions live below y = 1290).
const code = ["WRGOABABD", "MLIAOI", "WTBIMPANETP", "MLIABOAIAQC", "ITTMTSAMSTGAB"];

const car = `<svg class="car" viewBox="0 0 420 170" width="420" height="170">
  <path d="M12 122 L12 98 Q14 84 44 78 L112 72 Q146 30 196 25 L262 25 Q304 28 334 66 L384 76 Q404 82 404 104 L404 122 Z" fill="#141417" stroke="#e9dfc8" stroke-width="4"/>
  <path d="M128 72 Q152 40 196 36 L226 36 L226 72 Z M238 36 L262 36 Q296 40 318 70 L238 72 Z" fill="#2a3a44" stroke="#e9dfc8" stroke-width="3"/>
  <circle cx="96" cy="124" r="30" fill="#0b0b0d" stroke="#e9dfc8" stroke-width="4"/><circle cx="96" cy="124" r="10" fill="#e9dfc8"/>
  <circle cx="322" cy="124" r="30" fill="#0b0b0d" stroke="#e9dfc8" stroke-width="4"/><circle cx="322" cy="124" r="10" fill="#e9dfc8"/>
</svg>`;

const bottle = `<svg viewBox="0 0 200 300" width="200" height="300">
  <rect x="78" y="10" width="44" height="34" rx="6" fill="#8a6a46"/>
  <path d="M84 44 L116 44 L116 86 Q170 104 170 160 L170 270 Q170 290 150 290 L50 290 Q30 290 30 270 L30 160 Q30 104 84 86 Z" fill="#2d4a3a" stroke="#9fc2a6" stroke-width="4" opacity=".95"/>
  <rect x="48" y="158" width="104" height="92" fill="#e9dfc8"/>
  <text x="100" y="232" text-anchor="middle" font-size="84" fill="#c8102e" style="font-family:var(--display)">?</text>
</svg>`;

const dialHoles = Array.from({ length: 10 }, (_, i) => {
  const a = ((i * 27 + 40) * Math.PI) / 180;
  return `<circle cx="${(150 + 104 * Math.cos(a)).toFixed(1)}" cy="${(150 + 104 * Math.sin(a)).toFixed(1)}" r="22" fill="#0b0b0d" stroke="#e9dfc8" stroke-width="3"/>`;
}).join("");

const silhouetteMan = `<g fill="#0b0b0d" stroke="#0b0b0d" stroke-linecap="round">
  <circle cx="662" cy="352" r="33"/>
  <line x1="654" y1="396" x2="598" y2="500" stroke-width="70"/>
  <line x1="598" y1="506" x2="404" y2="524" stroke-width="34"/>
  <line x1="594" y1="518" x2="414" y2="552" stroke-width="34"/>
  <line x1="640" y1="410" x2="578" y2="498" stroke-width="22"/>
  <ellipse cx="392" cy="512" rx="16" ry="24"/><ellipse cx="402" cy="546" rx="16" ry="24"/>
</g>`;

const bust = `<svg viewBox="0 0 320 400" width="320" height="400">
  <path d="M120 40 Q200 10 240 80 Q262 120 252 150 L268 190 L250 200 L254 230 Q250 262 214 262 L206 300 Q260 320 300 400 L20 400 Q40 320 110 296 Q80 240 84 180 Q78 70 120 40 Z" fill="#d9d3c6" stroke="#f4efe6" stroke-width="3"/>
  <path d="M118 46 Q160 24 214 40" stroke="#6b5a45" stroke-width="3" fill="none"/>
  <path d="M112 56 Q150 34 206 48" stroke="#6b5a45" stroke-width="2" fill="none"/>
</svg>`;

const rungs = Array.from({ length: 13 }, (_, i) => `<i style="top:${i * 30}px"></i>`).join("");

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O BILHETE</span><span class="red">DO HOMEM SEM NOME</span></div>
  <div class="scrap big" style="left:150px;top:330px" data-r="-3"><span>Tamám Shud</span></div>
  <div class="tape-label" style="left:330px;top:290px" data-in="bilhete" data-anim="rise" data-r="2">NO BOLSO DO MORTO</div>
  <div class="question" style="left:0;right:0;top:660px" data-in="start" data-anim="none" data-out="acabou1">O QUE ESTE BILHETE QUER DIZER?</div>
  <div class="stamp" style="left:300px;top:640px;font-size:118px" data-in="acabou1" data-anim="stamp" data-r="-9">ACABOU.</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:0px">DATA <b data-in="data" data-anim="type" data-dur="22">01 · 12 · 1948</b></div>
  <div class="map" data-in="s02" data-anim="fade" data-out="corpo" style="left:200px;top:150px">
    <svg viewBox="0 0 660 600" width="660" height="600"><path class="aus" d="${australiaPath}" data-in="s02" data-anim="draw" data-dur="26"/></svg>
    <div class="pin" data-r="-45" style="left:${adelaide[0] - 22}px;top:${adelaide[1] - 62}px" data-in="local" data-anim="drop"></div>
    <div class="pin-label" style="left:${adelaide[0] - 250}px;top:${adelaide[1] + 26}px" data-in="local" data-anim="rise" data-delay="4">SOMERTON · ADELAIDE</div>
  </div>
  <div class="beach" data-in="corpo" data-anim="fade" style="left:90px;top:190px">
    <svg viewBox="0 0 900 600" width="900" height="600">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101a2c"/><stop offset=".75" stop-color="#4a3b4a"/><stop offset="1" stop-color="#a5694a"/></linearGradient></defs>
      <rect width="900" height="230" fill="url(#sky)"/>
      <rect y="230" width="900" height="120" fill="#1d2f3d"/>
      <rect y="350" width="900" height="250" fill="#b59a6e"/>
      <rect x="700" y="170" width="200" height="430" fill="#55504a"/>
      <g stroke="#3b3631" stroke-width="3"><line x1="700" y1="250" x2="900" y2="250"/><line x1="700" y1="330" x2="900" y2="330"/><line x1="700" y1="410" x2="900" y2="410"/><line x1="700" y1="490" x2="900" y2="490"/></g>
      ${silhouetteMan}
    </svg>
    <div class="wave" style="top:250px"></div><div class="wave" style="top:290px"></div><div class="wave" style="top:328px"></div>
  </div>
  <div class="ring" style="left:520px;top:520px" data-in="muro" data-anim="pop"></div>
  <div class="note" style="left:110px;top:850px" data-in="paleto" data-anim="rise">DE PALETÓ E GRAVATA</div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:110px;top:40px" data-r="1.5">
    <div class="form-title">FICHA DE IDENTIFICAÇÃO</div>
    <div class="row"><span>NOME</span><em>— — — — —</em></div>
    <div class="row"><span>DOCUMENTOS</span><em class="red" data-in="documento" data-anim="type" data-dur="10">NENHUM</em></div>
    <div class="row"><span>ETIQUETAS</span><em class="red" data-in="cortadas" data-anim="type" data-dur="12" data-delay="6">CORTADAS</em></div>
  </div>
  <div class="label-tag" data-split="cortadas" style="left:330px;top:560px" data-in="etiquetas" data-anim="drop" data-r="-4">
    <div class="half l"><span>TAILORED</span></div><div class="half r"><span>BY ▇▇▇▇</span></div>
    <div class="cut" data-in="cortadas" data-anim="fade" data-dur="3"></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="paper report" style="left:100px;top:20px" data-r="-1.2">
    <div class="form-title">RELATÓRIO DE AUTÓPSIA</div>
    <div class="sub">ADELAIDE · DEZEMBRO DE 1948</div>
    <div class="bars"><i style="width:92%"></i><i style="width:78%"></i><i style="width:86%"></i><i style="width:60%"></i></div>
    <div class="row big"><span>CAUSA DA MORTE</span></div>
  </div>
  <div class="stamp" style="left:110px;top:500px;font-size:84px" data-in="causa" data-anim="stamp" data-r="-7">INDETERMINADA</div>
  <div class="bottle" style="left:720px;top:600px" data-in="veneno" data-anim="slideR" data-r="8">${bottle}</div>
  <div class="xmark" style="left:710px;top:640px" data-in="nenhum" data-anim="pop"></div>
  <div class="note" style="left:70px;top:800px" data-in="nenhum" data-anim="rise" data-delay="4">NENHUM VENENO ENCONTRADO</div>
</section>

<section class="sc" id="s05">
  <div class="chip" style="left:120px;top:10px"><span data-in="s05" data-anim="type" data-dur="14">MESES DEPOIS</span></div>
  <div class="pocket" style="left:240px;top:170px" data-in="s05" data-anim="fade" data-out="tamam">
    <div class="pocket-in"></div>
    <div class="roll" data-in="rolo" data-anim="rise"></div>
  </div>
  <div class="strip-wrap" style="left:140px;top:300px" data-in="tamam" data-anim="grow" data-dur="10" data-r="-2">
    <div class="scrap"><span>Tamám Shud</span></div>
  </div>
  <div class="note" style="left:200px;top:540px" data-in="persa" data-anim="rise">EM PERSA</div>
  <div class="stamp" style="left:420px;top:600px;font-size:104px" data-in="acabou2" data-anim="stamp" data-r="-6">= ACABOU</div>
</section>

<section class="sc" id="s06">
  <div class="page" style="left:200px;top:40px" data-out="rubaiyat" data-r="-2">
    <div class="page-lines"><i></i><i></i><i></i><i></i><i></i><i></i><i style="width:40%"></i></div>
    <div class="page-end">ÚLTIMA PÁGINA</div>
    <div class="hole"></div>
  </div>
  <div class="scrap mini" style="left:595px;top:696px" data-in="ultima" data-anim="drop" data-out="rubaiyat" data-r="-2"><span>Tamám Shud</span></div>
  <div class="cover" style="left:260px;top:30px" data-in="rubaiyat" data-anim="pop" data-r="-3" data-out="carro" data-outmode="dim">
    <div class="cover-in"><b>RUBAIYAT</b><span>OMAR KHAYYAM</span></div>
  </div>
  <div class="car-wrap" style="left:330px;top:620px" data-in="carro" data-anim="slideR" data-dur="16">${car}</div>
  <div class="note" style="left:140px;top:840px" data-in="carro" data-anim="rise" data-delay="8">JOGADO NUM CARRO, PERTO DA PRAIA</div>
</section>

<section class="sc" id="s07">
  <div class="paper back" style="left:90px;top:30px" data-r="1">
    <div class="small-label">CONTRACAPA DO LIVRO</div>
    ${code
      .map(
        (line, i) =>
          `<div class="code${i === 1 ? " struck" : ""}"><span data-in="letras" data-anim="type" data-delay="${[0, 15, 25, 44, 62][i]}" data-dur="${line.length * 1.6}">${line}</span>${
            i === 1 ? `<i class="strike" data-in="letras" data-anim="grow" data-delay="28" data-dur="6"></i>` : ""
          }</div>`,
      )
      .join("")}
    <div class="scan" data-in="codigo" data-anim="fade"></div>
  </div>
  <div class="stamp" style="left:240px;top:700px;font-size:100px" data-in="ninguem" data-anim="stamp" data-r="-8">NÃO DECIFRADO</div>
</section>

<section class="sc" id="s08">
  <div class="dial" style="left:110px;top:40px" data-in="s08" data-anim="pop">
    <svg viewBox="0 0 300 300" width="300" height="300"><circle cx="150" cy="150" r="146" fill="#1b1b1f" stroke="#e9dfc8" stroke-width="4"/><g class="dial-rot" data-spin="telefone" style="transform-origin:150px 150px">${dialHoles}</g><circle cx="150" cy="150" r="52" fill="#e9dfc8"/></svg>
  </div>
  <div class="paper phone-card" style="left:460px;top:90px" data-in="telefone" data-anim="slideR" data-r="3">
    <div class="small-label">TELEFONE ANOTADO</div><div class="redact"></div>
  </div>
  <div class="paper index" style="left:170px;top:420px" data-in="enfermeira" data-anim="drop" data-r="-2">
    <div class="avatar"><b>?</b></div>
    <div class="index-text"><div class="small-label">ENFERMEIRA</div><div class="redact short"></div><div class="tiny">MORAVA PERTO DA PRAIA</div></div>
  </div>
  <div class="stamp" style="left:300px;top:740px;font-size:76px" data-in="negou" data-anim="stamp" data-r="-6">“NÃO O CONHECIA”</div>
</section>

<section class="sc" id="s09">
  <div class="year"><span class="year-num" data-count="1948:2021" data-from="anos" data-to="ano2021">1948</span></div>
  <div class="note center" style="top:380px" data-in="anos" data-anim="rise">MAIS DE 70 ANOS SEM NOME</div>
  <div class="folder" style="left:130px;top:480px" data-in="homem" data-anim="drop" data-r="-2">
    <div class="folder-tab">CASO SOMERTON</div>
    <div class="folder-body"><b>HOMEM DE SOMERTON</b><span>IDENTIDADE: DESCONHECIDA</span></div>
  </div>
  <div class="stamp" style="left:390px;top:780px;font-size:100px" data-in="exumaram" data-anim="stamp" data-r="-8">EXUMADO</div>
</section>

<section class="sc" id="s10">
  <div class="chip" style="left:120px;top:0px"><span data-in="s10" data-anim="type" data-dur="10">2022</span></div>
  <div class="dna" style="left:120px;top:150px" data-in="cientistas" data-anim="fade" data-out="nome" data-outmode="dim"><div class="helix">${rungs}</div></div>
  <div class="note" style="left:60px;top:590px" data-in="cientistas" data-anim="rise" data-out="nome" data-outmode="dim">PROFESSOR + GENEALOGISTA</div>
  <div class="bust" style="left:600px;top:110px" data-in="cabelo" data-anim="slideR" data-out="nome" data-outmode="dim">${bust}<div class="lens"></div></div>
  <div class="note sm" style="left:470px;top:700px" data-in="mascara" data-anim="rise" data-out="nome" data-outmode="dim">FIOS DE CABELO NA<br>MÁSCARA MORTUÁRIA</div>
  <div class="name-card" data-in="nome" data-anim="fade">
    <div class="name"><span data-in="nome" data-anim="type" data-dur="16">CARL WEBB</span></div>
    <div class="underline" data-in="nome" data-anim="grow" data-delay="12" data-dur="10"></div>
    <div class="facts">
      <div data-in="engenheiro" data-anim="rise">ENGENHEIRO ELETRICISTA</div>
      <div data-in="engenheiro" data-anim="rise" data-delay="18">MELBOURNE</div>
      <div class="red" data-in="poemas" data-anim="pop">ESCREVIA POEMAS</div>
    </div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="paper id-card" style="left:150px;top:20px" data-r="-1.5"><div class="small-label">NOME PROPOSTO</div><b>CARL WEBB?</b></div>
  <div class="stamp" style="left:210px;top:300px;font-size:82px" data-in="naoconfirmou" data-anim="stamp" data-r="-7">NÃO CONFIRMADO</div>
  <div class="open-q" style="top:480px" data-in="morreu" data-anim="slideL"><i></i><span>DO QUE ELE MORREU</span><b>?</b></div>
  <div class="open-q" style="top:660px" data-in="codigo2" data-anim="slideL"><i></i><span>O QUE O CÓDIGO DIZ</span><b>?</b></div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>E PRA VOCÊ,</span><span class="red">O BILHETE ERA...</span></div>
  <div class="choice" style="left:110px;top:300px" data-in="despedida" data-anim="pop"><b>A</b><span>UMA DESPEDIDA</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="recado" data-anim="pop"><b>B</b><span>UM RECADO</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

// Beats that reveal a clue (drive the "PISTA n DE N" badge) and the big hits that shake the camera.
export const clues = ["tamam", "rubaiyat", "codigo", "telefone", "cabelo"];
export const hits = ["nome"];
