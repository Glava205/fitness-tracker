// src/components/Step4WorkoutPlan.jsx
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { saveStep4, resetRegistration } from '../store/registrationSlice'

export default function Step4WorkoutPlan({ setCurrentStep }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const registration = useSelector(state => state.registration)
  const saved = registration.step4

  const [workoutsPerWeek, setWorkoutsPerWeek] = useState(3)
  const [location, setLocation] = useState('home_no_equipment')

  useEffect(() => {
    if (saved) {
      setWorkoutsPerWeek(saved.workoutsPerWeek)
      setLocation(saved.location)
    }
  }, [saved])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const step4Data = { workoutsPerWeek: Number(workoutsPerWeek), location }
    dispatch(saveStep4(step4Data))

    const fullData = {
      ...registration.step1,
      dietRestrictions: registration.step2,
      workoutRestrictions: registration.step3,
      workoutPlan: step4Data,
    }

    console.log('Отправка данных на бэкенд:', fullData)
    alert('✅ Регистрация завершена! (данные в консоли)')
    dispatch(resetRegistration())
    navigate('/')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#333', margin: 0 }}>
        Ваш тренировочный план
      </h2>

      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#444' }}>
          Тренировок в неделю
        </label>
        <select
          value={workoutsPerWeek}
          onChange={(e) => setWorkoutsPerWeek(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '16px',
          }}
        >
          {[1,2,3,4,5,6,7].map(n => (
            <option key={n} value={n}>{n} тренировок</option>
          ))}
        </select>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#444' }}>
          Где тренироваться?
        </label>
        {[
          { value: 'gym', label: 'В зале' },
          { value: 'home_with_equipment', label: 'Дома с инвентарём' },
          { value: 'home_no_equipment', label: 'Дома без инвентаря' },
        ].map(opt => (
          <label key={opt.value} style={{
            display: 'block',
            margin: '8px 0',
            fontWeight: '500',
            cursor: 'pointer',
          }}>
            <input
              type="radio"
              name="location"
              value={opt.value}
              checked={location === opt.value}
              onChange={(e) => setLocation(e.target.value)}
              style={{ marginRight: '8px' }}
            />
            {opt.label}
          </label>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
        <button
          type="button"
          onClick={() => {
            setCurrentStep(2)
            navigate('/register/workout-restrictions')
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
            background: 'linear-gradient(135deg, #2EC4B6, #FF6B35)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '600',
            cursor: 'pointer',
          }}
        >
          Завершить регистрацию
        </button>
      </div>
    </form>
  )
}