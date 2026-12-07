<!-- 全局配置组件 -->
<template>
  <n-config-provider
    abstract
    inline-theme-disabled
    :locale="zhCN"
    :date-locale="dateZhCN"
    :theme="theme"
    :theme-overrides="themeOverrides"
  >
    <n-loading-bar-provider>
      <n-dialog-provider>
        <n-notification-provider>
          <n-message-provider :max="1">
            <slot></slot>
            <NaiveProviderContent />
          </n-message-provider>
        </n-notification-provider>
      </n-dialog-provider>
    </n-loading-bar-provider>
  </n-config-provider>
</template>

<script setup>
import {
  zhCN,
  dateZhCN,
  darkTheme,
  useOsTheme,
  useLoadingBar,
  useDialog,
  useMessage,
  useNotification,
} from "naive-ui";
import { mainStore } from "@/store";

const store = mainStore();
const osThemeRef = useOsTheme();

let theme = ref(null);
const changeTheme = () => {
  const isDark = store.siteTheme === "dark";
  theme.value = isDark ? darkTheme : null;
  document.documentElement.classList.toggle("dark", isDark);
};

const osThemeChange = (val) => {
  if (store.siteThemeAuto) {
    store.siteTheme = val === "dark" ? "dark" : "light";
  }
};

watch(
  () => store.siteTheme,
  () => {
    changeTheme();
  }
);

watch(
  () => osThemeRef.value,
  (val) => {
    osThemeChange(val);
  }
);

// Jayfar 博客色板
const themeOverrides = {
  common: {
    fontFamily: 'Nunito, Quicksand, "PingFang SC", "Microsoft YaHei", sans-serif',
    primaryColor: "#F47466",
    primaryColorHover: "#F68B7F",
    primaryColorSuppl: "#F68B7F",
    primaryColorPressed: "#E85A4C",
    borderRadius: "10px",
    borderRadiusSmall: "8px",
  },
  Card: {
    borderRadius: "16px",
  },
  Button: {
    borderRadiusMedium: "10px",
    borderRadiusLarge: "12px",
  },
  Tag: {
    borderRadius: "999px",
  },
};

const setupNaiveTools = () => {
  window.$loadingBar = useLoadingBar();
  window.$notification = useNotification();
  window.$message = useMessage();
  window.$dialog = useDialog();
};

const NaiveProviderContent = defineComponent({
  setup() {
    setupNaiveTools();
  },
  render() {
    return h("div", {
      class: {
        tools: true,
      },
    });
  },
});

onMounted(() => {
  changeTheme();
  osThemeChange(osThemeRef.value);
});
</script>
