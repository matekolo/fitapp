<template>
  <ion-page>
    <ion-content class="dashboard-content">

      <div class="container">

        <div class="header">

          <div>
            <p class="date">
              Dziś, {{ formattedDate }}
            </p>

            <h1 class="greeting">
              Cześć, Michał! 👋
            </h1>
          </div>

          <img
            :src="avatar"
            class="avatar"
          />

        </div>

        <!-- KALORIE -->

        <div class="calories-card">

          <div>

            <p class="card-label">
              Zjedzone
            </p>

            <h2 class="calories">
              1450
              <span>/ 2500 kcal</span>
            </h2>

            <div class="macros">
              B: 85g
              T: 40g
              W: 120g
            </div>

          </div>

          <div class="circle">
            <div class="circle-inner">
              58%
            </div>
          </div>

        </div>

        <!-- STATYSTYKI -->

        <div class="stats-row">

          <div class="stat-card">

            <div class="stat-header">
              <img
                :src="waterIcon"
                class="stat-icon"
              />

              <span class="stat-title">
                Woda
              </span>
            </div>

            <h3>
              1.5 / 2.5 L
            </h3>

          </div>

          <div class="stat-card">

            <div class="stat-header">
              <img
                :src="statsIcon"
                class="stat-icon"
              />

              <span class="stat-title">
                Spalone
              </span>
            </div>

            <h3>
              340 kcal
            </h3>

          </div>

        </div>

        <!-- PLAN DNIA -->

        <div class="section-header">

          <h2>
            Dzisiejszy Plan
          </h2>

          <span>
            Zobacz wszystko
          </span>

        </div>

        <div class="plan-card">

          <div>

            <strong>
              Góra Ciała - Hipertrofia
            </strong>

            <p>
              45 min • Średnio zaaw.
            </p>

          </div>

          <button class="play-button">
            ▶
          </button>

        </div>

        <div class="meal-card">

          <div>

            <strong>
              Dodaj Obiad
            </strong>

            <p>
              Zostało: 1050 kcal
            </p>

          </div>

          <button class="plus-button">
            +
          </button>

        </div>

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';

import avatar from '@/assets/images/avatar.png';
import waterIcon from '@/assets/icons/water.ico';
import statsIcon from '@/assets/icons/stats.ico';

const today = new Date();

const formattedDate = today.toLocaleDateString('pl-PL', {
  day: 'numeric',
  month: 'long'
});
</script>

<style scoped>
.dashboard-content {
  --background: #071633;
}

.container {
  padding: 24px 20px 100px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-top: 20px;
}

.date {
  color: #8ea0bf;
  font-size: 12px;
}

.greeting {
  color: white;
  font-size: 28px;
  margin-top: 4px;
}

.avatar {
  width: 52px;
  height: 52px;

  border-radius: 50%;
  object-fit: cover;

  border: 2px solid #18d89f;
}

.calories-card {
  margin-top: 20px;

  background: #162847;

  border-radius: 20px;

  padding: 20px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-label {
  color: #8ea0bf;
}

.calories {
  color: white;
  font-size: 32px;
}

.calories span {
  color: #8ea0bf;
  font-size: 14px;
}

.macros {
  margin-top: 10px;
  color: #8ea0bf;
}

.circle {
  width: 90px;
  height: 90px;

  border-radius: 50%;

  background:
    conic-gradient(
      #18d89f 58%,
      #22365f 58%
    );

  display: flex;
  justify-content: center;
  align-items: center;
}

.circle-inner {
  width: 70px;
  height: 70px;

  border-radius: 50%;

  background: #162847;

  display: flex;
  justify-content: center;
  align-items: center;

  color: white;
  font-weight: 700;
}

.stats-row {
  display: flex;
  gap: 10px;

  margin-top: 15px;
}

.stat-card {
  flex: 1;

  background: #162847;

  border-radius: 16px;

  padding: 16px;
}

.stat-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-icon {
  width: 20px;
  height: 20px;

  object-fit: contain;
}

.stat-title {
  color: #8ea0bf;
  font-size: 12px;
}

.stat-card h3 {
  color: white;
  margin-top: 8px;
}

.section-header {
  margin-top: 25px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-header h2 {
  color: white;
  font-size: 22px;
}

.section-header span {
  color: #18d89f;
  font-size: 13px;
}

.plan-card,
.meal-card {
  margin-top: 12px;

  background: #162847;

  border-radius: 16px;

  padding: 16px;

  display: flex;
  justify-content: space-between;
  align-items: center;
}

.plan-card strong,
.meal-card strong {
  color: white;
}

.plan-card p,
.meal-card p {
  color: #8ea0bf;
  font-size: 13px;

  margin-top: 5px;
}

.play-button,
.plus-button {
  width: 42px;
  height: 42px;

  border: none;
  border-radius: 50%;

  background: #18d89f;

  color: white;

  font-size: 18px;
  font-weight: bold;
}
</style>