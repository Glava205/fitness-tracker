// src/store/authSlice.js
import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: null,
    registrationData: {
      step1: null, // личные данные
      step2: null, // питание
      step3: null, // тренировки
      step4: null, // план
    },
    isLoading: false,
    error: null,
  },
  reducers: {
    // Сохранение шагов регистрации
    saveRegistrationStep1: (state, action) => {
      state.registrationData.step1 = action.payload
    },
    saveRegistrationStep2: (state, action) => {
      state.registrationData.step2 = action.payload
    },
    saveRegistrationStep3: (state, action) => {
      state.registrationData.step3 = action.payload
    },
    saveRegistrationStep4: (state, action) => {
      state.registrationData.step4 = action.payload
    },

    // Очистка после завершения
    completeRegistration: (state) => {
      state.user = state.registrationData.step1
      state.registrationData = {
        step1: null,
        step2: null,
        step3: null,
        step4: null,
      }
    },

    // Другие действия (логин, логаут и т.д.) — позже
  },
})

export const {
  saveRegistrationStep1,
  saveRegistrationStep2,
  saveRegistrationStep3,
  saveRegistrationStep4,
  completeRegistration,
} = authSlice.actions

export default authSlice.reducer