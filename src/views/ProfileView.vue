<template>
  <ion-page>
    <ion-content class="profile-content">

      <div class="container">

        <h1 class="title">
          Profil
        </h1>

        <div class="profile-header">

          <img
            :src="avatar"
            class="avatar"
          />

          <h2 class="username">
            {{ userStore.name }}
          </h2>

          <p class="level">
            ★ Poziom 1: Fit Dzik
          </p>

        </div>

        <div
          class="menu-card"
          @click="router.push('/goal-edit')"
        >
          <div>
            <strong>Moje Cele</strong>

            <p>
              {{ userStore.goal }}
            </p>
          </div>

          <span>›</span>
        </div>

        <div class="menu-card">

          <div>
            <strong>Społeczność</strong>

            <p>
              Znajomi i wyzwania
            </p>

          </div>

          <span>›</span>

        </div>

        <div class="menu-card">

          <div>
            <strong>Powiadomienia</strong>

            <p>
              Przypomnienia i cele
            </p>

          </div>

          <span>›</span>

        </div>

        <div class="menu-card">

          <div>
            <strong>Integracje</strong>

            <p>
              Apple Health, Garmin
            </p>

          </div>

          <span>›</span>

        </div>

        <button
          class="logout-button"
          @click="router.push('/login')"
        >
          Wyloguj się
        </button>

      </div>

      <BottomNavigation />

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import { useRouter } from 'vue-router';

import avatar from '@/assets/images/avatar.png';

import BottomNavigation from '@/components/BottomNavigation.vue';

import { userStore } from '@/store/userStore';

const router = useRouter();
</script>

<style scoped>
.profile-content {
  --background: #071633;
}

.container {
  padding: 24px 20px 100px;
}

.title {
  color: white;
  text-align: center;

  font-size: 28px;
  font-weight: 700;

  margin-top: 20px;
}

.profile-header {
  margin-top: 30px;

  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar {
  width: 90px;
  height: 90px;

  border-radius: 50%;

  border: 3px solid #18d89f;

  object-fit: cover;
}

.username {
  color: white;

  margin-top: 15px;

  font-size: 24px;
}

.level {
  color: #18d89f;

  margin-top: 5px;

  font-size: 14px;
}

.menu-card {
  margin-top: 14px;

  background: #162847;

  border-radius: 16px;

  padding: 16px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.menu-card strong {
  color: white;
}

.menu-card p {
  color: #8ea0bf;

  margin-top: 4px;

  font-size: 13px;
}

.menu-card span {
  color: #8ea0bf;

  font-size: 24px;
}

.logout-button {
  width: 100%;

  margin-top: 30px;

  border: none;
  background: transparent;

  color: #ff5f5f;

  font-size: 16px;
  font-weight: 600;
}
</style>