#!/usr/bin/env bash
#
# TokenHub —— 远程服务器一键部署脚本
# 在服务器上执行：把项目代码传上来后运行此脚本
#
# 前置：服务器已安装 Docker 和 docker compose
#
set -euo pipefail

PROJECT_DIR="${1:-./tokenhub}"
cd "$PROJECT_DIR"

echo "🚀 开始部署 TokenHub..."
echo "   项目目录: $(pwd)"

# 检查 Docker
if ! command -v docker >/dev/null 2>&1; then
  echo "❌ 未检测到 docker，请先安装："
  echo "   curl -fsSL https://get.docker.com | sh"
  echo "   sudo systemctl enable --now docker"
  exit 1
fi

# 构建并启动（--build 确保用最新代码）
echo "📦 构建镜像并启动容器..."
docker compose up -d --build

# 等待健康检查
echo "⏳ 等待服务就绪..."
for i in $(seq 1 30); do
  if curl -sf -o /dev/null "http://localhost:3000/"; then
    echo "✅ 服务已就绪！"
    break
  fi
  sleep 2
  [ "$i" -eq 30 ] && { echo "⚠️  服务启动超时，查看日志：docker compose logs"; exit 1; }
done

# 输出访问信息
PUBLIC_IP=$(curl -s --max-time 5 ifconfig.me 2>/dev/null || echo "18.141.198.68")
echo ""
echo "════════════════════════════════════════════"
echo "  🎉 TokenHub 部署成功！"
echo ""
echo "  访问地址:  http://$PUBLIC_IP:3000"
echo "  查看日志:  docker compose logs -f"
echo "  停止服务:  docker compose down"
echo "  更新部署:  git pull && docker compose up -d --build"
echo "════════════════════════════════════════════"
