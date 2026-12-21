import type { FC } from "hono/jsx";
import Layout from "./Layout.js";

const JsonPage: FC<{ path: string; payload: unknown }> = ({ path, payload }) => {
  return (
    <Layout title={`${path} | DailyHot API`}>
      <main className="route-page">
        <div className="title">
          <h1 className="title-text">{path}</h1>
          <span className="title-tip">接口返回</span>
        </div>
        <pre className="json-view">{JSON.stringify(payload, null, 2)}</pre>
        <div className="control">
          <a className="json-back" href="/all">
            返回全部接口
          </a>
        </div>
      </main>
    </Layout>
  );
};

export default JsonPage;
