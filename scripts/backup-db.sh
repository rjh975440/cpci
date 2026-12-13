#!/usr/bin/env bash
# =====================================================================
#  数据库 + 媒体文件备份（Linux 版，对应 scripts/backup-db.ps1）
#  在项目根目录执行： bash scripts/backup-db.sh [--keep N]
#
#  逻辑：
#    - 从 .env 读取 POSTGRES_USER / POSTGRES_DB
#    - docker compose exec 进 db 容器执行 pg_dump（自定义格式）
#    - 打包宿主 ./data/media 上传目录
#    - 默认保留最近 14 份（db + media 各算一份），更早自动清理
#  建议加入 cron：  0 3 * * *  cd /path/to/project && bash scripts/backup-db.sh >> backups/cron.log 2>&1
# =====================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$ROOT"

# cron 的 PATH 极简，显式声明以确保 docker/tar/date 等可用
export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"

KEEP=14
if [ "${1:-}" = "--keep" ] && [ -n "${2:-}" ]; then
  KEEP="$2"
fi

OUT_DIR="$ROOT/backups"
mkdir -p "$OUT_DIR"

log() { printf '[backup] %s\n' "$*"; }

if [ ! -f .env ]; then
  echo "[backup] 未找到 .env 文件：$ROOT/.env" >&2
  exit 1
fi

get_env() {
  grep -E "^[[:space:]]*$1[[:space:]]*=" .env | head -n1 \
    | sed -E 's/^[^=]+=//; s/^["'"'"']//; s/["'"'"']$//'
}

PG_USER="$(get_env POSTGRES_USER)"
PG_PASS="$(get_env POSTGRES_PASSWORD)"
PG_DB="$(get_env POSTGRES_DB)"
[ -n "$PG_USER" ] || { echo "[backup] .env 缺少 POSTGRES_USER" >&2; exit 1; }
[ -n "$PG_PASS" ] || { echo "[backup] .env 缺少 POSTGRES_PASSWORD" >&2; exit 1; }
[ -n "$PG_DB" ] || { echo "[backup] .env 缺少 POSTGRES_DB" >&2; exit 1; }

STAMP="$(date +%Y%m%d_%H%M%S)"
DUMP_FILE="$OUT_DIR/ccpi_db_${STAMP}.dump"
MEDIA_FILE="$OUT_DIR/ccpi_media_${STAMP}.tar.gz"

log "导出数据库 $PG_DB (用户 $PG_USER) ..."
# 在 db 容器内走本地 socket，PGPASSWORD 免密；失败则清理空文件并退出
if ! docker compose exec -T -e PGPASSWORD="$PG_PASS" db \
  pg_dump -U "$PG_USER" -d "$PG_DB" -F c > "$DUMP_FILE"; then
  echo "[backup] pg_dump 执行失败" >&2
  rm -f "$DUMP_FILE"
  exit 1
fi

if [ ! -s "$DUMP_FILE" ]; then
  echo "[backup] pg_dump 失败或输出为空" >&2
  rm -f "$DUMP_FILE"
  exit 1
fi
DUMP_MB="$(du -m "$DUMP_FILE" | cut -f1)"
log "数据库完成：$DUMP_FILE (${DUMP_MB} MB)"

log "打包媒体文件 data/media ..."
if [ -d data/media ] && [ -n "$(ls -A data/media 2>/dev/null)" ]; then
  tar czf "$MEDIA_FILE" -C data media
  MEDIA_MB="$(du -m "$MEDIA_FILE" | cut -f1)"
  log "媒体完成：$MEDIA_FILE (${MEDIA_MB} MB)"
else
  log "data/media 为空或不存在，跳过媒体备份"
fi

# 轮转：保留最近 KEEP 份 db 与 KEEP 份 media
log "清理旧备份（保留最近 $KEEP 份）..."
# 注意：glob 零匹配时 ls 返回非零，pipefail 会让管道非零触发 set -e，
# 因此末尾加 || true；首次运行 media 为空时不会误杀脚本。
rotate() {
  ls -1t "$OUT_DIR"/$1 2>/dev/null | tail -n +"$((KEEP + 1))" | while IFS= read -r f; do
    rm -f "$f"; log "清理：$(basename "$f")"
  done || true
}
rotate ccpi_db_*.dump
rotate ccpi_media_*.tar.gz

log "完成，输出目录：$OUT_DIR"
