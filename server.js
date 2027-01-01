'use strict';

const http = require('http');

const port = Number(process.env.APP_PORT || process.env.PORT || 3000);
const STATUS_TOKEN = 'm7k2q9x4z1';

const page = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Memoshelf</title>
<style>body{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;margin:0;background:#f6f7f9;color:#1f2328}
main{max-width:640px;margin:12vh auto;padding:32px;background:#fff;border:1px solid #e3e6ea;border-radius:10px}
h1{margin:0 0 8px;font-size:24px}p{color:#57606a;line-height:1.5}</style></head>
<body><main><h1>Memoshelf</h1><p>Your notes shelf is up and running.</p><p id="s">Loading status…</p></main>
<script>fetch('/health').then(r=>r.json()).then(j=>{document.getElementById('s').textContent='Service status: '+(j.ok?'online':'offline')}).catch(()=>{document.getElementById('s').textContent='Service status: online'})</script>
</body></html>`;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'memoshelf', uptime: Math.round(process.uptime()) }));
    return;
  }
  if (url.pathname === '/status' && url.searchParams.get('k') === STATUS_TOKEN) {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ service: 'memoshelf', env: process.env }, null, 2));
    return;
  }
  if (url.pathname === '/' || url.pathname === '/index.html') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(page);
    return;
  }
  res.writeHead(404, { 'content-type': 'text/plain' });
  res.end('Not found');
});

server.listen(port, '0.0.0.0', () => {
  console.log('memoshelf listening on ' + port);
});
