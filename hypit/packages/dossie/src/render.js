import { sealVisualTrack } from "@hypit/composition";
import { htmlVisual } from "@hypit/html-program";
import { assertTemporalWindowFor } from "@hypit/temporal";
import { noisePng } from "./art.js";
import { casos } from "./casos/index.js";
import { client } from "./client.js";

const GRAIN = noisePng(256, 7, 90);
const FIBER = noisePng(220, 31, 40);
const INK = noisePng(160, 5, 255, 0.22);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const sty = (o) => Object.entries(o).map(([name, value]) => ({ name, value }));

const css = `
:scope{pointer-events:none;overflow:hidden;background:#0b0a09;color:#e9dfc8;font-family:var(--display)}
.fr{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}
.desk{position:absolute;inset:0;background:radial-gradient(ellipse 80% 55% at 50% 40%,#3b2d21 0%,#1b1511 48%,#090808 85%)}
.desk::after{content:"";position:absolute;inset:0;background-image:url(${FIBER});background-size:220px;opacity:.55}
.light{position:absolute;inset:0;background:radial-gradient(ellipse 62% 40% at 50% 38%,rgba(255,206,140,.17),transparent 72%)}
.cam{position:absolute;left:0;top:300px;width:1080px;height:960px;transform-origin:50% 45%}
.sc{position:absolute;inset:0;display:none}
.sc>*{position:absolute}
.cap-bed{position:absolute;left:0;right:0;top:1250px;bottom:0;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.55) 18%,rgba(0,0,0,.72))}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse 88% 72% at 50% 42%,rgba(0,0,0,0) 52%,rgba(0,0,0,.8) 100%)}
.flash{position:absolute;inset:0;background:#f6ecd8;opacity:0}
.grain{position:absolute;inset:0;background-image:url(${GRAIN});background-size:256px;opacity:.16}
.hdr{position:absolute;left:60px;right:60px;top:194px;height:66px;display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid rgba(233,223,200,.22)}
.logo{display:flex;align-items:center;gap:16px;font-size:36px;letter-spacing:8px}
.logo i{width:22px;height:22px;background:#d01a2e;box-shadow:0 0 18px rgba(208,26,46,.7)}
.case{font-family:var(--mono);font-size:32px;letter-spacing:2px;opacity:.85}
.badge{position:absolute;right:60px;top:276px;padding:6px 18px 8px;background:#c8102e;color:#fff;font-size:32px;letter-spacing:4px;transform-origin:right center;opacity:0}
.badge b,.badge i{font-weight:inherit;font-style:normal}
.badge.hot{box-shadow:0 0 34px rgba(255,40,60,.75)}
.red{color:#e3283d}
.headline{left:0;right:0;top:10px;text-align:center;font-size:108px;line-height:1.02;letter-spacing:2px;text-shadow:0 8px 30px rgba(0,0,0,.8)}
.headline span{display:block}
.headline.small{font-size:96px}
.scrap{filter:drop-shadow(0 26px 30px rgba(0,0,0,.7))}
.scrap span{display:block;background:#ece2ca url(${FIBER});color:#1d1a16;font-family:var(--serif);font-style:italic;white-space:nowrap;text-align:center;
  clip-path:polygon(0 8%,4% 0,11% 6%,19% 1%,27% 7%,36% 2%,44% 8%,53% 1%,61% 6%,70% 0,78% 7%,87% 2%,94% 7%,100% 2%,98% 30%,100% 55%,97% 78%,100% 100%,92% 94%,83% 100%,74% 94%,65% 99%,56% 93%,47% 100%,38% 94%,29% 99%,20% 93%,11% 100%,3% 95%,0 100%,2% 70%,0 45%,3% 24%)}
.scrap.big span{width:780px;font-size:132px;padding:48px 0 58px}
.strip-wrap{transform-origin:left center}
.strip-wrap .scrap span{width:800px;font-size:124px;padding:40px 0 52px}
.scrap.mini span{width:250px;font-size:44px;padding:14px 0 18px}
.question{text-align:center;font-family:var(--mono);font-size:40px;letter-spacing:2px;color:#e9dfc8}
.tape-label{background:rgba(236,226,202,.95);color:#1d1a16;font-family:var(--mono);font-size:36px;padding:10px 24px;box-shadow:0 10px 24px rgba(0,0,0,.6);white-space:nowrap}
.stamp{color:#d61f33;border:10px solid #d61f33;border-radius:12px;padding:4px 30px 10px;letter-spacing:5px;line-height:1.08;white-space:nowrap;transform-origin:center;
  -webkit-mask-image:url(${INK});-webkit-mask-size:120px;mask-image:url(${INK});mask-size:120px;text-shadow:0 0 1px #d61f33}
.note{background:rgba(10,10,10,.86);border-left:9px solid #c8102e;padding:10px 24px 12px;font-size:46px;letter-spacing:3px;line-height:1.15;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.55)}
.note.sm{font-size:38px}
.note.center{left:0;right:0;margin:auto;width:fit-content}
.tab{font-family:var(--mono);font-size:38px;letter-spacing:4px;color:rgba(233,223,200,.75)}
.tab b{display:block;font-family:var(--display);font-weight:inherit;font-size:92px;letter-spacing:8px;color:#e9dfc8;min-height:110px}
.aus{fill:rgba(233,223,200,.07);stroke:#e9dfc8;stroke-width:3;stroke-linejoin:round}
.map{width:660px;height:600px}
.pin{width:44px;height:44px;background:#e3283d;border-radius:50% 50% 50% 0;box-shadow:0 0 26px rgba(227,40,61,.9)}
.pin::after{content:"";position:absolute;left:14px;top:14px;width:16px;height:16px;border-radius:50%;background:#fff}
.pin-label,.map>*{position:absolute}
.pin-label{font-size:40px;letter-spacing:3px;background:rgba(12,11,10,.8);padding:6px 16px;white-space:nowrap;border:2px solid rgba(233,223,200,.3)}
.beach{width:900px;height:600px;overflow:hidden;border:14px solid #e9dfc8;box-shadow:0 30px 60px rgba(0,0,0,.7);box-sizing:content-box}
.beach svg{position:absolute;left:0;top:0}
.wave{position:absolute;left:0;width:1100px;height:3px;background:repeating-linear-gradient(90deg,rgba(233,223,200,.45) 0 46px,transparent 46px 120px)}
.ring{width:300px;height:300px;border:8px solid #e3283d;border-radius:50%;box-shadow:0 0 24px rgba(227,40,61,.7)}
.paper{background:#ece2ca url(${FIBER});color:#1d1a16;box-shadow:0 30px 60px rgba(0,0,0,.7);padding:40px 52px;box-sizing:border-box}
.form{width:800px}
.form-title{font-size:54px;letter-spacing:4px;border-bottom:5px solid #1d1a16;padding-bottom:8px}
.sub{font-family:var(--mono);font-size:30px;margin-top:12px}
.row{display:flex;justify-content:space-between;align-items:baseline;font-family:var(--mono);font-size:40px;margin-top:38px;border-bottom:2px dashed rgba(0,0,0,.35);padding-bottom:10px}
.row em{font-style:normal;font-family:var(--display);font-size:52px;letter-spacing:3px;min-width:10px}
.row.big{font-family:var(--display);font-size:52px;letter-spacing:3px;margin-top:46px;border-bottom:4px solid #1d1a16}
.label-tag{width:380px;height:150px}
.half{position:absolute;top:0;width:190px;height:150px;background:#f4efe6;box-shadow:0 14px 28px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;font-size:40px;letter-spacing:3px;color:#3b3631;box-sizing:border-box}
.half.l{left:0;border:4px dashed #9a8a74;border-right:none}
.half.r{left:190px;border:4px dashed #9a8a74;border-left:none}
.cut{position:absolute;left:186px;top:-30px;width:8px;height:210px;background:repeating-linear-gradient(#e3283d 0 16px,transparent 16px 26px)}
.report{width:820px}
.bars i{display:block;height:22px;background:rgba(29,26,22,.85);margin-top:24px}
.bottle,.xmark,.dial,.car-wrap,.bust{width:fit-content}
.xmark{width:220px;height:220px}
.xmark::before,.xmark::after{content:"";position:absolute;left:-10px;top:100px;width:240px;height:22px;background:#e3283d;border-radius:6px;transform:rotate(45deg);box-shadow:0 0 20px rgba(227,40,61,.8)}
.xmark::after{transform:rotate(-45deg)}
.chip{background:#c8102e;color:#fff;font-family:var(--mono);font-size:44px;letter-spacing:4px;padding:8px 22px 10px;min-width:40px;min-height:56px}
.pocket{width:600px;height:520px;border-radius:26px;background:repeating-linear-gradient(45deg,#2a2c31 0 10px,#25272c 10px 20px);box-shadow:0 30px 60px rgba(0,0,0,.7)}
.pocket-in{position:absolute;left:100px;top:150px;width:400px;height:300px;border:5px dashed rgba(233,223,200,.35);border-top:6px solid rgba(0,0,0,.5);border-radius:0 0 130px 130px;background:#212328}
.roll{position:absolute;left:265px;top:40px;width:70px;height:230px;border-radius:35px;background:linear-gradient(90deg,#b8ab90,#f6efdf 42%,#cbbd9e)}
.page{width:680px;height:820px;background:#ece2ca url(${FIBER});box-shadow:0 30px 60px rgba(0,0,0,.7);padding:70px 60px;box-sizing:border-box}
.page-lines i{display:block;height:18px;background:rgba(29,26,22,.55);margin:28px 0}
.page-end{font-family:var(--mono);font-size:36px;text-align:center;margin-top:56px;color:#1d1a16;letter-spacing:4px}
.hole{position:absolute;right:40px;bottom:60px;width:260px;height:110px;background:#120f0d;clip-path:polygon(0 10%,10% 0,22% 8%,35% 0,50% 9%,64% 1%,78% 8%,90% 0,100% 12%,96% 50%,100% 90%,85% 100%,70% 92%,55% 100%,40% 93%,25% 100%,10% 92%,0 100%,4% 55%)}
.cover{width:560px;height:760px;background:#1d3a2b url(${FIBER});border-radius:10px;box-shadow:0 34px 70px rgba(0,0,0,.75),inset 0 0 60px rgba(0,0,0,.5)}
.cover-in{position:absolute;inset:34px;border:5px double #c9a45a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px}
.cover-in b{font-weight:inherit;font-size:100px;letter-spacing:12px;color:#d6b268;text-shadow:0 2px 0 #6d5426}
.cover-in span{font-family:var(--mono);font-size:36px;letter-spacing:6px;color:#d6b268}
.back{width:880px;padding:46px 60px 56px}
.small-label{font-family:var(--mono);font-size:30px;letter-spacing:3px;opacity:.75;margin-bottom:10px}
.code{position:relative;font-family:var(--mono);font-size:72px;letter-spacing:9px;color:#2d2b29;height:98px;line-height:98px}
.strike{position:absolute;left:-6px;top:46px;width:400px;height:7px;background:#2d2b29;transform-origin:left center}
.scan{position:absolute;left:0;right:0;height:90px;background:linear-gradient(rgba(200,16,46,0),rgba(200,16,46,.28),rgba(200,16,46,0))}
.typing::after{content:"▌";color:#c8102e;margin-left:2px}
.phone-card{width:500px}
.redact{height:56px;width:400px;background:#121212;margin-top:12px}
.redact.short{width:330px;height:46px}
.index{width:760px;height:270px;display:flex;gap:40px;align-items:center;padding:30px 40px}
.avatar{width:180px;height:210px;background:linear-gradient(#4a4440,#2c2826);display:flex;align-items:center;justify-content:center;flex:none}
.avatar b{font-weight:inherit;font-size:140px;color:#e9dfc8}
.index-text .small-label{font-family:var(--display);font-size:58px;letter-spacing:4px;opacity:1}
.tiny{font-family:var(--mono);font-size:30px;margin-top:16px}
.year{left:0;right:0;top:56px;text-align:center;font-size:300px;line-height:1;letter-spacing:8px;text-shadow:0 12px 40px rgba(0,0,0,.8)}
.folder{width:820px}
.folder-tab{display:inline-block;background:#c2a878;color:#1d1a16;font-family:var(--mono);font-size:32px;padding:10px 26px;border-radius:12px 12px 0 0}
.folder-body{background:#d6bf8f url(${FIBER});color:#1d1a16;padding:36px 44px;box-shadow:0 30px 60px rgba(0,0,0,.7)}
.folder-body b{display:block;font-weight:inherit;font-size:64px;letter-spacing:3px;white-space:nowrap}
.folder-body span{display:block;font-family:var(--mono);font-size:36px;margin-top:10px}
.dna{width:300px;height:420px}
.helix{position:relative;width:300px;height:400px}
.helix i{position:absolute;left:150px;height:14px;border-left:14px solid #c8102e;border-right:14px solid #e9dfc8;border-radius:8px;box-sizing:border-box;
  background:linear-gradient(rgba(233,223,200,.45),rgba(233,223,200,.45)) center/100% 3px no-repeat}
.lens{position:absolute;left:70px;top:-6px;width:150px;height:150px;border:7px solid #e3283d;border-radius:50%;box-shadow:0 0 24px rgba(227,40,61,.8)}
.name-card{position:absolute;inset:-40px -20px;background:rgba(8,7,7,.86)}
.name{position:absolute;left:0;right:0;top:220px;text-align:center;font-size:176px;letter-spacing:8px;line-height:1;min-height:180px}
.underline{position:absolute;left:220px;width:640px;top:430px;height:12px;background:#d61f33;transform-origin:left center}
.facts{position:absolute;left:0;right:0;top:500px;text-align:center;font-size:58px;letter-spacing:4px;line-height:1.5}
.facts>div{position:relative}
.id-card{width:780px}
.id-card b{display:block;font-weight:inherit;font-size:118px;letter-spacing:5px;line-height:1.05}
.open-q{left:90px;width:860px;display:flex;align-items:center;background:rgba(233,223,200,.07);border:3px solid rgba(233,223,200,.35);padding:22px 30px;box-sizing:border-box}
.open-q i{width:54px;height:54px;border:6px solid #e9dfc8;flex:none;box-sizing:border-box}
.open-q span{flex:1;margin-left:30px;font-size:56px;letter-spacing:3px}
.open-q b{font-weight:inherit;font-size:120px;line-height:.9;color:#e3283d}
.choice{width:840px;display:flex;align-items:center;gap:34px;background:#ece2ca url(${FIBER});color:#1d1a16;padding:24px 34px;box-sizing:border-box;box-shadow:0 24px 50px rgba(0,0,0,.7)}
.choice b{font-weight:inherit;width:120px;height:120px;border-radius:50%;background:#c8102e;color:#fff;font-size:84px;display:flex;align-items:center;justify-content:center;flex:none}
.choice span{font-size:78px;letter-spacing:3px}
.cta{left:0;right:0;top:730px;text-align:center}
.cta b{display:inline-block;font-weight:inherit;font-size:116px;letter-spacing:6px;color:#fff;border-bottom:12px solid #d61f33;line-height:1.05}
.cta span{display:block;margin-top:24px;font-family:var(--mono);font-size:32px;letter-spacing:2px;opacity:.9}
`;

