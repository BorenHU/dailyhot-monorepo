import type { FC } from "hono/jsx";
import { css, Style } from "hono/css";

const Layout: FC = (props) => {
  const globalClass = css`
    :-hono-global {
      * {
        margin: 0;
        padding: 0;
        user-select: none;
        box-sizing: border-box;
        -webkit-user-drag: none;
      }
      :root {
        --jf-bg: 244 246 252;
        --jf-fg: 34 38 54;
        --jf-card: 255 255 255;
        --jf-border: 226 230 240;
        --jf-muted: 236 239 248;
        --jf-muted-fg: 100 110 140;
        --jf-accent: 244 116 102;
        --jf-primary: 66 89 239;
        --jf-primary-soft: 129 140 248;
        --jf-radius: 16px;
        --jf-radius-sm: 10px;
        --jf-shadow: 0 4px 18px rgba(34, 38, 54, 0.06);
        --jf-shadow-hover: 0 12px 28px rgba(34, 38, 54, 0.1);
        --jf-font: Quicksand, Nunito, "PingFang SC", "Microsoft YaHei", sans-serif;
      }
      @media (prefers-color-scheme: dark) {
        :root {
          --jf-bg: 18 18 24;
          --jf-fg: 230 232 240;
          --jf-card: 29 30 38;
          --jf-border: 48 50 64;
          --jf-muted: 38 40 52;
          --jf-muted-fg: 156 163 186;
          --jf-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
          --jf-shadow-hover: 0 16px 36px rgba(0, 0, 0, 0.5);
        }
      }
      a {
        text-decoration: none;
        color: inherit;
      }
      body {
        width: 100%;
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        color: rgb(var(--jf-fg));
        background-color: rgb(var(--jf-bg));
        background-image:
          radial-gradient(ellipse 80% 50% at 10% -10%, rgb(var(--jf-primary) / 0.14), transparent 55%),
          radial-gradient(ellipse 60% 40% at 100% 0%, rgb(var(--jf-accent) / 0.12), transparent 50%),
          radial-gradient(ellipse 50% 30% at 50% 100%, rgb(var(--jf-primary-soft) / 0.08), transparent 60%);
        background-attachment: fixed;
        font-family: var(--jf-font);
        -webkit-font-smoothing: antialiased;
      }
      main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px;
        margin: 20px;
        width: min(960px, calc(100% - 32px));
        flex: 1;
      }
      .img {
        width: 72px;
        height: 72px;
        margin-bottom: 18px;
      }
      .img img,
      .img svg {
        width: 100%;
        height: 100%;
      }
      .title {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-bottom: 28px;
      }
      .title .title-text {
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 8px;
        text-align: center;
        letter-spacing: 0.01em;
      }
      .title .title-tip {
        font-size: 14px;
        color: rgb(var(--jf-muted-fg));
      }
      .title .content {
        margin-top: 24px;
        display: flex;
        padding: 16px 18px;
        border-radius: var(--jf-radius-sm);
        border: 1px solid rgb(var(--jf-border));
        background: rgb(var(--jf-card) / 0.92);
        user-select: text;
      }
      .control {
        display: flex;
        flex-direction: row;
        align-items: center;
      }
      .control button,
      .json-back {
        display: inline-flex;
        flex-direction: row;
        align-items: center;
        color: rgb(var(--jf-fg));
        border: 1px solid rgb(var(--jf-border) / 0.9);
        background-color: rgb(var(--jf-card) / 0.92);
        border-radius: var(--jf-radius-sm);
        padding: 8px 14px;
        margin: 0 8px;
        box-shadow: var(--jf-shadow);
        transition:
          transform 0.2s ease,
          border-color 0.2s ease,
          box-shadow 0.2s ease;
        cursor: pointer;
        font-family: inherit;
      }
      .control button .btn-icon {
        width: 18px;
        height: 18px;
        margin-right: 8px;
      }
      .control button .btn-text,
      .json-back {
        font-size: 14px;
      }
      .control button:hover,
      .json-back:hover {
        transform: translateY(-1px);
        border-color: rgb(var(--jf-primary) / 0.45);
        box-shadow: var(--jf-shadow-hover);
      }
      footer {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 24px 5vw 32px;
        border-top: 1px solid rgb(var(--jf-border) / 0.7);
      }
      .route-page {
        width: min(920px, 100%);
        justify-content: flex-start;
        padding-top: 36px;
      }
      .route-list {
        width: 100%;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
        gap: 12px;
        margin-bottom: 28px;
      }
      .route-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 14px 16px;
        border: 1px solid rgb(var(--jf-border) / 0.85);
        border-radius: var(--jf-radius);
        background: rgb(var(--jf-card) / 0.92);
        box-shadow: var(--jf-shadow);
        color: rgb(var(--jf-fg));
        transition:
          transform 0.2s ease,
          border-color 0.2s ease,
          box-shadow 0.2s ease;
      }
      .route-item:hover {
        transform: translateY(-2px);
        border-color: rgb(var(--jf-primary) / 0.28);
        box-shadow: var(--jf-shadow-hover);
      }
      .route-item.offline {
        opacity: 0.55;
      }
      .route-name {
        font-size: 15px;
        font-weight: 700;
      }
      .route-path {
        font-size: 13px;
        color: rgb(var(--jf-muted-fg));
      }
      .json-view {
        width: 100%;
        max-height: 70vh;
        overflow: auto;
        margin-bottom: 24px;
        padding: 16px;
        border: 1px solid rgb(var(--jf-border) / 0.85);
        border-radius: var(--jf-radius);
        background: rgb(var(--jf-card) / 0.94);
        box-shadow: var(--jf-shadow);
        text-align: left;
        white-space: pre-wrap;
        word-break: break-word;
        user-select: text;
        font-size: 13px;
        line-height: 1.5;
        color: rgb(var(--jf-fg));
      }
      footer .power {
        font-size: 13px;
        color: rgb(var(--jf-muted-fg));
      }
      footer a {
        color: rgb(var(--jf-primary-soft));
        font-weight: 700;
        transition: color 0.2s;
      }
      footer a:hover {
        color: rgb(var(--jf-accent));
      }
    }
  `;
  return (
    <html lang="zh-CN">
      <head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta charset="utf-8" />
        <title>{props.title}</title>
        <link rel="icon" type="image/svg+xml" href="/logo.svg" />
        <link rel="alternate icon" href="/favicon.png" />
        <meta name="description" content="今日热榜 API，一个聚合热门数据的 API 接口" />
        <Style>{globalClass}</Style>
      </head>
      <body>
        {props.children}
        <footer>
          <div class="power">
            <a href="https://jayfar.top/" target="_blank" rel="noopener">
              Jayfar
            </a>
            &nbsp;·&nbsp;今日热榜 API&nbsp;·&nbsp;
            <a href="https://jayfar.top/" target="_blank" rel="noopener">
              回到博客
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
};

export default Layout;
