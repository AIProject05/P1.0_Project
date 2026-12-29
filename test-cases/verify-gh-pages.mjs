import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const BASE_PATH = (process.env.TEST_BASE_PATH || '/P1.0_Project').replace(/\/+$/, '');
const BASE_URL = `${BASE_PATH}/`;
const CHECK_LIVE = process.argv.includes('--live');
const LIVE_URL = process.env.LIVE_URL || `https://aiproject05.github.io${BASE_URL}`;

const results = [];

async function runCase(id, name, fn) {
  try {
    await fn();
    results.push({ id, name, status: 'PASS' });
    console.log(`PASS  [${id}] ${name}`);
  } catch (err) {
    results.push({ id, name, status: 'FAIL', error: err.message });
    console.error(`FAIL  [${id}] ${name}\n      ${err.message}`);
  }
}

function readDistHtml() {
  return fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
}

function contentTypeFor(filePath) {
  if (filePath.endsWith('.html')) return 'text/html; charset=utf-8';
  if (filePath.endsWith('.js')) return 'application/javascript; charset=utf-8';
  if (filePath.endsWith('.css')) return 'text/css; charset=utf-8';
  if (filePath.endsWith('.svg')) return 'image/svg+xml';
  if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) return 'image/jpeg';
  if (filePath.endsWith('.png')) return 'image/png';
  return 'application/octet-stream';
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
    if (!reqUrl.pathname.startsWith(BASE_URL)) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const rel = reqUrl.pathname.slice(BASE_URL.length) || 'index.html';
    const filePath = path.join(DIST, rel);
    if (!filePath.startsWith(DIST) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentTypeFor(filePath) });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  console.log(`Running GitHub Pages test suite (base: ${BASE_URL})...\n`);

  await runCase('TC-01', 'Vercel config removed', () => {
    assert.equal(fs.existsSync(path.join(ROOT, 'vercel.json')), false, 'vercel.json should not exist');
  });

  await runCase('TC-02', 'GitHub Pages workflow exists and is valid', () => {
    const wfPath = path.join(ROOT, '.github', 'workflows', 'deploy.yml');
    assert.equal(fs.existsSync(wfPath), true, '.github/workflows/deploy.yml is missing');
    const content = fs.readFileSync(wfPath, 'utf8');
    assert.match(content, /actions\/configure-pages@v\d+/);
    assert.match(content, /actions\/upload-pages-artifact@v\d+/);
    assert.match(content, /actions\/deploy-pages@v\d+/);
    assert.match(content, /VITE_BASE_PATH:\s*\$\{\{\s*steps\.pages\.outputs\.base_path\s*\}\}/);
  });

  await runCase('TC-03', 'TypeScript typecheck passes', () => {
    execSync('npm run typecheck', { cwd: ROOT, stdio: 'pipe' });
  });

  await runCase('TC-04', 'Production build succeeds with GitHub Pages base path', () => {
    execSync('npm run build', {
      cwd: ROOT,
      stdio: 'pipe',
      env: { ...process.env, VITE_BASE_PATH: BASE_PATH },
    });
    assert.equal(fs.existsSync(path.join(DIST, 'index.html')), true, 'dist/index.html missing');
  });

  await runCase('TC-05', 'Built index.html prefixes all assets with base path', () => {
    const html = readDistHtml();
    assert.match(html, new RegExp(`href="${BASE_URL}favicon\\.svg"`));
    assert.match(html, new RegExp(`content="${BASE_URL}avatar\\.jpg"`));
    assert.match(html, new RegExp(`src="${BASE_URL}assets/[^"]+\\.js"`));
    assert.match(html, new RegExp(`href="${BASE_URL}assets/[^"]+\\.css"`));
    assert.doesNotMatch(html, /(?:src|href|content)="\/(?:assets|avatar\.jpg|favicon\.svg)/);
  });

  await runCase('TC-06', 'All referenced assets exist in dist/', () => {
    const html = readDistHtml();
    const regex = new RegExp(`(?:src|href|content)="${BASE_URL}([^"]+)"`, 'g');
    const found = [];
    let match;
    while ((match = regex.exec(html)) !== null) {
      found.push(match[1]);
    }
    assert.ok(found.length >= 4, `Expected at least 4 referenced assets, found ${found.length}`);
    for (const rel of found) {
      const full = path.join(DIST, rel);
      assert.equal(fs.existsSync(full), true, `Missing built asset: ${rel}`);
    }
  });

  await runCase('TC-07', 'Local subpath server serves app and assets with HTTP 200', async () => {
    const { server, port } = await startStaticServer();
    try {
      const origin = `http://127.0.0.1:${port}`;
      const res = await fetch(`${origin}${BASE_URL}`);
      assert.equal(res.status, 200, `GET ${BASE_URL} returned ${res.status}`);
      const html = await res.text();
      assert.match(html, /<div id="root"><\/div>/);

      const assetUrls = [
        `${BASE_URL}favicon.svg`,
        `${BASE_URL}avatar.jpg`,
      ];
      const matchJs = html.match(new RegExp(`src="(${BASE_URL}assets/[^"]+\\.js)"`));
      const matchCss = html.match(new RegExp(`href="(${BASE_URL}assets/[^"]+\\.css)"`));
      if (matchJs) assetUrls.push(matchJs[1]);
      if (matchCss) assetUrls.push(matchCss[1]);

      for (const urlPath of assetUrls) {
        const assetRes = await fetch(`${origin}${urlPath}`);
        assert.equal(assetRes.status, 200, `GET ${urlPath} returned ${assetRes.status}`);
      }
    } finally {
      server.close();
    }
  });

  if (CHECK_LIVE) {
    await runCase('TC-08', `Live GitHub Pages URL responds (${LIVE_URL})`, async () => {
      const res = await fetch(LIVE_URL);
      assert.equal(res.status, 200, `GET ${LIVE_URL} returned ${res.status}`);
      const html = await res.text();
      assert.match(html, /<div id="root"><\/div>/);
    });
  }

  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.filter((r) => r.status === 'FAIL').length;
  console.log(`\nSummary: ${passed} passed, ${failed} failed (total ${results.length})`);
  if (failed > 0) process.exit(1);
}

main();
