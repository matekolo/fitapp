<template>
  <ion-page>
    <ion-content class="splash-content">

      <div class="container">

        <img
          :src="logo"
          alt="FitPlanner"
          class="logo"
        />

        <h1 class="title">
          <span class="white">Fit</span>
          <span class="green">Planner</span>
        </h1>

        <p class="subtitle">
          Twój plan na lepszą formę
        </p>

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent } from '@ionic/vue';

import logo from '@/assets/images/logo.png';

const router = useRouter();

onMounted(() => {
  setTimeout(() => {
    router.push('/login');
  }, 2500);
});
</script>

<style scoped>
.splash-content {
  --background: #071633;
}

.container {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 24px;
}

.logo {
  width: 90px;
  margin-bottom: 24px;
}

.title {
  margin: 0;
  font-size: 42px;
  font-weight: 700;
}

.white {
  color: white;
}

.green {
  color: #18d89f;
}

.subtitle {
  margin-top: 12px;
  color: #8ea0bf;
  font-size: 15px;
}
</style>