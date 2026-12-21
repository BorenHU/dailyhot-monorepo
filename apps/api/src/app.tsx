import { Hono } from "hono";
import { cors } from "hono/cors";
import { config } from "./config.js";
import { serveStatic } from "@hono/node-server/serve-static";
import { compress } from "hono/compress";
import { trimTrailingSlash } from "hono/trailing-slash";
import logger from "./utils/logger.js";
import registry, { getRouteList } from "./registry.js";
import All from "./views/All.js";
import JsonPage from "./views/JsonPage.js";
import robotstxt from "./robots.txt.js";
import NotFound from "./views/NotFound.js";
import Home from "./views/Home.js";
import Error from "./views/Error.js";

const app = new Hono();

// 压缩响应
app.use(compress());

// 尾部斜杠重定向
app.use(trimTrailingSlash());

// CORS
app.use(
  "*",
  cors({
    // 可写为数组
    origin: (origin) => {
      // 是否指定域名
      const isSame = config.ALLOWED_HOST && origin.endsWith(config.ALLOWED_HOST);
      return isSame ? origin : config.ALLOWED_DOMAIN;
    },
    allowMethods: ["POST", "GET", "OPTIONS"],
    allowHeaders: ["X-Custom-Header", "Upgrade-Insecure-Requests"],
    credentials: true,
  }),
);

// 静态资源（Vercel Serverless 工作目录不含 public，跳过）
if (process.env.VERCEL !== "1") {
  app.use(
    "/*",
    serveStatic({
      root: "./public",
      rewriteRequestPath: (path) => (path === "/favicon.ico" ? "/favicon.png" : path),
    }),
  );
}

// 浏览器直接打开 JSON 接口时改成可读页面，避免白字落在白底上
app.use("/*", async (c, next) => {
  await next();
  if (!(c.req.header("accept") || "").includes("text/html")) return;
  const type = c.res.headers.get("content-type") || "";
  if (!type.includes("application/json")) return;
  const payload = await c.res.clone().json();
  c.res = await c.html(<JsonPage path={c.req.path} payload={payload} />);
});

// 浏览器打开全部接口时返回页面，接口调用继续走 JSON
app.get("/all", (c, next) => {
  if ((c.req.header("accept") || "").includes("text/html")) {
    return c.html(<All routes={getRouteList()} />);
  }
  return next();
});

// 主路由
app.route("/", registry);

// robots
app.get("/robots.txt", robotstxt);
// 首页
app.get("/", (c) => c.html(<Home />));
// 404
app.notFound((c) => c.html(<NotFound />, 404));
// error
app.onError((err, c) => {
  logger.error(`❌ [ERROR] ${err?.message}`);
  return c.html(<Error error={err?.message} />, 500);
});

export default app;
