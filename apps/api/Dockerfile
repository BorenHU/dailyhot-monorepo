FROM node:20-alpine AS base
ENV NODE_ENV=docker
RUN rm -rf /var/cache/apk/*

FROM base AS builder
WORKDIR /app

COPY package.json tsconfig.json .env.example ./
COPY src ./src
COPY public ./public

RUN [ ! -e ".env" ] && cp .env.example .env || true
RUN npm install
RUN npm run build
RUN npm prune --production

FROM base AS runner
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 hono \
  && mkdir -p /app/logs && chown -R hono:nodejs /app/logs

COPY --from=builder --chown=hono:nodejs /app/node_modules /app/node_modules
COPY --from=builder --chown=hono:nodejs /app/dist /app/dist
COPY --from=builder /app/public /app/public
COPY --from=builder /app/.env /app/.env
COPY --from=builder /app/package.json /app/package.json

USER hono
EXPOSE 6688
CMD ["node", "/app/dist/index.js"]
