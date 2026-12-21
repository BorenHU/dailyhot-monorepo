# DailyHot Monorepo

把 [DailyHot](https://github.com/imsyy/DailyHot)（前端）和 [DailyHotApi](https://github.com/imsyy/DailyHotApi)（API）收成一个仓库，可同时部署到 **Vercel** 或 **阿里云**。

```text
dailyhot-monorepo/
├── apps/
│   ├── web/          # Vue 前端（VITE_GLOBAL_API）
│   └── api/          # Hono 热榜 API
├── api/[[...route]].js   # Vercel Serverless 入口
├── deploy/           # Nginx / Docker / 阿里云说明
├── docker-compose.yml
└── vercel.json
```

## 本地开发

```bash
npm install

# 一键同时启动 API + Web
npm run dev

# 或分开启动
# 终端 1：API http://localhost:6688
npm run dev:api
# 终端 2：Web http://localhost:6699
npm run dev:web
```

前端默认 `.env`：

```env
VITE_GLOBAL_API="http://localhost:6688"
```

也可用同域写法 `VITE_GLOBAL_API="/api"`（已在 `vite.config.js` 配好代理）。

## Vercel 一键同域

1. 用本仓库根目录导入 Vercel
2. Build Command: `npm run build`（已在 `vercel.json`）
3. Output: `apps/web/dist`
4. 生产环境前端使用 `.env.production` → `VITE_GLOBAL_API=/api`

注意：

- Vercel 函数有超时限制，部分国内站点可能失败
- 默认关闭文件日志（`USE_LOG_FILE=false`）
- Redis 可选；不配则用内存缓存

## 阿里云 Docker

```bash
docker compose up -d --build
```

- 站点：`http://服务器IP/`
- API：`http://服务器IP/api/weibo`（同域，已反代）

详见 [deploy/aliyun.md](./deploy/aliyun.md)。

## 环境变量对照

| 场景 | `VITE_GLOBAL_API` | API |
|------|-------------------|-----|
| 本地双进程 | `http://localhost:6688` | `npm run dev`（或 `npm run dev:api`） |
| Vercel | `/api` | `api/[[...route]].js` |
| 阿里云 Docker | `/api` | Nginx → `api:6688` |
