# 阿里云服务器部署

## 方式一：Docker Compose（推荐）

```bash
# 上传整个 monorepo 到服务器后
cd dailyhot-monorepo

# 按需改 API 环境变量
cp apps/api/.env.example apps/api/.env

# 构建并后台启动（Web:80 → 反代 /api → API:6688）
docker compose up -d --build

# 查看日志
docker compose logs -f
```

开放安全组端口：`80`（以及你需要的 `443`）。

绑定域名时，把域名 A 记录指到服务器公网 IP，Nginx 已按同域 `/api` 反代。

## 方式二：裸机 Node + Nginx

```bash
# 1. 安装 Node >= 20
npm install
npm run build

# 2. 用 pm2 跑 API
cd apps/api
NODE_ENV=docker npx pm2 start dist/index.js --name dailyhot-api

# 3. 把 apps/web/dist 挂到 Nginx root，并参考 deploy/nginx/default.conf
#    把 proxy_pass 改成 http://127.0.0.1:6688/
```

## HTTPS

可用 Certbot / 宝塔 / Caddy 在 80 前面加证书；或在本机再挂一层反向代理。
