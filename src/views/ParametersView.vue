<template>
  <ion-page>
    <ion-content class="parameters-content">

      <div class="container">

        <button
          class="back-button"
          @click="router.push('/goal')"
        >
          ←
        </button>

        <h1 class="title">
          Twoje parametry
        </h1>

        <div class="row">

          <div class="input-card">
            <label>Płeć</label>

            <select v-model="gender" class="input">
              <option>Mężczyzna</option>
              <option>Kobieta</option>
            </select>
          </div>

          <div class="input-card">
            <label>Wiek</label>

            <input
              v-model="age"
              type="number"
              class="input"
            />
          </div>

        </div>

        <div class="input-card">
          <label>Obecna waga (kg)</label>

          <input
            v-model="weight"
            type="number"
            class="input"
          />
        </div>

        <div class="input-card">
          <label>Wzrost (cm)</label>

          <input
            v-model="height"
            type="number"
            class="input"
          />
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

const gender = ref('Mężczyzna');
const age = ref(25);
const weight = ref(75);
const height = ref(180);

const goNext = () => {
  userStore.gender = gender.value;
  userStore.age = age.value;
  userStore.weight = weight.value;
  userStore.height = height.value;
  router.push('/diet-activity');
};
</script>

<style scoped>
.parameters-content {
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

.row {
  display: flex;
  gap: 12px;
}

.row .input-card {
  flex: 1;
}

.input-card {
  margin-bottom: 16px;
}

label {
  display: block;

  color: #8ea0bf;
  font-size: 12px;

  margin-bottom: 8px;
}

.input {
  width: 100%;
  height: 55px;

  border: none;
  outline: none;

  border-radius: 12px;

  padding: 0 14px;

  background: #162847;

  color: white;

  font-size: 15px;

  box-sizing: border-box;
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