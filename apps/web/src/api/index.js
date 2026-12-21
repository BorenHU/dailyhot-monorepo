import axios from "@/api/request";

/**
 * 获取热榜分类数据
 * @param {string} type 热榜分类名称
 * @param {boolean} isNew 是否拉取最新数据
 * @param {object} params 请求参数
 * @returns
 */
export const getHotLists = (type, isNew = false, params) => {
  return axios({
    method: "GET",
    url: `/${type}`,
    params: {
      cache: !isNew,
      ...params,
    },
  });
};

/**
 * 首页批量获取热榜
 * @param {string[]} sources 榜单名称
 * @param {number} limit 每榜条数
 */
export const getHotBatch = (sources, limit = 15) => {
  return axios({
    method: "GET",
    url: "/batch",
    params: {
      sources: sources.join(","),
      limit,
      cache: true,
    },
  });
};
