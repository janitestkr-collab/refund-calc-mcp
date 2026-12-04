// Zero-dependency Node.js Streamable HTTP MCP server wrapper for Kakao Agent Builder Git-build hosting.
// Uses only Node.js built-ins (node:http, node:crypto) — 0 npm dependencies, 0 disk writes, 0 external calls.
// Mirrors the Codex-audited security hardening of deploy/cf-worker/worker.mjs while wrapping frozen refund-agent-mcp.mjs read-only.
import { createServer as createHttpServer } from 'node:http';
import { createHash, timingSafeEqual } from 'node:crypto';

async function loadFrozenEngine() {
  const candidates = [
    new URL('./dist/refund-agent-mcp.mjs', import.meta.url),
    new URL('../../build/engine/dist/refund-agent-mcp.mjs', import.meta.url),
  ];
  let lastErr;
  for (const candidate of candidates) {
    try {
      return await import(candidate.href);
    } catch (err) {
      if (err?.code === 'ERR_MODULE_NOT_FOUND' || err?.code === 'ENOENT') {
        lastErr = err;
        continue;
      }
      throw err;
    }
  }
  throw lastErr ?? new Error('Frozen refund-agent-mcp.mjs bundle not found');
}

const { handleRequest, OUTPUT_RULES_VERSION, TOOLS } = await loadFrozenEngine();

const LOCAL_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;
const ALLOWED_MCP_PATHS = new Set(['/mcp', '/']);
const HEALTH_PATHS = new Set(['/health', '/healthz']);
const TEXT_HEADERS = { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' };
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
const CORS_ALLOW_METHODS = 'POST, OPTIONS';
const CORS_BASE_ALLOW_HEADERS = [
  'Content-Type',
  'Accept',
  'Authorization',
  'X-API-Key',
  'MCP-Protocol-Version',
  'Mcp-Method',
  'Mcp-Name',
  'Mcp-Session-Id',
];
const CORS_BASE_ALLOW_HEADERS_LOWER = new Set(CORS_BASE_ALLOW_HEADERS.map((h) => h.toLowerCase()));
const HTTP_HEADER_TOKEN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
const DEFAULT_MAX_BODY_BYTES = 1_000_000;
const HEALTH_PAYLOAD = JSON.stringify({
  ok: true,
  rulesVersion: OUTPUT_RULES_VERSION,
  tools: Array.isArray(TOOLS) ? TOOLS.length : 7,
});

function parseAllowedOrigins(raw) {
  if (!raw || typeof raw !== 'string') return { allowAll: false, origins: new Set() };
  const items = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (items.includes('*')) return { allowAll: true, origins: new Set() };
  return { allowAll: false, origins: new Set(items) };
}

export function createAllowOrigin(env = {}) {
  const { allowAll, origins } = parseAllowedOrigins(env?.ALLOWED_ORIGINS);
  return (origin) => {
    if (allowAll) return true;
    if (LOCAL_ORIGIN.test(origin)) return true;
    return origins.has(origin);
  };
}

function getValidCustomAuthHeader(env) {
  if (typeof env?.MCP_AUTH_HEADER !== 'string') return '';
  const trimmed = env.MCP_AUTH_HEADER.trim();
  if (!trimmed || !HTTP_HEADER_TOKEN.test(trimmed)) return '';
  return trimmed;
}

export function buildCorsAllowHeaders(env = {}) {
  const customHeader = getValidCustomAuthHeader(env);
  if (!customHeader || CORS_BASE_ALLOW_HEADERS_LOWER.has(customHeader.toLowerCase())) {
    return CORS_BASE_ALLOW_HEADERS.join(', ');
  }
  return `${CORS_BASE_ALLOW_HEADERS.join(', ')}, ${customHeader}`;
}

function sha256Buffer(value) {
  return createHash('sha256').update(value, 'utf8').digest();
}

export function timingSafeTokenEqual(a, b) {
  return timingSafeEqual(sha256Buffer(a), sha256Buffer(b));
}

function extractPresentedToken(headers, env) {
  const rawCustom = typeof env?.MCP_AUTH_HEADER === 'string' ? env.MCP_AUTH_HEADER.trim() : '';
  if (rawCustom) {
    if (!HTTP_HEADER_TOKEN.test(rawCustom)) return null;
    const customHeader = rawCustom.toLowerCase();
    const raw = headers.get(customHeader);
    if (!raw) return null;
    if (customHeader === 'authorization') {
      return raw.replace(/^Bearer\s+/i, '').trim();
    }
    return raw.trim();
  }
  const auth = headers.get('authorization');
  if (auth && /^Bearer\s+/i.test(auth)) {
    return auth.replace(/^Bearer\s+/i, '').trim();
  }
  const apiKey = headers.get('x-api-key');
  if (apiKey) return apiKey.trim();
  return null;
}

function isAuthorized(method, headers, env) {
  const expected = typeof env?.MCP_AUTH_TOKEN === 'string' ? env.MCP_AUTH_TOKEN.trim() : '';
  if (!expected) return true; // Default: no-auth when MCP_AUTH_TOKEN is unset.
  if (method === 'OPTIONS') return true;
  const presented = extractPresentedToken(headers, env);
  if (!presented) return false;
  return timingSafeTokenEqual(presented, expected);
}

function resolveMaxBodyBytes(env) {
  if (env?.MAX_BODY_BYTES === undefined || env?.MAX_BODY_BYTES === null || env?.MAX_BODY_BYTES === '') {
    return DEFAULT_MAX_BODY_BYTES;
  }
  const n = Number(env.MAX_BODY_BYTES);
  return Number.isInteger(n) && n > 0 ? n : DEFAULT_MAX_BODY_BYTES;
}

function resolvePort(env) {
  const raw = env?.PORT;
  if (raw === undefined || raw === null || raw === '') return 8000;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 && n <= 65535 ? n : 8000;
}

function nodeHeadersToWebHeaders(nodeHeaders) {
  const headers = new Headers();
  for (const [key, value] of Object.entries(nodeHeaders)) {
    if (Array.isArray(value)) {
      for (const item of value) headers.append(key, item);
    } else if (value !== undefined) {
      headers.set(key, value);
    }
  }
  return headers;
}

function parseRequestUrl(req) {
  const rawHost = typeof req.headers.host === 'string' && req.headers.host.trim() ? req.headers.host.trim() : '127.0.0.1';
  try {
    return new URL(req.url ?? '/', `http://${rawHost}`);
  } catch {
    try {
      return new URL(req.url ?? '/', 'http://127.0.0.1');
    } catch {
      return null;
    }
  }
}

function readBoundedNodeBody(req, maxBodyBytes) {
  const rawCl = req.headers['content-length'];
  const clStr = Array.isArray(rawCl) ? rawCl[0] : rawCl;
  if (typeof clStr === 'string' && /^\d+$/.test(clStr.trim())) {
    const declared = Number(clStr.trim());
    if (Number.isFinite(declared) && declared > maxBodyBytes) {
      req.pause();
      return Promise.resolve({ exceeded: true, aborted: false, bytes: null });
    }
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;

    const cleanup = () => {
      req.off('data', onData);
      req.off('end', onEnd);
      req.off('error', onError);
      req.off('aborted', onAborted);
    };

    const finish = (result) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(result);
    };

    const onData = (chunk) => {
      if (settled) return;
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      if (buf.byteLength === 0) return;
      total += buf.byteLength;
      if (total > maxBodyBytes) {
        req.pause();
        finish({ exceeded: true, aborted: false, bytes: null });
        return;
      }
      chunks.push(buf);
    };

    const onEnd = () => {
      finish({ exceeded: false, aborted: false, bytes: Buffer.concat(chunks, total) });
    };

    const onAborted = () => {
      finish({ exceeded: false, aborted: true, bytes: null });
    };

    const onError = (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    };

    req.on('data', onData);
    req.on('end', onEnd);
    req.on('aborted', onAborted);
    req.on('error', onError);
  });
}

