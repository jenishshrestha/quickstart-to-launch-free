# ============================================================
# PRODUCTION DOCKERFILE — QuickStart Free
# Multi-stage: Bun (install + build) → Node Alpine (run)
#
# Image size: ~340MB | 0 high-severity CVEs (npm/yarn removed)
# ============================================================

# ── Stage 1: Install Dependencies ──
FROM oven/bun:1.3-alpine AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat ca-certificates
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ── Stage 2: Build Application ──
FROM oven/bun:1.3-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN bun run build

# ── Stage 3: Production Runner ──
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1

# Security: Patch OS + remove unused package managers
RUN apk update && apk upgrade --no-cache && \
    rm -rf /usr/local/lib/node_modules/npm \
    /usr/local/bin/npm \
    /usr/local/bin/npx \
    /opt/yarn* \
    /tmp/* /var/cache/apk/*

# Security: Non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy only production artifacts from builder
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD wget -q --spider http://localhost:3000/ || exit 1

CMD ["node", "server.js"]