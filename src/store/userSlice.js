// src/store/userSlice.js
import { createSlice } from '@reduxjs/toolkit'

const today = new Date().toISOString().split('T')[0]

const initialState = {
  // Данные из регистрации
  profile: {
    name: 'Анна',
    age: 28,
    gender: 'female',
    height: 165,
    weight: 60,
    email: 'anna@example.com',
  },

  // План тренировок
  weeklyPlan: {
    [today]: { completed: false, exercises: ['Приседания', 'Отжимания'] },
    // можно генерировать 7 дней
  },

  // Питание
  nutritionLog: [
    { id: 1, food: 'Овсянка', calories: 300, protein: 10, fat: 5, date: today },
  ],

  // Достижения
  achievements: {
    unlocked: ['first_workout', '7_days_streak'],
    progress: {
      'lose_5kg': 60, // %
      '100_workouts': 23,
    },
  },
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload }
    },
    toggleWorkoutDay: (state, action) => {
      const { date } = action.payload
      if (state.weeklyPlan[date]) {
        state.weeklyPlan[date].completed = !state.weeklyPlan[date].completed
      } else {
        state.weeklyPlan[date] = { completed: true, exercises: [] }
      }
    },
    addFoodEntry: (state, action) => {
      const newEntry = { id: Date.now(), date: today, ...action.payload }
      state.nutritionLog.push(newEntry)
    },
    removeFoodEntry: (state, action) => {
      state.nutritionLog = state.nutritionLog.filter(item => item.id !== action.payload)
    },
  },
})

export const {
  updateProfile,
  toggleWorkoutDay,
  addFoodEntry,
  removeFoodEntry,
} = userSlice.actions

export default userSlice.reducer