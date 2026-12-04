// node build.mjs v1  -> builds r2/v1/index.html (HyperFrames composition)
import fs from 'fs'; import path from 'path';
const name = process.argv[2];
const R = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = path.join(R, name);
const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'config.json'), 'utf8'));
cfg.words = JSON.parse(fs.readFileSync(path.join(R, '..', 'audio', `words${cfg.n}.json`), 'utf8'));
const wpf = path.join(R, '..', 'audio', `warp${cfg.n}.json`); if (fs.existsSync(wpf)) cfg.warp = JSON.parse(fs.readFileSync(wpf, 'utf8'));
for (const f of ['tex', 'fonts']) fs.cpSync(path.join(R, 'shared', f), path.join(dir, f), { recursive: true });
for (const f of ['gsap.min.js', 'kit.js', 'art.js']) fs.copyFileSync(path.join(R, 'shared', f), path.join(dir, f));

const NIGHT = `
@font-face{font-family:Anton;src:url(fonts/anton-latin-400-normal.woff2) format('woff2')}
html,body,#root{background:#171614}
#paper{mix-blend-mode:soft-light;opacity:.55}
#grain{opacity:.65;mix-blend-mode:screen;filter:invert(0)}
#vig{background:radial-gradient(ellipse at 50% 42%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6) 100%)}
.chunk{font-family:Anton;font-size:96px;line-height:1.08;letter-spacing:1px;text-transform:uppercase;color:#FBF5E8}
.k-r,.k-y,.k-b,.k-o{padding:0 16px 2px;border:0;border-radius:4px;box-shadow:6px 7px 0 rgba(0,0,0,.7)}
.k-b{background:#FBF5E8;color:#171614}.k-y{background:#F2C94C;color:#171614}.k-r{background:#E8643C;color:#171614}.k-o{background:#FBF5E8;color:#171614}
.title{font-family:Anton}
.title .chip{font-family:Anton;padding:.12em 10px 4px;border:0;border-radius:3px;box-shadow:7px 8px 0 rgba(0,0,0,.75)}
.strip{font-family:Anton;font-size:84px;line-height:1;white-space:nowrap;padding:.14em 22px .06em;background:#FBF5E8;color:#171614;box-shadow:8px 9px 0 rgba(0,0,0,.75);text-transform:uppercase}
.hud{font-family:Courier;font-weight:700;color:#F2C94C;font-size:30px;line-height:1.55;letter-spacing:3px;border-left:6px solid #F2C94C;padding:6px 0 6px 22px;white-space:nowrap;text-transform:uppercase}
.hud b{color:#FBF5E8;font-weight:700}
.hud .row{display:flex;justify-content:space-between;gap:60px}
.glowL{width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,rgba(255,196,120,.42) 0%,rgba(255,170,90,.16) 35%,rgba(0,0,0,0) 68%);mix-blend-mode:screen}
.split{position:absolute;left:538px;top:0;width:6px;height:1920px;background:#FBF5E8;opacity:.8}
.chalk{filter:drop-shadow(0 0 10px rgba(251,245,232,.35))}
`;
const D = cfg.duration;
const boil = [0, 1, 2].map(k => `<filter id="boil${k}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="${k * 7 + 3}"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>`).join('');
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${cfg.name}</title>
<style>
@font-face{font-family:Bowlby;src:url(fonts/bowlby-one-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:Alfa;src:url(fonts/alfa-slab-one-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:Courier;font-weight:400;src:url(fonts/courier-prime-latin-400-normal.woff2) format('woff2')}
@font-face{font-family:Courier;font-weight:700;src:url(fonts/courier-prime-latin-700-normal.woff2) format('woff2')}
@font-face{font-family:Fraunces;font-style:italic;font-weight:900;src:url(fonts/fraunces-latin-900-italic.woff2) format('woff2')}
html,body{margin:0;width:1080px;height:1920px;overflow:hidden;background:#F2E6CF}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;background:#F2E6CF;font-family:Bowlby,sans-serif}
#stage{position:absolute;inset:0}
.scene{position:absolute;inset:0;overflow:hidden}
.cam{position:absolute;inset:0;transform-origin:50% 45%}
.it{position:absolute;left:0;top:0;line-height:0}
.it svg{display:block}
.cut{filter:drop-shadow(9px 11px 0 rgba(35,31,28,.88))}
.cuts{filter:drop-shadow(6px 7px 0 rgba(35,31,28,.85))}
.dots{position:absolute;inset:-40px;background:url(tex/dots.png);opacity:.9}
.rays{position:absolute;left:50%;top:45%;width:3200px;height:3200px;margin:-1600px 0 0 -1600px;background:repeating-conic-gradient(var(--rc) 0deg 9deg, transparent 9deg 18deg);opacity:.45}
.label{font-family:Bowlby;color:#231F1C;white-space:nowrap;line-height:1}
.plaque{font-family:Bowlby;line-height:1;white-space:nowrap;padding:.3em 30px 18px;border:7px solid #231F1C;border-radius:18px;background:#FBF5E8;color:#231F1C}
.type{font-family:Courier;font-weight:700;line-height:1.1;white-space:nowrap;color:#231F1C}
.stamp{font-family:Bowlby;line-height:1;white-space:nowrap;padding:.32em 28px 14px;border:9px solid;border-radius:14px;opacity:.95;background:rgba(251,245,232,.82);box-shadow:inset 0 0 0 4px rgba(251,245,232,.9)}
#paper{position:absolute;inset:0;background:url(tex/paper_gray.jpg);mix-blend-mode:multiply;opacity:.55;pointer-events:none}
#grain{position:absolute;inset:0;background-repeat:repeat;mix-blend-mode:overlay;opacity:.5;pointer-events:none}
#vig{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 55%,rgba(35,31,28,.32) 100%);pointer-events:none}
#titles{position:absolute;inset:0;pointer-events:none}
.title{position:absolute;left:0;right:0;text-align:center;line-height:1.08;font-family:Bowlby}
.title .tl{display:block;white-space:nowrap;margin-bottom:10px}
.title .chip{display:inline-block;color:#231F1C;padding:.2em 6px 6px;line-height:.95;margin:0 1px;border:5px solid #231F1C;border-radius:10px;box-shadow:6px 7px 0 #231F1C}
.title .sp{display:inline-block;width:26px}
#subs{position:absolute;left:70px;width:820px;top:1250px;height:260px}
.chunk{position:absolute;left:0;right:0;top:0;text-align:center;font-family:Bowlby;font-size:74px;line-height:1.2;color:#FBF5E8;text-shadow:-5px 0px 0 #231F1C,5px 0px 0 #231F1C,0px -5px 0 #231F1C,0px 5px 0 #231F1C,-4px -4px 0 #231F1C,4px -4px 0 #231F1C,-4px 4px 0 #231F1C,4px 4px 0 #231F1C,-3px 5px 0 #231F1C,3px -5px 0 #231F1C,8px 10px 0 #231F1C}
.w{display:inline-block;transform-origin:50% 80%;padding:0 2px}
.k-r,.k-y,.k-b,.k-o{color:#231F1C;-webkit-text-stroke:0;text-shadow:none;padding:0 14px 6px;border:6px solid #231F1C;border-radius:12px;box-shadow:6px 7px 0 #231F1C;margin:0 4px}
.k-r{background:#B8452F;color:#FBF5E8}.k-y{background:#E0B04A}.k-b{background:#9DB4C8}.k-o{background:#A3A65A}
#wipe{display:none;position:absolute;left:0;top:0;width:1080px;height:2400px;pointer-events:none}
#iris{position:absolute;inset:0;--r:1300px;--ic:#231F1C;background:radial-gradient(circle at 50% 46%,transparent var(--r),var(--ic) calc(var(--r) + 3px));visibility:hidden;pointer-events:none}
#fadeout{position:absolute;inset:0;background:#231F1C;opacity:0;pointer-events:none}
${cfg.theme === 'night' ? NIGHT : ''}</style>
<script src="gsap.min.js"></script>
</head><body>
<svg width="0" height="0" style="position:absolute">${boil}</svg>
<div id="root" data-composition-id="root" data-width="1080" data-height="1920" data-start="0" data-duration="${D}" data-fps="30">
  <div id="stage"></div>
  <svg id="wipe" viewBox="0 0 1080 2400"><path d="M0 120 L60 60 L130 110 L190 40 L260 95 L330 30 L400 85 L470 25 L540 90 L610 35 L680 100 L750 30 L820 80 L890 20 L960 90 L1030 40 L1080 80 V2280 L1020 2340 L950 2290 L880 2360 L810 2300 L740 2370 L670 2310 L600 2375 L530 2300 L460 2360 L390 2295 L320 2370 L250 2310 L180 2365 L110 2300 L40 2350 L0 2310 Z" stroke="#231F1C" stroke-width="10"/></svg>
  <div id="iris"></div>
  <div id="titles"></div>
  <div id="subs"></div>
  <div id="paper"></div><div id="grain"></div><div id="vig"></div>
  <div id="fadeout"></div>
  <audio id="mix" src="mix.wav" data-start="0" data-duration="${D}" data-volume="1"></audio>
</div>
<script>window.VIDEO=${JSON.stringify(cfg)};</script>
<script src="art.js"></script>
<script src="kit.js"></script>
<script src="scene.js"></script>
<script>K.finish(${D}); window.__seekAll=function(t){K.tl.seek(t,false)}; window.__renderAt=function(){};</script>
</body></html>`;
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log('built', name);
