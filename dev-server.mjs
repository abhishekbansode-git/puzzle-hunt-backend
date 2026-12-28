/**
 * Zero-dependency local Node dev server wrapping the Cloudflare Worker handler on http://127.0.0.1:8787.
 */
import http from 'node:http';
import { handleRequest } from './src/index.js';

const PORT = Number(process.env.PORT || 8787);
const ENV = { ALLOWED_ORIGINS: '*' };

const server = http.createServer(async (req, res) => {
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const rawBody = chunks.length ? Buffer.concat(chunks) : undefined;
    const url = `http://127.0.0.1:${PORT}${req.url || '/'}`;
    const webReq = new Request(url, {
      method: req.method,
      headers: req.headers,
      body: (req.method === 'GET' || req.method === 'HEAD' || req.method === 'OPTIONS') ? undefined : rawBody
    });
    const webRes = await handleRequest(webReq, ENV);
    res.statusCode = webRes.status;
    webRes.headers.forEach((v, k) => res.setHeader(k, v));
    const buf = Buffer.from(await webRes.arrayBuffer());
    res.end(buf);
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ ok: false, error: err && err.message ? err.message : 'Internal error' }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`v2 backend dev server listening on http://127.0.0.1:${PORT}`);
});

