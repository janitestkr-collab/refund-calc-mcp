# Minimal non-root Node.js Streamable HTTP MCP server for Kakao Agent Builder Git-build hosting.
# Expects staged repository layout: ./server.mjs and ./dist/refund-agent-mcp.mjs (0 npm dependencies).
FROM node:22-alpine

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
