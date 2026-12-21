/**
 * Vercel Serverless 入口（Web 标准命名导出）
 * 依赖根目录 `npm run build` 生成的 apps/api/dist
 */
import { handle } from "hono/vercel";
import { Hono } from "hono";
import app from "../apps/api/dist/app.js";

const vercelApp = new Hono().basePath("/api");
vercelApp.route("/", app);

const handler = handle(vercelApp);

export function GET(request) {
  return handler(request);
}

export function POST(request) {
  return handler(request);
}

export function PUT(request) {
  return handler(request);
}

export function PATCH(request) {
  return handler(request);
}

export function DELETE(request) {
  return handler(request);
}

export function OPTIONS(request) {
  return handler(request);
}

export function HEAD(request) {
  return handler(request);
}
