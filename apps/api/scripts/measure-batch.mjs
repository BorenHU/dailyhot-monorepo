const sources =
  "bilibili,weibo,douyin,zhihu,36kr,baidu,sspai,ithome,thepaper,toutiao,tieba,juejin,qq-news,douban-movie,genshin,starrail,lol,netease-news,weread,douban-group,ngabbs,hellogithub,jianshu,zhihu-daily".split(
    ",",
  );

const time = async (url) => {
  const t0 = Date.now();
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const text = await res.text();
    let code = null;
    try {
      code = JSON.parse(text).code;
    } catch {
      code = null;
    }
    return { ms: Date.now() - t0, status: res.status, bytes: text.length, code };
  } catch (error) {
    return { ms: Date.now() - t0, error: error.name || error.message };
  }
};

const batchUrl =
  "http://127.0.0.1:6688/batch?sources=" + sources.join(",") + "&limit=15&cache=true";

const batchStart = Date.now();
const batchRes = await fetch(batchUrl, { signal: AbortSignal.timeout(25000) });
const batchText = await batchRes.text();
const batchJson = JSON.parse(batchText);
const batchMs = Date.now() - batchStart;
const failed = Object.entries(batchJson.data || {})
  .filter(([, item]) => item.code !== 200)
  .map(([name, item]) => name + ":" + (item.message || item.code));
console.log(
  JSON.stringify({
    kind: "batch",
    ms: batchMs,
    status: batchRes.status,
    bytes: batchText.length,
    ok: Object.values(batchJson.data || {}).filter((item) => item.code === 200).length,
    failed,
  }),
);

const rows = [];
for (const name of sources) {
  rows.push({ name, ...(await time(`http://127.0.0.1:6688/${name}?cache=true&limit=15`)) });
}
rows.sort((a, b) => b.ms - a.ms);
for (const row of rows) console.log(JSON.stringify(row));
