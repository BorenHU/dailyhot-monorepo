<template>
  <n-card :bordered="false" class="header" content-style="padding: 0">
    <section>
      <div class="logo" @click="router.push('/')">
        <img src="/logo.svg" alt="今日热榜" />
        <div class="name">
          <n-text class="brand">今日热榜</n-text>
          <n-text class="tagline" :depth="3">汇聚全网热点，热门尽览无余</n-text>
        </div>
      </div>
      <div class="current-time" v-if="store.timeData">
        <n-text class="eyebrow">TODAY</n-text>
        <n-text class="time">{{ store.timeData.time.text }}</n-text>
        <n-text class="date" :depth="3">
          {{
            store.timeData.time.weekday +
            " · " +
            store.timeData.lunar.text
          }}
        </n-text>
      </div>
      <div class="current-time" v-else>
        <n-text class="time">时间获取中</n-text>
      </div>
      <div class="controls">
        <n-space justify="end" :size="10">
          <n-popover v-if="showRefresh">
            <template #trigger>
              <n-button secondary strong class="icon-btn" @click="router.go(0)">
                <template #icon>
                  <n-icon :component="Refresh" />
                </template>
              </n-button>
            </template>
            刷新页面
          </n-popover>
          <n-popover>
            <template #trigger>
              <n-button
                secondary
                strong
                class="icon-btn"
                @click="
                  store.setSiteTheme(
                    store.siteTheme === 'light' ? 'dark' : 'light'
                  )
                "
              >
                <template #icon>
                  <n-icon
                    :component="store.siteTheme === 'light' ? Moon : SunOne"
                  />
                </template>
              </n-button>
            </template>
            {{ store.siteTheme === "light" ? "深色模式" : "浅色模式" }}
          </n-popover>
          <n-popover>
            <template #trigger>
              <n-button
                secondary
                strong
                class="icon-btn"
                @click="router.push('/setting')"
              >
                <template #icon>
                  <n-icon :component="SettingTwo" />
                </template>
              </n-button>
            </template>
            全局设置
          </n-popover>
        </n-space>
      </div>
      <div class="mobile">
        <n-dropdown
          :options="menuOptions"
          size="large"
          trigger="click"
          placement="bottom-end"
          @select="menuOptionsSelect"
        >
          <n-button secondary strong class="icon-btn">
            <template #icon>
              <n-icon :component="HamburgerButton" />
            </template>
          </n-button>
        </n-dropdown>
      </div>
    </section>
  </n-card>
</template>

<script setup>
import {
  SunOne,
  Moon,
  Refresh,
  SettingTwo,
  HamburgerButton,
} from "@icon-park/vue-next";
import { getCurrentTime } from "@/utils/getTime.js";
import { mainStore } from "@/store";
import { NText, NIcon } from "naive-ui";
import { useRouter } from "vue-router";

const router = useRouter();
const store = mainStore();
const timeInterval = ref(null);
const showRefresh = ref(false);

const timeRender = () => {
  return h(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "6px 18px",
      },
    },
    [
      h(NText, null, {
        default: () =>
          store.timeData ? store.timeData.time.text : "时间获取失败",
      }),
      h(
        NText,
        { depth: 3, style: "font-size: 12px" },
        {
          default: () =>
            store.timeData
              ? store.timeData.time.weekday +
                " · " +
                store.timeData.lunar.text
              : "日期获取失败",
        }
      ),
    ]
  );
};

const menuOptions = [
  {
    key: "header",
    type: "render",
    render: timeRender,
  },
  {
    key: "header-divider",
    type: "divider",
  },
  {
    label: "刷新页面",
    key: "refresh",
    icon: () => {
      return h(NIcon, null, {
        default: () => h(Refresh),
      });
    },
  },
  {
    label: () => {
      return h(NText, null, {
        default: () => (store.siteTheme === "light" ? "深色模式" : "浅色模式"),
      });
    },
    key: "changeTheme",
    icon: () => {
      return h(NIcon, null, {
        default: () => (store.siteTheme === "light" ? h(Moon) : h(SunOne)),
      });
    },
  },
  {
    label: "全局设置",
    key: "setting",
    icon: () => {
      return h(NIcon, null, {
        default: () => h(SettingTwo),
      });
    },
  },
];

const menuOptionsSelect = (val) => {
  if (val === "refresh") {
    router.go(0);
  } else if (val === "changeTheme") {
    store.setSiteTheme(store.siteTheme === "light" ? "dark" : "light");
  } else if (val === "setting") {
    router.push("/setting");
  }
};

watch(
  () => router.currentRoute.value,
  (val) => {
    showRefresh.value = val.path === "/";
  }
);

onMounted(() => {
  window.$timeInterval = timeInterval.value = setInterval(() => {
    store.timeData = getCurrentTime();
  }, 1000);
  showRefresh.value = router.currentRoute.value?.path === "/" ? true : false;
});

onBeforeUnmount(() => {
  clearInterval(timeInterval.value);
});
</script>

<style lang="scss" scoped>
.header {
  height: 108px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding: 20px 5vw;
  z-index: 2;
  top: 0;
  background-color: transparent !important;
  transition: all 0.3s;

  section {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.2fr 1fr 1fr;
    align-items: center;
    justify-content: space-between;
    gap: 16px;

    .logo {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 14px;
      cursor: pointer;

      img {
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: block;
        transition: transform 0.25s ease;
      }

      &:hover img {
        transform: translateY(-1px) scale(1.03);
      }

      .name {
        display: flex;
        flex-direction: column;
        gap: 2px;

        .brand {
          font-family: var(--jf-font);
          font-size: 22px;
          font-weight: 700;
          letter-spacing: 0.01em;
          color: rgb(var(--jf-fg));
          line-height: 1.1;
          transition: all 0.3s;
        }

        .tagline {
          font-size: 12px;
          color: rgb(var(--jf-muted-fg));
        }
      }
    }

    .current-time {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;

      .eyebrow {
        font-family: var(--jf-font);
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.18em;
        color: rgb(var(--jf-accent));
      }

      .time {
        font-family: var(--jf-font);
        font-size: 22px;
        font-weight: 600;
        letter-spacing: 0.04em;
      }

      .date {
        font-size: 12px;
        color: rgb(var(--jf-muted-fg));
      }
    }

    .controls {
      :deep(.icon-btn) {
        --n-border: 1px solid rgb(var(--jf-border) / 0.85);
        --n-border-hover: 1px solid rgb(var(--jf-accent) / 0.45);
        --n-border-pressed: 1px solid rgb(var(--jf-accent) / 0.55);
        --n-color: rgb(var(--jf-card) / 0.72);
        --n-color-hover: rgb(var(--jf-muted) / 0.9);
        --n-color-pressed: rgb(var(--jf-muted) / 1);
        border-radius: 10px !important;
        backdrop-filter: blur(8px);
      }
    }

    .mobile {
      display: none;
    }

    @media (max-width: 768px) {
      display: flex;

      .logo {
        img {
          width: 40px;
          height: 40px;
        }
        .name .brand {
          font-size: 18px;
        }
      }

      .current-time,
      .controls {
        display: none;
      }

      .mobile {
        display: block;
        margin-left: auto;

        :deep(.icon-btn) {
          border-radius: 10px !important;
        }
      }
    }
  }
}
</style>
