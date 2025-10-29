// src/components/NutritionTab.jsx
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addFoodEntry, removeFoodEntry } from '../store/userSlice'

export default function NutritionTab() {
  const dispatch = useDispatch()
  const { nutritionLog } = useSelector(state => state.user)

  const [form, setForm] = useState({ food: '', calories: '', protein: '', fat: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.food || !form.calories) return
    dispatch(addFoodEntry({
      food: form.food,
      calories: Number(form.calories),
      protein: Number(form.protein) || 0,
      fat: Number(form.fat) || 0,
    }))
    setForm({ food: '', calories: '', protein: '', fat: '' })
  }

  // Считаем итоги за сегодня
  const today = new Date().toISOString().split('T')[0]
  const todayEntries = nutritionLog.filter(item => item.date === today)
  const total = todayEntries.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      protein: acc.protein + item.protein,
      fat: acc.fat + item.fat,
    }),
    { calories: 0, protein: 0, fat: 0 }
  )

  return (
    <div>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '24px' }}>Питание</h2>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
        <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '12px', textAlign: 'center', flex: 1 }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Калории</div>
          <div style={{ fontSize: '20px', fontWeight: '700' }}>{total.calories}</div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '12px', textAlign: 'center', flex: 1 }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Белки</div>
          <div style={{ fontSize: '20px', fontWeight: '700' }}>{total.protein}г</div>
        </div>
        <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '12px', textAlign: 'center', flex: 1 }}>
          <div style={{ fontSize: '12px', color: '#666' }}>Жиры</div>
          <div style={{ fontSize: '20px', fontWeight: '700' }}>{total.fat}г</div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '24px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <input
          value={form.food}
          onChange={e => setForm({ ...form, food: e.target.value })}
          placeholder="Еда"
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd', flex: 2, minWidth: '120px' }}
        />
        <input
          type="number"
          value={form.calories}
          onChange={e => setForm({ ...form, calories: e.target.value })}
          placeholder="Ккал"
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd', flex: 1, minWidth: '80px' }}
        />
        <input
          type="number"
          value={form.protein}
          onChange={e => setForm({ ...form, protein: e.target.value })}
          placeholder="Белки"
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd', flex: 1, minWidth: '80px' }}
        />
        <input
          type="number"
          value={form.fat}
          onChange={e => setForm({ ...form, fat: e.target.value })}
          placeholder="Жиры"
          style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ddd', flex: 1, minWidth: '80px' }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 16px',
            backgroundColor: '#FF6B35',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600',
          }}
        >
          Добавить
        </button>
      </form>

      {/* Log */}
      <div>
        <h3 style={{ marginBottom: '12px', fontWeight: '600' }}>Сегодня:</h3>
        {todayEntries.length === 0 ? (
          <p style={{ color: '#888' }}>Нет записей</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {todayEntries.map(item => (
              <li key={item.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid #eee',
              }}>
                <span>{item.food}</span>
                <span>{item.calories} ккал</span>
                <button
                  onClick={() => dispatch(removeFoodEntry(item.id))}
                  style={{ color: '#FF6B35', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}