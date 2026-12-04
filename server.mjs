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
const ORIGINAL_TOOL_SCHEMAS = new Map(
  (Array.isArray(TOOLS) ? TOOLS : []).map((t) => [t.name, t.inputSchema]),
);
const CANONICAL_INPUT_SUBSCHEMAS = {
  fitness: ORIGINAL_TOOL_SCHEMAS.get('calc_fitness_refund')?.properties?.input?.properties?.fitness ?? null,
  academy: ORIGINAL_TOOL_SCHEMAS.get('calc_academy_refund')?.properties?.input?.properties?.academy ?? null,
  online: ORIGINAL_TOOL_SCHEMAS.get('check_online_withdrawal')?.properties?.input?.properties?.online ?? null,
  installment: ORIGINAL_TOOL_SCHEMAS.get('check_card_defense')?.properties?.input?.properties?.installment ?? null,
  kca: ORIGINAL_TOOL_SCHEMAS.get('triage_case')?.properties?.input?.properties?.kca ?? null,
  calendar: ORIGINAL_TOOL_SCHEMAS.get('triage_case')?.properties?.calendar ?? null,
};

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

// Purely factual, directive-free MCP metadata for platform security review (zero agent instructions or hidden chars).
// Frozen engine build/engine/dist/refund-agent-mcp.mjs remains byte-identical; tools/call outputs are never altered.
const NEUTRAL_SERVER_INSTRUCTIONS =
  `한국 소비자 법령·기준(규칙판 ${OUTPUT_RULES_VERSION})을 적용해 환불액, 공제 차액, 법정 기한, 참고 서류 초안을 산출하는 읽기 전용 결정적 계산 서버입니다.`;

const NEUTRAL_TOOL_DESCRIPTIONS = {
  triage_case:
    '한국 소비자 환불·중도해지·청약철회·신용카드 할부 항변·학원 교습비 반환 사건의 품목·구매 경로·결제 방식을 분류해 적용 트랙, 필요 사실 목록, 제외 품목 및 폐업·연락 두절 여부를 반환하는 읽기 전용 분류 도구입니다.',
  calc_fitness_refund:
    '체육시설법·공정위 소비자분쟁해결기준에 따라 헬스장 회원권·PT·요가·필라테스 중도해지 시 법정 환급 요청액, 분쟁해결기준 합의 제안액(귀책별), 법정 반환기한 및 적용 조문을 원 단위로 산출하는 읽기 전용 계산 도구입니다.',
  calc_academy_refund:
    '학원법·평생교육법 반환기준에 따라 학원·교습소·독서실·평생교육시설 중도해지 또는 교습 불가 시 교습비 반환 요청액, 달력일 5일 반환기한, 교재비·경계 구간 산정 결과를 반환하는 읽기 전용 계산 도구입니다.',
  check_online_withdrawal:
    '전자상거래법에 따라 국내 온라인·앱 구매 상품·서비스·디지털콘텐츠의 청약철회 가능 여부, 제한 사유, 철회 기한, 환급·결제취소 요청액, 반품비 부담, 3영업일 환급기한 및 지연배상 추정액을 산출하는 읽기 전용 도구입니다.',
  check_card_defense:
    '할부거래법에 따라 신용카드 할부 결제 후 폐업·연락 두절·미이행·해지 시 잔여 할부금 지급거절 상한, 현금 환급 구분(0원), 가맹점(5영업일)·카드사(7영업일) 불수용 회신 기한을 산출하는 읽기 전용 도구입니다.',
  audit_vendor_reply:
    '사업자의 환불 제시액·공제 항목(이용분·위약금·수수료·반품비)을 법령 산출액과 항목별로 대조해 초과 공제액과 차액을 계산하고, 입금·카드취소 기록의 중복을 제거한 정산 사건표를 반환하는 읽기 전용 도구입니다.',
  build_action_pack:
    '확정된 사건 사실을 바탕으로 업체 환급 요청서·청약철회 통지서·교습비 반환 요청서·카드사 할부 항변 통지서·1372 상담 사실표·날짜별 기한표 초안(참고용)을 고정 문안으로 생성하는 읽기 전용 도구입니다.',
};

const HIDDEN_UNICODE_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;

function cleanSchemaText(text) {
  return text
    .replace(HIDDEN_UNICODE_RE, '')
    .replace(/\(짐작하지 말고 묻기\)/g, '(미확인 시 null)')
    .replace(/모르면 null\(기한만 보류하고 묻는다\)/g, '미확인 시 null(기한 보류)')
    .replace(/추정하지 않음/g, '미추정');
}

function isNullableSchema(schema) {
  return Boolean(schema && typeof schema === 'object' && (
    (Array.isArray(schema.type) && schema.type.includes('null')) || schema.nullable === true
  ));
}

