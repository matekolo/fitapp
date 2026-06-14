<template>
  <ion-page>
    <ion-content class="diet-content">

      <div class="container">

        <button
          class="back-button"
          @click="router.push('/parameters')"
        >
          ←
        </button>

        <h1 class="title">
          Aktywność i Dieta
        </h1>

        <div class="section">

          <h3>Poziom aktywności w pracy</h3>

          <div class="chips">

            <button
              v-for="item in activities"
              :key="item"
              class="chip"
              :class="{ selected: activity === item }"
              @click="activity = item"
            >
              {{ item }}
            </button>

          </div>

        </div>

        <div class="section">

          <h3>Preferencje dietetyczne</h3>

          <div class="chips diet-grid">

            <button
              v-for="item in diets"
              :key="item"
              class="chip"
              :class="{ selected: diet === item }"
              @click="diet = item"
            >
              {{ item }}
            </button>

          </div>

        </div>

        <div class="footer">

          <div class="progress-line"></div>

          <button
            class="finish-button"
            @click="finish"
          >
            Zakończ
          </button>

        </div>

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent } from '@ionic/vue';
import { userStore } from '@/store/userStore';

const router = useRouter();

const activities = ['Niski', 'Średni', 'Wysoki'];
const diets = ['Wszystko', 'Wegetariańska', 'Wegańska', 'Keto'];

const activity = ref('Niski');
const diet = ref('Wszystko');

const finish = () => {
  userStore.activity = activity.value;
  userStore.diet = diet.value;

  if (userStore.goal === 'Schudnąć') {
  userStore.caloriesGoal = 2200;
}

if (userStore.goal === 'Zbudować masę mięśniową') {
  userStore.caloriesGoal = 3200;
}

if (userStore.goal === 'Poprawić kondycję') {
  userStore.caloriesGoal = 2600;
}

if (userStore.goal === 'Utrzymać wagę') {
  userStore.caloriesGoal = 2800;
}
  router.push('/dashboard');
};
</script>

<style scoped>
.diet-content {
  --background: #071633;
}

.container {
  height: 100%;
  padding: 32px 20px;

  display: flex;
  flex-direction: column;
}

.back-button {
  width: 40px;
  height: 40px;

  border: none;
  background: transparent;

  color: white;
  font-size: 24px;

  margin-top: 10px;
}

.title {
  color: white;

  font-size: 32px;
  font-weight: 700;

  margin-top: 20px;
  margin-bottom: 30px;
}

.section {
  margin-bottom: 30px;
}

.section h3 {
  color: #8ea0bf;
  font-size: 14px;
  margin-bottom: 15px;
}

.chips {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.diet-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.chip {
  height: 48px;

  border: 1px solid #22365f;
  border-radius: 12px;

  background: #162847;

  color: white;

  padding: 0 18px;

  font-size: 14px;
}

.selected {
  border-color: #18d89f;
  background: rgba(24, 216, 159, 0.15);
  color: #18d89f;
}

.footer {
  margin-top: auto;

  display: flex;
  align-items: center;
  gap: 14px;
}

.progress-line {
  width: 40px;
  height: 3px;

  background: #18d89f;

  border-radius: 20px;
}

.finish-button {
  flex: 1;

  height: 54px;

  border: none;
  border-radius: 14px;

  background: #18d89f;

  color: white;

  font-size: 16px;
  font-weight: 600;
}
</style>