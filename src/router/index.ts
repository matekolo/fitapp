import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

import SplashView from '../views/SplashView.vue';
import LoginView from '../views/LoginView.vue';
//import RegisterView from '../views/RegisterView.vue';

import GoalView from '../views/GoalView.vue';
import GoalEditView from '../views/GoalEditView.vue';
import ParametersView from '../views/ParametersView.vue';
import DietActivityView from '../views/DietActivityView.vue';

import DashboardView from '../views/DashboardView.vue';
//import TrainingView from '../views/TrainingView.vue';
//import TrainingDetailsView from '../views/TrainingDetailsView.vue';
import ProfileView from '../views/ProfileView.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/splash',
  },

  {
    path: '/splash',
    name: 'Splash',
    component: SplashView,
  },

  {
    path: '/login',
    name: 'Login',
    component: LoginView,
  },

  // {
  //   path: '/register',
  //   name: 'Register',
  //   component: RegisterView,
  // },

   {
     path: '/goal',
     name: 'Goal',
     component: GoalView,
   },

   {
     path: '/goal-edit',
     name: 'GoalEdit',
     component: GoalEditView,
   },

  {
     path: '/parameters',
     name: 'Parameters',
     component: ParametersView,
   },

   {
     path: '/diet-activity',
     name: 'DietActivity',
     component: DietActivityView,
   },

   {
     path: '/dashboard',
     name: 'Dashboard',
     component: DashboardView,
   },

  // {
  //   path: '/training',
  //   name: 'Training',
  //   component: TrainingView,
  // },

  // {
  //   path: '/training-details',
  //   name: 'TrainingDetails',
  //   component: TrainingDetailsView,
  // },

  {
    path: '/profile',
     name: 'Profile',
     component: ProfileView,
   },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;