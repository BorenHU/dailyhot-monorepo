<template>
  <footer>
    <div class="bar">
      <a class="brand" href="https://jayfar.top/" target="_blank" rel="noopener">
        Jayfar
      </a>
      <span class="dot">·</span>
      <n-text class="description" :depth="3">今日热榜</n-text>
      <span class="dot">·</span>
      <n-text
        class="author"
        :depth="3"
        @click="jumpLink('https://jayfar.top/')"
      >
        回到博客
      </n-text>
    </div>
    <n-text
      v-if="icp"
      :depth="3"
      class="icp"
      v-html="icp"
      @click="jumpLink('https://beian.miit.gov.cn/')"
    />
  </footer>
</template>

<script setup>
const icp = ref(import.meta.env.VITE_ICP ? import.meta.env.VITE_ICP : null);

const jumpLink = (url) => {
  window.open(url);
};
</script>

<style lang="scss" scoped>
footer {
  min-height: 88px;
  padding: 24px 5vw 32px;
  max-width: 1400px;
  margin: 12px auto 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-top: 1px solid rgb(var(--jf-border) / 0.7);

  .bar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    font-size: 13px;
  }

  .brand {
    font-family: var(--jf-font);
    font-weight: 700;
    color: rgb(var(--jf-primary-soft));
    transition: color 0.2s;

    &:hover {
      color: rgb(var(--jf-accent));
    }
  }

  .dot {
    color: rgb(var(--jf-muted-fg));
    opacity: 0.6;
  }

  .author {
    cursor: pointer;
    transition: color 0.2s;

    &:hover {
      color: rgb(var(--jf-accent));
    }
  }

  .icp {
    font-size: 12px;
    cursor: pointer;
    color: rgb(var(--jf-muted-fg));
    transition: color 0.2s;

    &:hover {
      color: rgb(var(--jf-accent));
    }
  }
}
</style>
