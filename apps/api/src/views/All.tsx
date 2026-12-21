import type { FC } from "hono/jsx";
import { html } from "hono/html";
import Layout from "./Layout.js";

type RouteItem = {
  name: string;
  path?: string;
  message?: string;
};

const All: FC<{ routes: RouteItem[] }> = ({ routes }) => {
  return (
    <Layout title="全部接口 | DailyHot API">
      <main className="route-page">
        <div className="title">
          <h1 className="title-text">全部接口</h1>
          <span className="title-tip">共 {routes.length} 个</span>
        </div>
        <div className="route-list">
          {routes.map((route) =>
            route.path ? (
              <a className="route-item" href={route.path}>
                <span className="route-name">{route.name}</span>
                <span className="route-path">{route.path}</span>
              </a>
            ) : (
              <div className="route-item offline">
                <span className="route-name">{route.name}</span>
                <span className="route-path">{route.message || "暂时下线"}</span>
              </div>
            ),
          )}
        </div>
        <div className="control">
          <button id="home-button">
            <span className="btn-text">回到首页</span>
          </button>
        </div>
      </main>
      {html`
        <script>
          document.getElementById("home-button").addEventListener("click", () => {
            window.location.href = "/";
          });
        </script>
      `}
    </Layout>
  );
};

export default All;
