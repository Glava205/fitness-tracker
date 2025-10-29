// src/components/AchievementsTab.jsx
import { useSelector } from 'react-redux'

export default function AchievementsTab() {
  const { achievements } = useSelector(state => state.user)

  const allAchievements = [
    { id: 'first_workout', name: 'Первая тренировка', description: 'Завершите первую тренировку' },
    { id: '7_days_streak', name: '7 дней подряд', description: 'Тренируйтесь 7 дней без перерыва' },
    { id: 'lose_5kg', name: 'Минус 5 кг', description: 'Сбросьте 5 килограммов' },
    { id: '100_workouts', name: '100 тренировок', description: 'Достигните 100 тренировок' },
  ]

  const unlocked = allAchievements.filter(a => achievements.unlocked.includes(a.id))
  const inProgress = allAchievements
    .filter(a => !achievements.unlocked.includes(a.id) && achievements.progress[a.id])
    .sort((a, b) => achievements.progress[b.id] - achievements.progress[a.id])
    .slice(0, 2)

  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Достижения</h2>

      {/* Unlocked */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontWeight: '600', marginBottom: '12px' }}>Достигнуто:</h3>
        {unlocked.length === 0 ? (
          <p>Нет достижений</p>
        ) : (
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {unlocked.map(a => (
              <div key={a.id} style={{
                backgroundColor: '#e6f4ea',
                border: '1px solid #4CAF50',
                borderRadius: '8px',
                padding: '12px',
                minWidth: '160px',
              }}>
                <div>🏆 {a.name}</div>
                <div style={{ fontSize: '12px', color: '#444' }}>{a.description}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* In progress */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontWeight: '600', marginBottom: '12px' }}>В процессе:</h3>
        {inProgress.length === 0 ? (
          <p>Нет активных целей</p>
        ) : (
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {inProgress.map(a => {
              const progress = achievements.progress[a.id] || 0
              return (
                <div key={a.id} style={{
                  backgroundColor: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  padding: '12px',
                  minWidth: '160px',
                }}>
                  <div>{a.name}</div>
                  <div style={{ fontSize: '12px', color: '#666', marginBottom: '6px' }}>{a.description}</div>
                  <div style={{ fontSize: '12px', color: '#FF6B35' }}>{progress}%</div>
                  <div style={{
                    height: '6px',
                    backgroundColor: '#eee',
                    borderRadius: '3px',
                    overflow: 'hidden',
                    marginTop: '4px',
                  }}>
                    <div style={{
                      height: '100%',
                      width: `${progress}%`,
                      backgroundColor: '#FF6B35',
                    }} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* All achievements button */}
      <button
        style={{
          padding: '10px 20px',
          backgroundColor: '#2EC4B6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontWeight: '600',
          cursor: 'pointer',
        }}
      >
        Все достижения
      </button>
    </div>
  )
}