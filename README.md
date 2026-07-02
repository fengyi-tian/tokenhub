# 🪙 TokenHub · AI Token 零售站

一站式 AI Token 零售平台，聚合 GPT-4o、Claude 3.5、Gemini、Midjourney、Stability 等顶级模型额度。

> Next.js 14 + Tailwind CSS + framer-motion，全栈含模拟结算。**支付为模拟流程，不会产生真实费用。**

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
```

## Docker 部署（推荐）

### 方式一：在服务器上直接构建（最简单）

适合服务器能访问 GitHub / 能上传代码的场景。

```bash
# 1. 把代码传到服务器（任选其一）
git clone <你的仓库地址> tokenhub        # 若已推到 GitHub
# 或本地上传：scp -r . ec2-user@18.141.198.68:~/tokenhub

# 2. SSH 登录服务器
ssh -i your-key.pem ec2-user@18.141.198.68

# 3. 进入项目目录，构建并启动
cd tokenhub
docker compose up -d --build

# 4. 查看状态
docker compose ps
docker compose logs -f
```

部署完成后访问：**http://18.141.198.68:3000**

### 方式二：本地构建镜像，传到服务器

适合服务器配置较低、想本地构建的场景。

```bash
# 本地构建
docker build -t tokenhub:latest .

# 导出镜像
docker save tokenhub:latest | gzip > tokenhub.tar.gz

# 传到服务器
scp tokenhub.tar.gz ec2-user@18.141.198.68:~/

# 在服务器上加载并运行
ssh ec2-user@18.141.198.68
gunzip -c tokenhub.tar.gz | docker load
docker run -d --name tokenhub --restart unless-stopped \
  -p 3000:3000 tokenhub:latest
```

## 服务器环境准备（首次部署）

如果服务器还没装 Docker：

```bash
# Ubuntu / Debian / Amazon Linux
curl -fsSL https://get.docker.com | sh
sudo systemctl enable --now docker
sudo usermod -aG docker $USER   # 免 sudo，需重新登录生效
docker --version                 # 验证
docker compose version           # 验证 compose
```

## 防火墙 / 安全组

在 AWS 控制台 → EC2 实例 → 安全组，入站规则添加：

| 端口 | 协议 | 来源 | 用途 |
|------|------|------|------|
| 22   | TCP  | 你的 IP | SSH |
| 3000 | TCP  | 0.0.0.0/0 | 网站访问 |

> 也可开放 80 端口后用反向代理（Nginx）把 80 转发到 3000，这样能免端口号访问。

## 常用运维命令

```bash
docker compose up -d --build     # 构建并启动
docker compose logs -f           # 查看实时日志
docker compose restart           # 重启
docker compose down              # 停止并删除容器
docker compose ps                # 查看运行状态
```

## 项目结构

```
app/                # Next.js App Router 页面与 API
  api/              # 商品 / 订单 API（模拟支付 + 库存扣减）
components/         # 导航栏 / Footer / 商品卡片 / 动画背景
lib/                # 类型 / Mock 数据 / 购物车 Context / 工具函数
Dockerfile          # 多阶段构建（standalone 产物，镜像约 150MB）
docker-compose.yml  # 一键编排
```

## 功能

- 首页：Hero 动效 + 热门套餐 + 流程介绍 + 特性
- 商品页：按供应商筛选 + 4 种排序 + 3D 倾斜悬浮卡片
- 购物车：增删改 + 折扣小计（localStorage 持久化）
- 结算：邮箱 + 银行卡/支付宝 + 实时卡片预览 + 表单校验 + 模拟支付
- 成功页：订单详情 + 模拟充值码
- 订单查询：输入订单号查状态

---

© TokenHub · 演示项目，支付为模拟流程
