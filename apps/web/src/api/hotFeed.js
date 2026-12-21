import { getHotBatch } from "./index";

const memory = new Map();
const waiters = new Map();
const inflight = new Map();

const STORAGE_KEY = "dailyhot-home-feed";
const STORAGE_TTL = 10 * 60 * 1000;

const readStorage = () => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.savedAt || Date.now() - parsed.savedAt > STORAGE_TTL) return null;
    return parsed.items || null;
  } catch {
    return null;
  }
};

const writeStorage = () => {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        items: Object.fromEntries(memory),
      })
    );
  } catch {
    // 隐私模式或配额不足时忽略本地缓存
  }
};

const notify = (name, data) => {
  const list = waiters.get(name) || [];
  list.forEach((resolve) => resolve(data));
  waiters.delete(name);
};

export const hydrateHomeFeed = () => {
  const items = readStorage();
  if (!items) return;
  Object.entries(items).forEach(([name, data]) => {
    if (data?.code === 200) memory.set(name, data);
  });
};

hydrateHomeFeed();

export const prefetchHomeLists = (names) => {
  hydrateHomeFeed();
  const unique = [...new Set((names || []).filter(Boolean))];
  const pending = unique.filter((name) => !inflight.has(name));
  if (!pending.length) {
    return Promise.all(unique.map((name) => inflight.get(name) || Promise.resolve()));
  }

  const task = getHotBatch(pending, 15)
    .then((res) => {
      if (res?.code === 200 && res.data) {
        Object.entries(res.data).forEach(([name, data]) => {
          if (data?.code === 200) memory.set(name, data);
          notify(name, data);
        });
        writeStorage();
      } else {
        pending.forEach((name) => notify(name, memory.get(name) || null));
      }
      return memory;
    })
    .catch(() => {
      pending.forEach((name) => notify(name, memory.get(name) || null));
      return memory;
    })
    .finally(() => {
      pending.forEach((name) => inflight.delete(name));
    });

  pending.forEach((name) => inflight.set(name, task));
  return task;
};

export const peekHomeList = (name) => memory.get(name) || null;

export const waitHomeList = (name, timeout = 8000) => {
  const current = peekHomeList(name);
  const pending = inflight.get(name);
  if (current?.code === 200 && !pending) return Promise.resolve(current);

  return new Promise((resolve) => {
    let settled = false;
    const finish = (data) => {
      if (settled) return;
      settled = true;
      resolve(data || peekHomeList(name) || null);
    };

    const timer = setTimeout(() => finish(peekHomeList(name)), timeout);
    const list = waiters.get(name) || [];
    list.push((data) => {
      clearTimeout(timer);
      finish(data);
    });
    waiters.set(name, list);

    const active = inflight.get(name);
    if (active) {
      active.finally(() => {
        clearTimeout(timer);
        finish(peekHomeList(name));
      });
    } else if (current?.code === 200) {
      clearTimeout(timer);
      finish(current);
    }
  });
};
