# 多阶段构建：依赖安装 → 构建 → 运行，最终镜像尽量小

# ====== Stage 1: 安装依赖 ======
FROM node:20-alpine AS deps
WORKDIR /app
# 只复制依赖清单，利用 Docker 层缓存
COPY package.json package-lock.json* ./
RUN npm ci --include=dev

# ====== Stage 2: 构建 ======
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ====== Stage 3: 运行（独立产出，最小化） ======
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# 非 root 用户运行，更安全
RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

# 复制构建产物
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