function withCorsHeaders(response, origin, isPreflight, env) {
  const headers = new Headers(response.headers);
  headers.set('access-control-allow-origin', origin);
  headers.append('vary', 'Origin');
  if (isPreflight) {
    headers.set('access-control-allow-methods', CORS_ALLOW_METHODS);
    headers.set('access-control-allow-headers', buildCorsAllowHeaders(env));
    headers.set('access-control-max-age', '600');
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

async function sendWebResponse(res, response, { closeConnection = false, headOnly = false } = {}) {
  if (res.destroyed || res.writableEnded) return;
  const bodyBuf = headOnly || response.body === null
    ? Buffer.alloc(0)
    : Buffer.from(await response.arrayBuffer());
  const outHeaders = {};
  for (const [k, v] of response.headers.entries()) {
    outHeaders[k] = v;
  }
  if (closeConnection) {
    outHeaders.connection = 'close';
  }
  if (response.status !== 204 && response.status !== 304 && !headOnly && !('content-length' in outHeaders)) {
    outHeaders['content-length'] = String(bodyBuf.byteLength);
  }
  res.writeHead(response.status, outHeaders);
  if (bodyBuf.byteLength > 0 && !headOnly) {
    res.end(bodyBuf);
  } else {
    res.end();
  }
}

export function createServer(env = process.env) {
  const server = createHttpServer(async (req, res) => {
    try {
      const url = parseRequestUrl(req);
      if (!url) {
        req.pause();
        await sendWebResponse(res, new Response('Bad Request', { status: 400, headers: TEXT_HEADERS }), {
          closeConnection: true,
        });
        return;
      }

      const method = (req.method ?? 'GET').toUpperCase();

      // Health endpoints: GET/HEAD /health and /healthz
      if (HEALTH_PATHS.has(url.pathname)) {
        if (method === 'GET' || method === 'HEAD') {
          const healthRes = new Response(HEALTH_PAYLOAD, { status: 200, headers: JSON_HEADERS });
          await sendWebResponse(res, healthRes, { headOnly: method === 'HEAD' });
          return;
        }
        req.pause();
        await sendWebResponse(
          res,
          new Response('Method Not Allowed', { status: 405, headers: { ...TEXT_HEADERS, allow: 'GET, HEAD' } }),
          { closeConnection: method === 'POST' },
        );
        return;
      }

      // Unknown paths -> 404 immediately
      if (!ALLOWED_MCP_PATHS.has(url.pathname)) {
        req.pause();
        await sendWebResponse(res, new Response('Not Found', { status: 404, headers: TEXT_HEADERS }), {
          closeConnection: method === 'POST',
        });
        return;
      }

      const headers = nodeHeadersToWebHeaders(req.headers);
      const allowOrigin = createAllowOrigin(env);
      const origin = headers.get('origin');
      const originAllowed = origin === null ? true : allowOrigin(origin);

      // Preserve frozen handleRequest's 403 origin check before auth checks.
      if (!originAllowed) {
        req.pause();
        const forbiddenRes = await handleRequest(new Request(url, { method, headers }), { allowOrigin });
        await sendWebResponse(res, forbiddenRes, { closeConnection: method === 'POST' });
        return;
      }

      if (!isAuthorized(method, headers, env)) {
        req.pause();
        const unauth = new Response('Unauthorized', {
          status: 401,
          headers: { ...TEXT_HEADERS, 'www-authenticate': 'Bearer' },
        });
        const finalUnauth = origin !== null ? withCorsHeaders(unauth, origin, false, env) : unauth;
        await sendWebResponse(res, finalUnauth, { closeConnection: method === 'POST' });
        return;
      }

      const maxBodyBytes = resolveMaxBodyBytes(env);
      let requestForEngine;

      if (method === 'POST') {
        const bodyResult = await readBoundedNodeBody(req, maxBodyBytes);
        if (bodyResult.aborted) {
          if (!res.destroyed && !res.writableEnded) res.destroy();
          return;
        }
        if (bodyResult.exceeded) {
          const res413 = new Response('Request body too large', {
            status: 413,
            headers: TEXT_HEADERS,
          });
          const final413 = origin !== null ? withCorsHeaders(res413, origin, false, env) : res413;
          await sendWebResponse(res, final413, { closeConnection: true });
          return;
        }
        const boundedHeaders = new Headers(headers);
        boundedHeaders.set('content-length', String(bodyResult.bytes.byteLength));
        boundedHeaders.delete('transfer-encoding');
        requestForEngine = new Request(url, {
          method,
          headers: boundedHeaders,
          body: bodyResult.bytes,
        });
      } else {
        requestForEngine = new Request(url, { method, headers });
      }

      const response = await handleRequest(requestForEngine, { allowOrigin, maxBodyBytes });
      const finalResponse = origin === null
        ? response
        : withCorsHeaders(response, origin, method === 'OPTIONS', env);
      await sendWebResponse(res, finalResponse);
    } catch {
      if (!res.destroyed && !res.writableEnded) {
        res.writeHead(500, { ...TEXT_HEADERS, connection: 'close' });
        res.end('Internal Server Error');
      }
    }
  });

  server.requestTimeout = 30_000;
  server.headersTimeout = 15_000;
  server.keepAliveTimeout = 65_000;

  return server;
}

function isDirectExecution() {
  if (typeof import.meta.main === 'boolean') return import.meta.main;
  const entry = process.argv[1];
  if (!entry || !import.meta.filename) return false;
  const toFileUrl = (p) => {
    const slash = p.replace(/\\/g, '/');
    const abs = /^[A-Za-z]:\//.test(slash) || slash.startsWith('/')
      ? slash
      : `${process.cwd().replace(/\\/g, '/')}/${slash}`;
    return new URL(abs.startsWith('/') ? `file://${abs}` : `file:///${abs}`).href;
  };
  const a = decodeURIComponent(toFileUrl(entry));
  const b = decodeURIComponent(import.meta.url);
  return process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b;
}

if (isDirectExecution()) {
  const host = process.env.HOST || '0.0.0.0';
  const port = resolvePort(process.env);
  const server = createServer(process.env);
  let shuttingDown = false;

  const shutdown = (signal) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.error(`[docker-mcp] received ${signal}, shutting down gracefully`);
    const forceTimer = setTimeout(() => {
      server.closeAllConnections?.();
      process.exit(1);
    }, 10_000);
    forceTimer.unref();
    server.close((err) => {
      clearTimeout(forceTimer);
      process.exitCode = err ? 1 : 0;
    });
    server.closeIdleConnections?.();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));

  server.listen(port, host, () => {
    const addr = server.address();
    const boundPort = typeof addr === 'object' && addr ? addr.port : port;
    console.error(`[docker-mcp] listening on http://${host}:${boundPort} (/mcp, /, /health, /healthz)`);
  });
}
