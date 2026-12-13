#!/usr/bin/env bash
# =====================================================================
#  一键部署（路径 A：Oracle Cloud Always Free 自建 VM，Ubuntu/Debian）
#  在 VM 上项目根目录执行：  sudo bash deploy/setup.sh
#
#  流程：装 Docker -> 建目录 -> 检查 .env -> 起 db -> 等健康
#        -> build app（host 网络连 127.0.0.1:5432）-> up -> 打印地址
# =====================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT"

log() { printf '\n\033[1;36m[setup]\033[0m %s\n' "$*"; }
die() { printf '\n\033[1;31m[setup] 错误：\033[0m %s\n' "$*" >&2; exit 1; }

# 非 root 则自动用 sudo 重新执行
if [ "$(id -u)" -ne 0 ]; then
  exec sudo bash "$0" "$@"
fi

# ---------- 1. 安装 Docker（缺失时）----------
if ! command -v docker >/dev/null 2>&1; then
  log "未检测到 docker，开始安装（使用官方 get.docker.com）..."
  command -v curl >/dev/null 2>&1 || apt-get update -y && apt-get install -y curl
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker

if ! docker compose version >/dev/null 2>&1; then
  die "未找到 docker compose 插件，请确认 Docker 安装完整。"
fi
log "Docker 就绪：$(docker --version) / $(docker compose version)"

# ---------- 2. 目录 ----------
mkdir -p data/media backups
log "已创建 data/media、backups"

# ---------- 3. .env ----------
if [ ! -f .env ]; then
  cp .env.example .env
  cat >&2 <<EOF

[setup] 已生成 .env，请先编辑它再重跑本脚本：
  - POSTGRES_PASSWORD        改成强密码
  - BUILD_DATABASE_URI       同步改成相同密码（@127.0.0.1:5432）
  - DATABASE_URI             同步改成相同密码（@db:5432）
  - NEXT_PUBLIC_SERVER_URL   改成正式域名 https://your-domain.com
  - PAYLOAD_SECRET           改成强随机串（openssl rand -hex 32）

编辑完成后再次执行：sudo bash deploy/setup.sh
EOF
  exit 1
fi

get_env() {
  grep -E "^[[:space:]]*$1[[:space:]]*=" .env | head -n1 \
    | sed -E 's/^[^=]+=//; s/^["'"'"']//; s/["'"'"']$//'
}

PG_USER="$(get_env POSTGRES_USER)"
PG_PASS="$(get_env POSTGRES_PASSWORD)"
PG_DB="$(get_env POSTGRES_DB)"
SERVER_URL="$(get_env NEXT_PUBLIC_SERVER_URL)"

[ -n "$PG_PASS" ] || die ".env 缺少 POSTGRES_PASSWORD"
[ -n "$SERVER_URL" ] || die ".env 缺少 NEXT_PUBLIC_SERVER_URL"
case "$PG_PASS" in *CHANGE_ME*) die "请先把 .env 中的 POSTGRES_PASSWORD 改成真实密码";; esac
case "$SERVER_URL" in *your-domain.com*) die "请先把 .env 中的 NEXT_PUBLIC_SERVER_URL 改成正式域名";; esac

# ---------- 4. 启动 db 并等待健康 ----------
log "启动数据库容器..."
docker compose up -d db

log "等待数据库健康（最多 120s）..."
for i in $(seq 1 60); do
  if docker compose exec -T db pg_isready -U "$PG_USER" -d "$PG_DB" >/dev/null 2>&1; then
    log "数据库已就绪"
    break
  fi
  if [ "$i" -eq 60 ]; then die "数据库 120s 内未就绪，查看日志：docker compose logs db"; fi
  sleep 2
done

# ---------- 5. 构建 app ----------
# compose 自动从 .env 读取 BUILD_DATABASE_URI / NEXT_PUBLIC_SERVER_URL 作为 build args，
# build.network: host 让构建容器通过宿主 127.0.0.1:5432 连上 db。
log "构建应用镜像（首次较慢，期间会连接数据库拉取 schema）..."
docker compose build app

# ---------- 6. 启动全部服务 ----------
log "启动应用..."
docker compose up -d

log "等待应用健康（最多 180s）..."
for i in $(seq 1 60); do
  status="$(docker inspect -f '{{.State.Health.Status}}' ccpi-app 2>/dev/null || echo starting)"
  if [ "$status" = "healthy" ]; then
    log "应用已健康"
    break
  fi
  if [ "$i" -eq 60 ]; then die "应用 180s 内未就绪，查看日志：docker compose logs app"; fi
  sleep 3
done

cat <<EOF

=================================================================
  部署完成！
  - 本地（VM 内）访问： http://127.0.0.1:3000/zh
  - 公网访问需先配置 nginx 反代 + 域名 + SSL：
      1) 编辑 deploy/nginx.conf 把 your-domain.com 换成真实域名
      2) sudo cp deploy/nginx.conf /etc/nginx/sites-available/ccpi
         sudo ln -s /etc/nginx/sites-available/ccpi /etc/nginx/sites-enabled/
         sudo nginx -t && sudo systemctl reload nginx
      3) 域名 DNS 指向本 VM 公网 IP 后，运行：
         sudo bash deploy/setup-ssl.sh your-domain.com
  - Oracle 安全列表 / 防火墙需放行 80、443（以及 22 用于 SSH）
=================================================================
EOF
