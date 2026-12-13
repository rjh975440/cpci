# syntax=docker/dockerfile:1
#
# 多阶段构建：deps -> builder -> runner
# 三个 stage 统一使用 node:22-bookworm-slim，避免 sharp 预编译二进制在
# 不同 libc/openssl/Node 版本之间切换导致运行期崩溃。
#
# pnpm 11 通过 npm 安装（不用 corepack），因为 corepack 内置的 codepack
# 在 Node 20 上会触发 ERR_UNKNOWN_BUILTIN_MODULE。
# pnpm registry 强制用淘宝 npmmirror，否则腾讯云节点从 npmjs.org 下载
# 会被限速到 KB/s 级然后超时。
#
# 关键约束：Payload 的 `next build` 会连接数据库拉取/推送 schema，
# 所以构建期必须能访问一个"活着的"数据库。做法：
#   1. 先 `docker compose up -d db` 并等待健康；
#   2. compose 中 app.build.network: host 让构建容器共享宿主网络；
#   3. 通过 build arg BUILD_DATABASE_URI 传入指向宿主 127.0.0.1:5432 的连接串。
# 运行期容器内则用服务名 db 访问（DATABASE_URI 由 compose 覆盖）。

# ---------- 1. 依赖安装 ----------
FROM node:22-bookworm-slim AS deps
WORKDIR /app
RUN npm install -g pnpm@11.10.0
RUN pnpm config set registry https://registry.npmmirror.com
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# ---------- 2. 构建 ----------
FROM node:22-bookworm-slim AS builder
WORKDIR /app
RUN npm install -g pnpm@11.10.0
RUN pnpm config set registry https://registry.npmmirror.com
COPY --from=deps /app/node_modules ./node_modules
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# .dockerignore 已排除 node_modules / .next / public/media / .env 等，
# 不会把本地产物或密钥烤进镜像。
COPY . .

ARG DATABASE_URI
ARG NEXT_PUBLIC_SERVER_URL
ENV DATABASE_URI=${DATABASE_URI}
# NEXT_PUBLIC_* 会被内联进客户端 bundle，构建期必须设为正式域名。
ENV NEXT_PUBLIC_SERVER_URL=${NEXT_PUBLIC_SERVER_URL}
ENV PAYLOAD_PUBLIC_SERVER_URL=${NEXT_PUBLIC_SERVER_URL}
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SERVER_URL}
ENV NODE_ENV=production

# Payload 3 连接全新空库时不会自动建表（schema auto-sync 只在运行期生效）。
# 这里显式 init Payload 一次，让 postgres adapter 创建所有 collections 对应的表，
# 然后 Next.js 的 Server Components 在 next build 阶段才能正常查询数据。
RUN timeout 60 node --input-type=module -e "
import { getPayload } from 'payload';
import config from './payload.config.js';
const payload = await getPayload({ config });
console.log('[init] Payload ready, schema should be synced');
await payload.destroy();
"

RUN pnpm build

# ---------- 3. 运行 ----------
# 注意：pnpm 用 content-addressable store，跨 stage 拷 node_modules 时
# 不能在 runner 再跑一次 pnpm install（store 不在此 stage，symlink 全断）。
# 直接从 builder 拷贝完整产物即可，Payload 运行期也需要大部分依赖。
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/src ./src
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.ts ./next.config.ts
COPY --from=builder /app/payload.config.ts ./payload.config.ts
COPY --from=builder /app/tsconfig.json ./tsconfig.json

EXPOSE 3000
# public/media 不在镜像内，运行期由 compose 把宿主 ./data/media 挂载到此处。
CMD ["node", "node_modules/next/dist/bin/next", "start"]
