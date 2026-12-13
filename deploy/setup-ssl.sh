#!/usr/bin/env bash
# =====================================================================
#  申请并配置 Let's Encrypt HTTPS 证书（基于宿主 nginx + certbot）
#  前置条件：
#    - 域名 DNS 已解析到本 VM 公网 IP
#    - deploy/nginx.conf 已按域名改好并启用（sudo nginx -t 通过）
#    - Oracle 安全列表 / 防火墙已放行 80、443
#  用法： sudo bash deploy/setup-ssl.sh your-domain.com [admin-email]
# =====================================================================
set -euo pipefail

DOMAIN="${1:-}"
EMAIL="${2:-hostmaster@${DOMAIN:-example.com}}"

[ -n "$DOMAIN" ] || { echo "用法：sudo bash deploy/setup-ssl.sh your-domain.com [email]" >&2; exit 1; }
[ "$(id -u)" -eq 0 ] || exec sudo bash "$0" "$@"

if ! command -v nginx >/dev/null 2>&1; then
  echo "[ssl] 安装 nginx..."
  apt-get update -y
  apt-get install -y nginx
  systemctl enable --now nginx
fi

if ! command -v certbot >/dev/null 2>&1; then
  echo "[ssl] 安装 certbot（nginx 插件）..."
  apt-get install -y certbot python3-certbot-nginx
fi

echo "[ssl] 申请证书：$DOMAIN"
certbot --nginx \
  -d "$DOMAIN" \
  --non-interactive \
  --agree-tos \
  --email "$EMAIL" \
  --redirect

# certbot 会自动写入 /etc/letsencrypt/renewal-hooks 或 systemd timer，
# 这里再确认一次自动续期。
if systemctl list-unit-files | grep -q certbot-renew; then
  systemctl enable --now certbot-renew.timer 2>/dev/null || true
fi

echo "[ssl] 完成。验证： https://$DOMAIN"
echo "[ssl] 续期测试： sudo certbot renew --dry-run"
