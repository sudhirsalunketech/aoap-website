# ============================================================
# Stage 1: Install dependencies
# ============================================================
FROM node:22.19.0-alpine AS deps

WORKDIR /usr/src/app

# libc6-compat needed for certain native modules on Alpine
RUN apk add --no-cache libc6-compat

COPY package*.json ./
RUN npm ci --no-audit --no-fund

# ============================================================
# Stage 2: Build the Next.js app (standalone output)
# ============================================================
FROM node:22.19.0-alpine AS builder

WORKDIR /usr/src/app

RUN apk add --no-cache libc6-compat

# Copy deps from stage 1
COPY --from=deps /usr/src/app/node_modules ./node_modules

# Copy source
COPY . .

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# outputFileTracingRoot nests standalone under a subdirectory named after the
# app folder (varies between local and CI depending on the path depth).
# Normalise it: find server.js wherever it landed and move it to a fixed path.
RUN SERVER=$(find .next/standalone -name "server.js" -not -path "*/node_modules/*" | head -1) && \
    STANDALONE_DIR=$(dirname "$SERVER") && \
    if [ "$STANDALONE_DIR" != ".next/standalone" ]; then \
      cp -a "$STANDALONE_DIR/." .next/standalone/ && \
      rm -rf "$STANDALONE_DIR"; \
    fi

# ============================================================
# Stage 3: Production runner — only the standalone bundle
# ============================================================
FROM node:22.19.0-alpine AS runner

WORKDIR /app

RUN apk add --no-cache libc6-compat

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Create .next dir with correct ownership before switching user
RUN mkdir .next && chown node:node .next

# server.js is always at .next/standalone/ after the normalisation step above
COPY --from=builder --chown=node:node /usr/src/app/.next/standalone ./
# Static chunks and public assets must sit alongside server.js
COPY --from=builder --chown=node:node /usr/src/app/.next/static ./.next/static
COPY --from=builder --chown=node:node /usr/src/app/public ./public

USER node

EXPOSE 3000

CMD ["node", "server.js"]
