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

          <div
            class="goal-value"
            @click="showGoals = !showGoals"
          >
            {{ goal }}
          </div>

          <div
            v-if="showGoals"
            class="goal-menu"
          >

            <div
              v-for="item in goals"
              :key="item"
              class="goal-option"
              @click="selectGoal(item)"
            >
              {{ item }}
            </div>

          </div>

        </div>

        <!-- DIETETYCZNE -->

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

const goal = ref(
  userStore.goal || 'Zbudować masę mięśniową'
);

const caloriesGoal = ref(userStore.caloriesGoal);
const proteinGoal = ref(userStore.proteinGoal);
const waterGoal = ref(userStore.waterGoal);
const targetWeight = ref(userStore.targetWeight);

const showGoals = ref(false);

const selectGoal = (newGoal: string) => {
  goal.value = newGoal;
  showGoals.value = false;
};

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

/* GOAL */

.goal-value {
  color: white;

  font-size: 18px;

  cursor: pointer;
}

.goal-menu {
  margin-top: 15px;

  background: #22365f;

  border-radius: 12px;

  overflow: hidden;
}

.goal-option {
  padding: 14px 16px;

  color: white;

  border-bottom: 1px solid rgba(255,255,255,0.08);
}

.goal-option:last-child {
  border-bottom: none;
}

.goal-option:active {
  background: #18d89f;
}

/* SETTINGS */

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

/* WEIGHT */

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

/* BUTTON */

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