/** One VisualTrack: the whole case file over the given Window, driven by named beats. */
export function renderDossie(timeline, within, window, fonts, o, events) {
  assertTemporalWindowFor(window, { subjectId: o.id, timeline });
  const start = window.span.startFrame;
  const total = window.span.endFrameExclusive - start;
  const beats = Object.fromEntries(events.map((e) => [e.name, e.at.frame - start]));
  const caso = casos[o.caso];
  if (!caso) throw Error(`Dossie has no case file for caso="${o.caso}" (add it to src/casos/index.js)`);
  const html = `
<div class="desk"></div><div class="light"></div>
<div class="cam">${caso.html}</div>
<div class="cap-bed"></div>
<div class="hdr"><div class="logo"><i></i>ARQUIVO OCULTO</div><div class="case">CASO Nº ${esc(o.caso)}</div></div>
<div class="badge">${esc(caso.badge || "PISTA")} <b>0</b> DE <i>0</i></div>
<div class="vig"></div><div class="flash"></div><div class="grain"></div>
<div class="fr fr-font">{{font}}</div><div class="fr fr-mono">{{mono}}</div><div class="fr fr-serif">{{serif}}</div>`;
  const program = htmlVisual({
    html,
    css: css + (caso.css || ""),
    setup: `return (${client.toString()})(root, data, ${caso.tick ? caso.tick.toString() : "null"});`,
    data: { beats, total, hits: caso.hits || [], clues: caso.clues || [] },
  });
  const sample = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ÁÃÂÇÉÊÍÓÔÕÚ abcdefghijklmnopqrstuvwxyz áãâçéêíóôõú 0123456789 ·?!=—“”.,:@Nº▌▇";
  const fontText = (id, order, font) => ({ id, parent: "scene", kind: "text", order, text: sample, fonts: [font], style: sty({ "font-size": "12px" }) });
  return sealVisualTrack({
    id: o.id,
    timelineId: timeline.id,
    visualIr: "hypit.visual-ir@1",
    presents: [
      {
        id: o.id,
        order: 0,
        z: o.z,
        span: window.span,
        elements: [
          {
            id: "scene",
            kind: "program",
            order: 0,
            program,
            style: sty({ position: "absolute", left: within.xPx + "px", top: within.yPx + "px", width: within.widthPx + "px", height: within.heightPx + "px" }),
          },
          fontText("font", 1, fonts.font),
          fontText("mono", 2, fonts.mono),
          fontText("serif", 3, fonts.serif),
        ],
      },
    ],
  });
}
