// src/store/store.js
import { configureStore } from '@reduxjs/toolkit'
import registrationReducer from './registrationSlice'
import userReducer from './userSlice'

export const store = configureStore({
  reducer: {
    registration: registrationReducer,
    user: userReducer,
  },
})