// src/pages/RegisterPage.jsx
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Step1Personal from '../components/Step1Personal'
import Step2DietRestrictions from '../components/Step2DietRestrictions'
import Step3WorkoutRestrictions from '../components/Step3WorkoutRestrictions'
import Step4WorkoutPlan from '../components/Step4WorkoutPlan'

const STEPS = ['Личные данные', 'Питание', 'Тренировки', 'План']

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
      backgroundColor: '#FFF9F5',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '600px',
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        overflow: 'hidden',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #FF6B35, #2EC4B6)',
          padding: '24px',
          textAlign: 'center',
          color: 'white',
        }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700', margin: 0 }}>
            Создайте аккаунт
          </h1>
          <p style={{ opacity: 0.9, marginTop: '4px' }}>
            Начните свой путь к здоровью!
          </p>
        </div>

        <div style={{ padding: '24px 24px 0' }}>
          <div style={{
            height: '8px',
            backgroundColor: '#eee',
            borderRadius: '4px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${((currentStep + 1) / STEPS.length) * 100}%`,
              background: 'linear-gradient(135deg, #FF6B35, #2EC4B6)',
              transition: 'width 0.3s ease',
            }} />
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '8px',
            fontSize: '12px',
          }}>
            {STEPS.map((label, i) => (
              <span key={i} style={{
                fontWeight: '600',
                color: i <= currentStep ? '#FF6B35' : '#aaa',
              }}>
                {label}
              </span>
            ))}
          </div>
        </div>

        <div style={{ padding: '24px' }}>
          <Routes>
            <Route path="/" element={<Step1Personal setCurrentStep={setCurrentStep} />} />
            <Route path="diet" element={<Step2DietRestrictions setCurrentStep={setCurrentStep} />} />
            <Route path="workout-restrictions" element={<Step3WorkoutRestrictions setCurrentStep={setCurrentStep} />} />
            <Route path="plan" element={<Step4WorkoutPlan setCurrentStep={setCurrentStep} />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}