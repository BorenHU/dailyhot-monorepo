import { handle } from "hono/vercel";
import { Hono } from "hono";
import app from "./app.js";

// 同域挂载：前端 VITE_GLOBAL_API=/api → /api/weibo
const vercelApp = new Hono().basePath("/api");
vercelApp.route("/", app);

const handler = handle(vercelApp);

// Vercel Node 22+ 需要 Web 风格的命名导出，不能只用 default
export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const PATCH = handler;
export const DELETE = handler;
export const OPTIONS = handler;
export const HEAD = handler;

export default handler;
