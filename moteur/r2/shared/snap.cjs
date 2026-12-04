// node snap.cjs v1 out.png t1 t2 t3 ...   -> contact sheet of frames at given times
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs'); const path = require('path');
const [dir, out, ...ts] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.wav': 'audio/wav', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, async () => {
  const port = srv.address().port;
  const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(`http://127.0.0.1:${port}/index.html`);
  await p.waitForFunction(() => window.__renderAt, null, { timeout: 60000 }).catch(() => {});
  const shots = [];
  for (const t of ts) { await p.evaluate(t => window.__seekAll(+t), t); await p.waitForTimeout(60); const f = `/tmp/snap_${t}.png`; await p.screenshot({ path: f }); shots.push(f); }
  if (errs.length) console.log('ERRORS:', errs.slice(0, 8).join('\n'));
  await b.close(); srv.close();
  const { execSync } = require('child_process');
  const cols = Math.min(shots.length, 5);
  execSync(`ffmpeg -v error -y ${shots.map(s => `-i ${s}`).join(' ')} -filter_complex "${shots.map((s, i) => `[${i}]scale=324:576,drawtext=text='${ts[i]}':x=10:y=10:fontsize=28:fontcolor=yellow[s${i}]`).join(';')};${shots.map((s, i) => `[s${i}]`).join('')}xstack=inputs=${shots.length}:layout=${shots.map((s, i) => `${(i % cols) ? Array.from({ length: i % cols }, (_, k) => 'w0').join('+') : '0'}_${Math.floor(i / cols) ? Array.from({ length: Math.floor(i / cols) }, () => 'h0').join('+') : '0'}`).join('|')}:fill=black" ${out}`);
  console.log('ok', out);
});
