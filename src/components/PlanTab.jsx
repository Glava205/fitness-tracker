// src/components/PlanTab.jsx
import { useSelector, useDispatch } from 'react-redux'
import { toggleWorkoutDay } from '../store/userSlice'

export default function PlanTab() {
  const dispatch = useDispatch()
  const { weeklyPlan } = useSelector(state => state.user)

  // Генерируем дни текущей недели
  const getWeekDays = () => {
  const days = []
  const today = new Date()
  // Найдём понедельник текущей недели
  const startOfWeek = new Date(today)
  const day = startOfWeek.getDay() // 0 = воскресенье, 1 = понедельник, ...
  const diff = day === 0 ? -6 : 1 - day // если воскресенье → сдвиг на -6, иначе до понедельника
  startOfWeek.setDate(today.getDate() + diff)

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + i)
    const iso = date.toISOString().split('T')[0]
    const dayName = date.toLocaleDateString('ru-RU', { weekday: 'short' })
    days.push({ iso, dayName })
  }
  return days
}
  const weekDays = getWeekDays()
  const completedCount = weekDays.filter(d => weeklyPlan[d.iso]?.completed).length
  const totalProgress = Math.round((completedCount / 7) * 100)

  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>План тренировок</h2>

      {/* Weekly progress */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span>Прогресс недели</span>
          <span>{totalProgress}%</span>
        </div>
        <div style={{
          height: '10px',
          backgroundColor: '#eee',
          borderRadius: '5px',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${totalProgress}%`,
            backgroundColor: '#FF6B35',
          }} />
        </div>
      </div>

      {/* Days */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
        {weekDays.map(day => {
          const isCompleted = weeklyPlan[day.iso]?.completed
          return (
            <button
              key={day.iso}
              onClick={() => dispatch(toggleWorkoutDay({ date: day.iso }))}
              style={{
                padding: '12px 4px',
                borderRadius: '8px',
                border: '1px solid #ddd',
                backgroundColor: isCompleted ? '#e6f4ea' : 'white',
                color: isCompleted ? '#2E7D32' : '#333',
                fontWeight: '500',
                cursor: 'pointer',
                fontSize: '14px',
              }}
            >
              <div>{day.dayName}</div>
              <div style={{ fontSize: '12px', marginTop: '4px' }}>
                {isCompleted ? '✅' : '—'}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}