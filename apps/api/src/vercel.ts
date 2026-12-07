import { handle } from "hono/vercel";
import { Hono } from "hono";
import app from "./app.js";

// 同域挂载：前端 VITE_GLOBAL_API=/api → /api/weibo
const vercelApp = new Hono().basePath("/api");
vercelApp.route("/", app);

export default handle(vercelApp);
