<template>
  <div class="home">
    <!-- <n-alert type="info" :show-icon="false" style="margin-bottom: 20px">
      站点未完工
    </n-alert> -->
    <n-grid
      v-if="store.newsArr[0] && store.newsArr.filter((item) => item.show)[0]"
      cols="1 560:2 800:3 1100:4 1500:5"
      :x-gap="20"
      :y-gap="20"
    >
      <n-grid-item
        class="news-card"
        v-for="(item, index) in store.newsArr.filter((item) => item.show)"
        :key="item"
        :style="{ animationDelay: Math.min(index, 6) * 0.03 + 's' }"
      >
        <HotList :hotData="item" />
      </n-grid-item>
    </n-grid>
    <div class="error" v-else>
      <n-divider dashed class="tip"> 此处暂无内容 </n-divider>
      <n-space justify="center">
        <n-button size="large" secondary strong @click="reset">
          出错了？点此重置
        </n-button>
      </n-space>
    </div>
  </div>
</template>

<script setup>
import { mainStore } from "@/store";
import HotList from "@/components/HotList.vue";
import { prefetchHomeLists } from "@/api/hotFeed";

const store = mainStore();

const visibleNames = () =>
  store.newsArr.filter((item) => item.show).map((item) => item.name);

watch(
  visibleNames,
  (names) => {
    if (names.length) prefetchHomeLists(names);
  },
  { immediate: true }
);

// 重置
const reset = () => {
  $dialog.warning({
    title: "重置站点",
    content:
      "确认重置站点？你的自定义数据将会恢复为默认状态！（当设置页面能正常进入并显示时请不要执行此操作！）",
    positiveText: "重置",
    negativeText: "取消",
    onPositiveClick: () => {
      if ($timeInterval) clearInterval($timeInterval);
      localStorage.clear();
      location.reload();
    },
  });
};
</script>

<style lang="scss" scoped>
.home {
  .news-card {
    opacity: 0;
    transform: translateY(18px);
    animation: cardShow 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  .tip {
    font-family: var(--jf-font);
    font-size: 20px;
    font-weight: 600;
  }

  :deep(.n-button) {
    border-radius: 10px;
  }
}

@keyframes cardShow {
  0% {
    opacity: 0;
    transform: translateY(18px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
