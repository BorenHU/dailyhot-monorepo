import type { RouterData } from "../types.js";
import { get } from "../utils/getData.js";

export const handleRoute = async (_: undefined, noCache: boolean) => {
  const listData = await getList(noCache);
  const routeData: RouterData = {
    name: "jianshu",
    title: "简书",
    type: "热门推荐",
    description: "一个优质的创作社区",
    link: "https://www.jianshu.com/",
    total: listData.data?.length || 0,
    ...listData,
  };
  return routeData;
};

interface JianshuNote {
  object?: {
    data?: {
      id?: number | string;
      title?: string;
      slug?: string;
      list_image_url?: string;
      public_abbr?: string;
      user?: { nickname?: string };
      views_count?: number;
      first_shared_at?: number | string;
    };
  };
}

const getList = async (noCache: boolean) => {
  // 首页已改为前端渲染，改用官方 asimov 热门接口
  const url = "https://www.jianshu.com/asimov/trending/now";
  const result = await get({
    url,
    noCache,
    headers: {
      Referer: "https://www.jianshu.com",
      Accept: "application/json, text/plain, */*",
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    },
  });

  const list: JianshuNote[] = Array.isArray(result.data) ? result.data : [];
  const listData = list
    .map((item) => item?.object?.data)
    .filter(Boolean)
    .map((data) => {
      const slug = data!.slug || "";
      return {
        id: data!.id ?? slug,
        title: data!.title?.trim() || "",
        cover: data!.list_image_url || "",
        desc: data!.public_abbr?.trim() || "",
        author: data!.user?.nickname?.trim() || "",
        hot: data!.views_count,
        timestamp: data!.first_shared_at ? Number(data!.first_shared_at) : undefined,
        url: `https://www.jianshu.com/p/${slug}`,
        mobileUrl: `https://www.jianshu.com/p/${slug}`,
      };
    })
    .filter((item) => item.title);

  return {
    ...result,
    data: listData,
  };
};
