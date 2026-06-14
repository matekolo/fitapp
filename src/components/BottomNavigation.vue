<template>
  <div class="bottom-nav">

    <button
      class="nav-item"
      :class="{ active: route.path === '/dashboard' }"
      @click="router.push('/dashboard')"
    >
      <img
        src="@/assets/icons/home.ico"
        class="nav-icon"
      />
    </button>

    <button
      class="nav-item"
      :class="{ active: route.path === '/training' }"
      @click="router.push('/training')"
    >
      <img
        src="@/assets/icons/dumbbell.ico"
        class="nav-icon"
      />
    </button>

    <button
      class="nav-item"
      :class="{ active: route.path === '/diet' }"
      @click="router.push('/diet')"
    >
      <img
        src="@/assets/icons/eating.ico"
        class="nav-icon"
      />
    </button>

    <button
      class="nav-item"
      :class="{ active: route.path === '/progress' }"
      @click="router.push('/progress')"
    >
      <img
        src="@/assets/icons/statistics.ico"
        class="nav-icon"
      />
    </button>

    <button
      class="nav-item"
      :class="{ active: route.path === '/profile' }"
      @click="router.push('/profile')"
    >
      <img
        src="@/assets/icons/account.ico"
        class="nav-icon"
      />
    </button>

  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';

const router = useRouter();
const route = useRoute();
</script>

<style scoped>
.bottom-nav {
  position: fixed;

  bottom: 0;
  left: 0;
  right: 0;

  height: 72px;

  background: #0d1f43;

  display: flex;
  justify-content: space-around;
  align-items: center;

  border-top: 1px solid #1d335f;

  z-index: 999;
}

.nav-item {
  background: transparent;
  border: none;

  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-icon {
  width: 24px;
  height: 24px;

  opacity: 0.5;

  transition: .2s;
}

.active .nav-icon {
  opacity: 1;

  transform: scale(1.15);

  filter:
    brightness(0)
    saturate(100%)
    invert(73%)
    sepia(89%)
    saturate(623%)
    hue-rotate(113deg);
}
</style>