import { fileURLToPath } from "url";
import { config } from "./config.js";
import { Hono } from "hono";
import getRSS from "./utils/getRSS.js";
import path from "path";
import fs from "fs";

const app = new Hono();

// 模拟 __dirname
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 路由数据
let allRoutePath: Array<string> = [];
const routersDirName: string = "routes";

// 排除路由
const excludeRoutes: Array<string> = [];

// 建立完整目录路径
const routersDirPath = path.join(__dirname, routersDirName);

// 递归查找函数
const findTsFiles = (dirPath: string, allFiles: string[] = [], basePath: string = ""): string[] => {
  // 读取目录下的所有文件和文件夹
  const items: Array<string> = fs.readdirSync(dirPath);
  // 遍历每个文件或文件夹
  items.forEach((item) => {
    const fullPath: string = path.join(dirPath, item);
    const relativePath: string = basePath ? path.posix.join(basePath, item) : item;
    const stat: fs.Stats = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      // 如果是文件夹，递归查找
      findTsFiles(fullPath, allFiles, relativePath);
    } else if (
      stat.isFile() &&
      (item.endsWith(".ts") || item.endsWith(".js")) &&
      !item.endsWith(".d.ts")
    ) {
      // 符合条件
      allFiles.push(relativePath.replace(/\.(ts|js)$/, ""));
    }
  });
  return allFiles;
};

// 获取全部路由
if (fs.existsSync(routersDirPath) && fs.statSync(routersDirPath).isDirectory()) {
  allRoutePath = findTsFiles(routersDirPath);
} else {
  console.error(`📂 The directory ${routersDirPath} does not exist or is not a directory`);
}

const routeModules = new Map<string, Promise<{ handleRoute: (c: any, noCache: boolean) => Promise<any> }>>();

const loadRoute = (router: string) => {
  if (!routeModules.has(router)) {
    routeModules.set(router, import(`./routes/${router}.js`));
  }
  return routeModules.get(router)!;
};

const applyLimit = (listData: any, limit?: string) => {
  const size = limit ? parseInt(limit, 10) : NaN;
  if (!Number.isNaN(size) && listData?.data?.length > size) {
    listData.total = size;
    listData.data = listData.data.slice(0, size);
  }
  return listData;
};

// 预加载路由模块，减少首次请求等待
for (const router of allRoutePath) {
  if (!excludeRoutes.includes(router)) loadRoute(router);
}

// 注册全部路由
for (let index = 0; index < allRoutePath.length; index++) {
  const router = allRoutePath[index];
  // 是否处于排除名单
  if (excludeRoutes.includes(router)) {
    continue;
  }
  const listApp = app.basePath(`/${router}`);
  // 返回榜单
  listApp.get("/", async (c) => {
    // 是否采用缓存
    const noCache = c.req.query("cache") === "false";
    // 限制显示条目
    const limit = c.req.query("limit");
    // 是否输出 RSS
    const rssEnabled = c.req.query("rss") === "true";
    // 获取路由路径
    const { handleRoute } = await loadRoute(router);
    const listData = applyLimit(await handleRoute(c, noCache), limit);
    // 是否输出 RSS
    if (rssEnabled || config.RSS_MODE) {
      const rss = getRSS(listData);
      if (typeof rss === "string") {
        c.header("Content-Type", "application/xml; charset=utf-8");
        return c.body(rss);
      } else {
        return c.json({ code: 500, message: "RSS generation failed" }, 500);
      }
    }
    return c.json({ code: 200, ...listData });
  });
  // 请求方式错误
  listApp.all("*", (c) => c.json({ code: 405, message: "Method Not Allowed" }, 405));
}

// 首页批量拉取，减少打开页面时的往返次数
app.get("/batch", async (c) => {
  const noCache = c.req.query("cache") === "false";
  const limit = c.req.query("limit") || "15";
  const sources = (c.req.query("sources") || "")
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item && allRoutePath.includes(item) && !excludeRoutes.includes(item))
    .slice(0, 30);

  const entries = await Promise.all(
    sources.map(async (router) => {
      try {
        const { handleRoute } = await loadRoute(router);
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          const listData = applyLimit(
            await Promise.race([
              handleRoute(c, noCache),
              new Promise((_, reject) => {
                timer = setTimeout(() => reject(new Error("榜单获取超时")), 4500);
              }),
            ]),
            limit,
          );
          return [router, { code: 200, ...listData }] as const;
        } finally {
          if (timer) clearTimeout(timer);
        }
      } catch (error) {
        return [
          router,
          {
            code: 500,
            message: error instanceof Error ? error.message : "获取失败",
          },
        ] as const;
      }
    }),
  );

  return c.json({
    code: 200,
    data: Object.fromEntries(entries),
  });
});

// 获取全部路由
export const getRouteList = () =>
  allRoutePath.map((routePath) => {
    // 是否处于排除名单
    if (excludeRoutes.includes(routePath)) {
      return {
        name: routePath,
        path: undefined,
        message: "This interface is temporarily offline",
      };
    }
    return { name: routePath, path: `/${routePath}` };
  });

app.get("/all", (c) =>
  c.json(
    {
      code: 200,
      count: allRoutePath.length,
      routes: getRouteList(),
    },
    200,
  ),
);

const HOME_SOURCES = [
  "bilibili",
  "weibo",
  "douyin",
  "zhihu",
  "36kr",
  "baidu",
  "sspai",
  "ithome",
  "thepaper",
  "toutiao",
  "tieba",
  "juejin",
  "qq-news",
  "douban-movie",
  "genshin",
  "starrail",
  "lol",
  "netease-news",
  "weread",
  "douban-group",
  "ngabbs",
  "hellogithub",
  "jianshu",
  "zhihu-daily",
];

// 启动后预热首页榜单，避免首个访客等待上游
export const warmHomeCache = async () => {
  const sources = HOME_SOURCES.filter(
    (router) => allRoutePath.includes(router) && !excludeRoutes.includes(router),
  );
  if (!sources.length) return;
  await app.request(`/batch?sources=${sources.join(",")}&limit=15&cache=true`);
};

export default app;