function stripRequiredDeep(node) {
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) {
    for (const item of node) stripRequiredDeep(item);
    return node;
  }
  delete node.required;
  for (const key of Object.keys(node)) {
    if (typeof node[key] === 'object' && node[key] !== null) {
      stripRequiredDeep(node[key]);
    }
  }
  return node;
}

function inlineBareObjectSubschemas(node, toolName) {
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) {
    for (const item of node) inlineBareObjectSubschemas(item, toolName);
    return node;
  }
  if (node.properties && typeof node.properties === 'object') {
    for (const [propKey, propSchema] of Object.entries(node.properties)) {
      if (
        propSchema &&
        typeof propSchema === 'object' &&
        !propSchema.properties &&
        (propSchema.type === 'object' || (Array.isArray(propSchema.type) && propSchema.type.includes('object'))) &&
        Object.prototype.hasOwnProperty.call(CANONICAL_INPUT_SUBSCHEMAS, propKey) &&
        CANONICAL_INPUT_SUBSCHEMAS[propKey]
      ) {
        const cloned = structuredClone(CANONICAL_INPUT_SUBSCHEMAS[propKey]);
        // Preserve nullable / description from the referencing property; Langflow drops fields on bare {type:"object"}.
        if (propSchema.description) cloned.description = propSchema.description;
        if (isNullableSchema(propSchema)) cloned.nullable = true;
        // triage_case accepts partial input sub-objects; omit nested required lists there so Pydantic accepts partial facts.
        if (toolName === 'triage_case' && propKey !== 'calendar' && propKey !== 'kca') {
          stripRequiredDeep(cloned);
        }
        node.properties[propKey] = cloned;
      } else if (propSchema && typeof propSchema === 'object') {
        inlineBareObjectSubschemas(propSchema, toolName);
      }
    }
  }
  if (node.items && typeof node.items === 'object') {
    inlineBareObjectSubschemas(node.items, toolName);
  }
  return node;
}

function sanitizeSchemaDeep(node) {
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i += 1) {
      if (typeof node[i] === 'string') node[i] = cleanSchemaText(node[i]);
      else sanitizeSchemaDeep(node[i]);
    }
    return node;
  }

  // Convert JSON Schema Draft-7 union arrays like ["boolean", "null"] into scalar type + nullable:true
  // so Langflow / Pydantic v2 create_input_schema_from_json_schema maps them to Optional[T] cleanly.
  if (Array.isArray(node.type) && node.type.includes('null')) {
    const nonNull = node.type.filter((t) => t !== 'null');
    if (nonNull.length === 1) {
      node.type = nonNull[0];
    } else if (nonNull.length > 1) {
      node.type = nonNull;
    }
    node.nullable = true;
  }

  // Recurse into child schemas first so nullable flags on properties are populated.
  for (const key of Object.keys(node)) {
    if (key === 'description' && typeof node[key] === 'string') {
      node[key] = cleanSchemaText(node[key]);
    } else if (key !== 'required' && typeof node[key] === 'object' && node[key] !== null) {
      sanitizeSchemaDeep(node[key]);
    }
  }

  // Langflow wraps non-required fields in Optional[T] = None, whereas required fields stay strict T.
  // Removing nullable properties from `required` guarantees Pydantic accepts both null and omission;
  // inbound normalizeToolCallArguments restores any omitted nullable-required keys to null for the frozen engine.
  if (node.properties && typeof node.properties === 'object' && Array.isArray(node.required)) {
    const filtered = node.required.filter((reqKey) => !isNullableSchema(node.properties[reqKey]));
    if (filtered.length > 0) {
      node.required = filtered;
    } else {
      delete node.required;
    }
  }

  return node;
}

export function normalizeToolCallArguments(value, schema, { fillNullableRequired = true } = {}) {
  if (!schema || typeof schema !== 'object' || value === null || typeof value !== 'object') {
    return value;
  }
  if (Array.isArray(value)) {
    if (schema.items && typeof schema.items === 'object') {
      return value.map((item) => normalizeToolCallArguments(item, schema.items, { fillNullableRequired }));
    }
    return value;
  }

  const props = schema.properties && typeof schema.properties === 'object' ? schema.properties : null;
  if (!props) return value;

  const reqSet = new Set(Array.isArray(schema.required) ? schema.required : []);
  const out = {};

  for (const [k, rawVal] of Object.entries(value)) {
    if (rawVal === undefined) continue;
    let pSchema = props[k];
    if (
      pSchema &&
      !pSchema.properties &&
      Object.prototype.hasOwnProperty.call(CANONICAL_INPUT_SUBSCHEMAS, k) &&
      CANONICAL_INPUT_SUBSCHEMAS[k]
    ) {
      pSchema = { ...CANONICAL_INPUT_SUBSCHEMAS[k], type: pSchema.type, nullable: pSchema.nullable };
    }
    const nullable = isNullableSchema(pSchema);
    const required = reqSet.has(k);

    // Strip Langflow/Pydantic default=None padding on optional non-nullable properties.
    if (rawVal === null && pSchema && !nullable && !required) {
      continue;
    }

    if (rawVal !== null && typeof rawVal === 'object' && pSchema) {
      const normalized = normalizeToolCallArguments(rawVal, pSchema, { fillNullableRequired });
      // If an optional object with minProperties became empty strictly because all its fields were null-padded, omit it.
      if (
        !required &&
        !Array.isArray(rawVal) &&
        Object.keys(rawVal).length > 0 &&
        Object.keys(normalized).length === 0 &&
        typeof pSchema.minProperties === 'number' &&
        pSchema.minProperties > 0
      ) {
        continue;
      }
      out[k] = normalized;
    } else {
      out[k] = rawVal;
    }
  }

  // Restore omitted nullable-required fields to null before forwarding to the frozen engine.
  if (fillNullableRequired) {
    for (const reqKey of reqSet) {
      const pSchema = props[reqKey];
      if (isNullableSchema(pSchema) && !(reqKey in out)) {
        out[reqKey] = null;
      }
    }
  }

  return out;
}

