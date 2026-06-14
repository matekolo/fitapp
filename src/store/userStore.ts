import { reactive } from 'vue';

export const userStore = reactive({
  name: 'Użytkownik',

  goal: '',

  gender: '',
  age: 0,
  weight: 0,
  height: 0,

  activity: '',
  diet: '',

  caloriesGoal: 2500,
  proteinGoal: 150,
  targetWeight: 80,

  waterGoal: 2500,

  caloriesEaten: 0,
  caloriesBurned: 0,
  waterDrank: 0,
});