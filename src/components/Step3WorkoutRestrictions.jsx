// src/components/Step3WorkoutRestrictions.jsx
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { saveStep3 } from '../store/registrationSlice'

export default function Step3WorkoutRestrictions({ setCurrentStep }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const saved = useSelector(state => state.registration.step3)

  const [restrictions, setRestrictions] = useState('')

  useEffect(() => {
    if (saved) setRestrictions(saved)
  }, [saved])

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(saveStep3(restrictions))
    setCurrentStep(3)
    navigate('/register/plan')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#333', margin: 0 }}>
        Противопоказания по тренировкам
      </h2>
      <p style={{ color: '#666', fontSize: '14px' }}>
        Укажите травмы, хронические боли или ограничения по нагрузке
      </p>
      <textarea
        value={restrictions}
        onChange={(e) => setRestrictions(e.target.value)}
        placeholder="Например: межпозвоночная грыжа..."
        rows="4"
        style={{
          padding: '12px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
          resize: 'vertical',
          width: '100%',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
        <button
          type="button"
          onClick={() => {
            setCurrentStep(1)
            navigate('/register/diet')
          }}
          style={{
            background: 'none',
            border: 'none',
            color: '#666',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Назад
        </button>
        <button
          type="submit"
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #FF6B35, #FF8C5A)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Далее: План
        </button>
      </div>
    </form>
  )
}