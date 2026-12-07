<template>
  <Provider>
    <n-layout
      embedded
      :native-scrollbar="false"
      :class="store.headerFixed ? 'fixed' : null"
      class="shell"
    >
      <n-back-top :visibility-height="2" @update:show="backTopChange" />
      <Header :class="headerShow ? 'show' : null" />
      <main>
        <router-view v-slot="{ Component }">
          <keep-alive>
            <transition name="scale" mode="out-in">
              <component :is="Component" />
            </transition>
          </keep-alive>
        </router-view>
      </main>
      <Footer />
    </n-layout>
  </Provider>
</template>

<script setup>
import { mainStore } from "@/store";
import Provider from "@/components/Provider.vue";
import Header from "@/components/Header.vue";
import Footer from "@/components/Footer.vue";

const store = mainStore();
const headerShow = ref(false);

const backTopChange = (val) => {
  headerShow.value = val;
};

onMounted(() => {
  store.checkNewsUpdate();
  nextTick(() => {
    if (store.newsArr.length === 0) {
      store.newsArr = store.defaultNewsArr;
    }
  });
});
</script>

<style lang="scss" scoped>
.shell {
  height: 100%;
  background: transparent !important;

  &.fixed {
    .header {
      width: 100%;
      margin: 0;
      position: absolute;
      z-index: 2;
      top: 0;
      left: 0;
      box-sizing: border-box;

      &.show {
        height: 72px;
        border-bottom: 1px solid rgb(var(--jf-border) / 0.85);
        background-color: rgb(var(--jf-bg) / 0.82) !important;
        backdrop-filter: blur(14px);

        :deep(section) {
          .logo {
            img {
              width: 36px;
              height: 36px;
            }
            .name .brand {
              font-size: 18px;
            }
          }
        }
      }
    }

    main {
      padding: 108px 5vw 0 5vw;
    }
  }

  :deep(.n-scrollbar-rail) {
    right: 0;
    top: 0;
    bottom: 0;
    z-index: 3;
  }

  :deep(.n-back-top) {
    --n-border-radius: 12px;
    box-shadow: var(--jf-shadow);
  }

  main {
    padding: 0 5vw 24px;
    max-width: 1400px;
    margin: 0 auto;
    min-height: calc(100vh - 220px);
  }
}

.scale-enter-active,
.scale-leave-active {
  transition: all 0.22s ease;
}

.scale-enter-from,
.scale-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.985);
}
</style>
