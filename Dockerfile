# Minimal non-root Node.js Streamable HTTP MCP server for Kakao Agent Builder Git-build hosting.
# Expects staged repository layout: ./server.mjs and ./dist/refund-agent-mcp.mjs (0 npm dependencies).
FROM node:24-alpine

# Harden minimal runtime: patch Alpine OS packages and strip unused npm/yarn/corepack CLI trees
# (server.mjs uses zero external npm packages; removing unused package managers eliminates bundled CVEs).
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules /opt/yarn* \
           /usr/local/bin/npm /usr/local/bin/npx \
           /usr/local/bin/yarn /usr/local/bin/yarnpkg \
           /usr/local/bin/corepack

WORKDIR /app

ENV PORT=8000 \
    NODE_ENV=production \
    TZ=UTC

COPY --chown=node:node server.mjs ./server.mjs
COPY --chown=node:node dist/refund-agent-mcp.mjs ./dist/refund-agent-mcp.mjs

USER node

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||8000)+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.mjs"]