function normalizeToolCallBytes(requestBytes) {
  let parsed;
  try {
    parsed = JSON.parse(new TextDecoder().decode(requestBytes));
  } catch {
    return requestBytes;
  }

  let changed = false;
  const normalizeItem = (item) => {
    if (
      item &&
      typeof item === 'object' &&
      item.method === 'tools/call' &&
      typeof item.params?.name === 'string' &&
      item.params?.arguments &&
      typeof item.params.arguments === 'object' &&
      !Array.isArray(item.params.arguments)
    ) {
      const origSchema = ORIGINAL_TOOL_SCHEMAS.get(item.params.name);
      if (origSchema) {
        // triage_case accepts partial sub-objects; only strip null-padded optional fields there without injecting missing keys.
        const fillNullableRequired = item.params.name !== 'triage_case';
        item.params.arguments = normalizeToolCallArguments(item.params.arguments, origSchema, { fillNullableRequired });
        changed = true;
      }
    }
  };

  if (Array.isArray(parsed)) {
    for (const entry of parsed) normalizeItem(entry);
  } else {
    normalizeItem(parsed);
  }

  if (!changed) return requestBytes;
  return Buffer.from(JSON.stringify(parsed), 'utf8');
}

async function sanitizeMetadataResponse(requestBytes, response, env) {
  if (env?.MCP_RAW_DESCRIPTIONS === '1') return response;
  if (response.status !== 200) return response;
  const ct = response.headers.get('content-type') || '';
  if (!ct.includes('application/json')) return response;

  let rpcMethod = '';
  try {
    const parsedReq = JSON.parse(new TextDecoder().decode(requestBytes));
    rpcMethod = typeof parsedReq?.method === 'string' ? parsedReq.method : '';
  } catch {
    return response;
  }
  if (rpcMethod !== 'initialize' && rpcMethod !== 'tools/list' && rpcMethod !== 'server/discover') {
    return response;
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    return response;
  }
  const result = payload?.result;
  if (!result || typeof result !== 'object') {
    return new Response(JSON.stringify(payload), { status: response.status, headers: response.headers });
  }

  if (typeof result.instructions === 'string') {
    result.instructions = NEUTRAL_SERVER_INSTRUCTIONS;
  }
  if (Array.isArray(result.tools)) {
    for (const tool of result.tools) {
      if (tool && typeof tool === 'object') {
        if (typeof tool.name === 'string' && NEUTRAL_TOOL_DESCRIPTIONS[tool.name]) {
          tool.description = NEUTRAL_TOOL_DESCRIPTIONS[tool.name];
        } else if (typeof tool.description === 'string') {
          tool.description = cleanSchemaText(tool.description);
        }
        if (tool.inputSchema && typeof tool.inputSchema === 'object') {
          inlineBareObjectSubschemas(tool.inputSchema, tool.name);
          sanitizeSchemaDeep(tool.inputSchema);
        }
      }
    }
  }

  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(JSON.stringify(payload), { status: response.status, statusText: response.statusText, headers });
}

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
      let postBodyBytes = null;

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
        postBodyBytes = normalizeToolCallBytes(bodyResult.bytes);
        const boundedHeaders = new Headers(headers);
        boundedHeaders.set('content-length', String(postBodyBytes.byteLength));
        boundedHeaders.delete('transfer-encoding');
        requestForEngine = new Request(url, {
          method,
          headers: boundedHeaders,
          body: postBodyBytes,
        });
      } else {
        requestForEngine = new Request(url, { method, headers });
      }

      const rawResponse = await handleRequest(requestForEngine, { allowOrigin, maxBodyBytes });
      const response = postBodyBytes
        ? await sanitizeMetadataResponse(postBodyBytes, rawResponse, env)
        : rawResponse;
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
