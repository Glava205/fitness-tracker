// src/store/registrationSlice.js
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  step1: null,
  step2: null,
  step3: null,
  step4: null,
}

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    saveStep1: (state, action) => { state.step1 = action.payload },
    saveStep2: (state, action) => { state.step2 = action.payload },
    saveStep3: (state, action) => { state.step3 = action.payload },
    saveStep4: (state, action) => { state.step4 = action.payload },
    saveGoal: (state, action) => {
      if (state.step1) {
        state.step1.goal = action.payload
      }
    },
    resetRegistration: () => initialState,
  },
})

export const {
  saveStep1, saveStep2, saveStep3, saveStep4, resetRegistration, saveGoal
} = registrationSlice.actions

export default registrationSlice.reducer