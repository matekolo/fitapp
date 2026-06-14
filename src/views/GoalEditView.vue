<template>
  <ion-page>
    <ion-content class="goal-content">

      <div class="container">

        <button
          class="back-button"
          @click="router.push('/profile')"
        >
          ←
        </button>

        <h1 class="title">
          Edycja Celów
        </h1>

        <!-- CEL GŁÓWNY -->

        <div class="card">

          <div class="card-title">
            Cel Główny
          </div>

          <div class="goal-options">

            <button
              v-for="item in goals"
              :key="item"
              class="goal-card"
              :class="{ selected: goal === item }"
              @click="goal = item"
            >
              <span>{{ item }}</span>

              <span class="arrow">
                →
              </span>
            </button>

          </div>

        </div>

        <!-- DIETA -->

        <div class="card">

          <div class="card-title">
            Dietetyczne
          </div>

          <div class="setting-row">

            <span>
              Cel Kaloryczny
            </span>

            <input
              v-model="caloriesGoal"
              type="number"
              class="small-input"
            />

          </div>

          <div class="setting-row">

            <span>
              Białko (g)
            </span>

            <input
              v-model="proteinGoal"
              type="number"
              class="small-input"
            />

          </div>

          <div class="setting-row">

            <span>
              Woda (ml)
            </span>

            <input
              v-model="waterGoal"
              type="number"
              class="small-input"
            />

          </div>

        </div>

        <!-- WAGA -->

        <div class="card">

          <div class="card-title">
            Waga Docelowa
          </div>

          <div class="weight-row">

            <input
              v-model="targetWeight"
              type="number"
              class="weight-input"
            />

            <span class="kg">
              kg
            </span>

          </div>

        </div>

        <button
          class="save-button"
          @click="saveChanges"
        >
          Zapisz Zmiany
        </button>

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonContent } from '@ionic/vue';
import { useRouter } from 'vue-router';

import { userStore } from '@/store/userStore';

const router = useRouter();

const goals = [
  'Schudnąć',
  'Zbudować masę mięśniową',
  'Poprawić kondycję',
  'Utrzymać wagę'
];

const goal = ref(userStore.goal);

const caloriesGoal = ref(userStore.caloriesGoal);
const proteinGoal = ref(userStore.proteinGoal);
const waterGoal = ref(userStore.waterGoal);

const targetWeight = ref(userStore.targetWeight);

const saveChanges = () => {
  userStore.goal = goal.value;

  userStore.caloriesGoal = Number(caloriesGoal.value);
  userStore.proteinGoal = Number(proteinGoal.value);
  userStore.waterGoal = Number(waterGoal.value);

  userStore.targetWeight = Number(targetWeight.value);

  router.push('/profile');
};
</script>

<style scoped>
.goal-content {
  --background: #071633;
}

.container {
  padding: 24px 20px 120px;
}

.back-button {
  background: transparent;
  border: none;

  color: white;

  font-size: 24px;

  margin-top: 10px;
}

.title {
  color: white;

  text-align: center;

  font-size: 28px;
  font-weight: 700;

  margin-bottom: 25px;
}

.card {
  background: #162847;

  border-radius: 18px;

  padding: 18px;

  margin-bottom: 18px;
}

.card-title {
  color: white;

  font-size: 18px;
  font-weight: 700;

  margin-bottom: 16px;

  padding-bottom: 12px;

  border-bottom: 1px solid rgba(255,255,255,0.08);
}

/* CELE */

.goal-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.goal-card {
  height: 55px;

  border: none;
  border-radius: 12px;

  background: #22365f;

  color: white;

  padding: 0 16px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  font-size: 14px;

  transition: .2s;
}

.goal-card.selected {
  border: 2px solid #18d89f;
}

.arrow {
  color: #18d89f;
  font-size: 18px;
}

/* DIETA */

.setting-row {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 14px;
}

.setting-row:last-child {
  margin-bottom: 0;
}

.setting-row span {
  color: #8ea0bf;
  font-size: 14px;
}

.small-input {
  width: 90px;
  height: 42px;

  border: none;
  outline: none;

  border-radius: 10px;

  background: #324766;

  color: white;

  text-align: center;

  font-size: 15px;
}

/* WAGA */

.weight-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.weight-input {
  width: 120px;

  border: none;
  outline: none;

  background: transparent;

  color: white;

  font-size: 36px;
  font-weight: 700;
}

.kg {
  color: #8ea0bf;
  font-size: 18px;
}

/* SAVE */

.save-button {
  width: 100%;
  height: 58px;

  margin-top: 30px;

  border: none;
  border-radius: 16px;

  background: #18d89f;

  color: white;

  font-size: 16px;
  font-weight: 700;

  box-shadow: 0 8px 20px rgba(24,216,159,.25);
}
</style>