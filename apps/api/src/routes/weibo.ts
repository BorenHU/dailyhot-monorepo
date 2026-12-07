import type { RouterData } from "../types.js";
import { get } from "../utils/getData.js";
import { getTime } from "../utils/getTime.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  const listData = await getList(noCache);
  const routeData: RouterData = {
    name: "weibo",
    title: "微博",
    type: "热搜榜",
    description: "实时热点，每分钟更新一次",
    link: "https://s.weibo.com/top/summary/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface WeiboItem {
  mid?: string;
  word?: string;
  word_scheme?: string;
  note?: string;
  flag_desc?: string;
  onboard_time?: number;
  num?: number;
}

const getList = async (noCache: boolean) => {
  const url = "https://weibo.com/ajax/side/hotSearch";
  const result = await get({
    url,
    noCache,
    ttl: 60,
    headers: {
      Referer: "https://weibo.com/",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    },
  });

  const list: WeiboItem[] = result.data?.data?.realtime;
  if (!Array.isArray(list)) {
    return { ...result, data: [] };
  }

  return {
    ...result,
    data: list.map((v, index: number) => {
      const title = v.word || v.word_scheme || `热搜${index + 1}`;
      const key = v.word_scheme ? v.word_scheme : `#${title}`;
      return {
        id: v.mid || v.word_scheme || `weibo-${index}`,
        title,
        desc: v.note || key,
        author: v.flag_desc,
        timestamp: getTime(v.onboard_time || Date.now()),
        hot: v.num,
        url: `https://s.weibo.com/weibo?q=${encodeURIComponent(key)}&t=31&band_rank=1&Refer=top`,
        mobileUrl: `https://s.weibo.com/weibo?q=${encodeURIComponent(
          key,
        )}&t=31&band_rank=1&Refer=top`,
      };
    }),
  };
};
