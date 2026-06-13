<template>
  <ion-page>
    <ion-content class="login-content">

      <div class="container">

        <img
          :src="logo"
          alt="FitPlanner"
          class="logo"
        />

        <h1 class="title">
          Witaj ponownie!
        </h1>

        <p class="subtitle">
          Zaloguj się, aby kontynuować
        </p>

        <div class="form">

          <label>Email</label>

          <input
            type="email"
            placeholder="twoj@email.pl"
            class="input"
          />

          <label>Hasło</label>

          <input
            type="password"
            placeholder="********"
            class="input"
          />

          <button
            class="forgot-password"
          >
            Nie pamiętasz hasła?
          </button>

          <button
            class="login-button"
            @click="login"
          >
            Zaloguj się
          </button>

        </div>

        <div class="divider">
          <span>lub</span>
        </div>

        <div class="social-buttons">

          <button class="social-button">
            Google
          </button>

          <button class="social-button">
            Apple
          </button>

        </div>

        <div class="register-link">
          Nie masz konta?

          <span @click="goToRegister">
            Zarejestruj się
          </span>
        </div>

      </div>

    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue';
import { useRouter } from 'vue-router';

import logo from '@/assets/images/logo.png';

const router = useRouter();

const login = () => {
  router.push('/goal');
};

const goToRegister = () => {
  router.push('/register');
};
</script>

<style scoped>
.login-content {
  --background: #071633;
}

.container {
  height: 100%;
  display: flex;
  flex-direction: column;

  padding: 32px 24px;
}

.logo {
  width: 90px;

  margin: 30px auto 20px;
}

.title {
  text-align: center;

  color: white;

  font-size: 30px;
  font-weight: 700;

  margin: 0;
}

.subtitle {
  text-align: center;

  color: #8ea0bf;

  margin-top: 10px;
  margin-bottom: 40px;
}

.form {
  display: flex;
  flex-direction: column;
}

label {
  color: white;

  margin-bottom: 8px;
  margin-top: 12px;

  font-size: 14px;
}

.input {
  height: 55px;

  border: none;
  outline: none;

  border-radius: 14px;

  padding: 0 18px;

  background: #0d1e42;

  color: white;

  font-size: 16px;
}

.input::placeholder {
  color: #7f91b5;
}

.forgot-password {
  margin-top: 12px;

  align-self: flex-end;

  border: none;
  background: transparent;

  color: #18d89f;

  cursor: pointer;
}

.login-button {
  height: 55px;

  margin-top: 24px;

  border: none;
  border-radius: 14px;

  background: #18d89f;

  color: white;

  font-size: 18px;
  font-weight: 600;
}

.divider {
  margin: 30px 0;

  text-align: center;

  color: #8ea0bf;
}

.social-buttons {
  display: flex;
  gap: 12px;
}

.social-button {
  flex: 1;

  height: 52px;

  border: 1px solid #22365f;
  border-radius: 14px;

  background: #0d1e42;

  color: white;
}

.register-link {
  margin-top: auto;

  text-align: center;

  color: #8ea0bf;
}

.register-link span {
  color: #18d89f;

  font-weight: 600;

  cursor: pointer;
}
</style>