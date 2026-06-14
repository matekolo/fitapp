<template>
  <ion-page>
    <ion-content class="goal-content">

      <div class="container">

        <h1 class="title">
          Jaki jest Twój główny cel?
        </h1>

        <p class="subtitle">
          Pomożemy Ci dostosować plan pod Twoje ambicje.
        </p>

        <div class="goals">

          <button
            v-for="goal in goals"
            :key="goal"
            class="goal-card"
            :class="{ selected: selectedGoal === goal }"
            @click="selectedGoal = goal"
          >
            <span>{{ goal }}</span>

            <span class="arrow">→</span>
          </button>

        </div>

        <div class="footer">

          <div class="progress-line"></div>

          <button
            class="next-button"
            @click="goNext"
          >
            Dalej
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

const goals = [
  'Schudnąć',
  'Zbudować masę mięśniową',
  'Poprawić kondycję',
  'Utrzymać wagę'
];

const selectedGoal = ref('');

const goNext = () => {
  userStore.goal = selectedGoal.value;
  router.push('/parameters');
};
</script>

<style scoped>
.goal-content {
  --background: #071633;
}

.container {
  height: 100%;
  padding: 32px 20px;

  display: flex;
  flex-direction: column;
}

.title {
  color: white;

  font-size: 34px;
  font-weight: 700;

  margin-top: 40px;
  margin-bottom: 10px;

  line-height: 1.2;
}

.subtitle {
  color: #8ea0bf;

  font-size: 15px;

  margin-bottom: 35px;
}

.goals {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.goal-card {
  height: 62px;

  border: none;
  border-radius: 14px;

  background: #162847;

  color: white;

  padding: 0 20px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  font-size: 15px;

  transition: .2s;
}

.goal-card.selected {
  border: 2px solid #18d89f;
}

.arrow {
  color: #18d89f;
  font-size: 18px;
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

  border-radius: 10px;
}

.next-button {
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