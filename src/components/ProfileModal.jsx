// src/components/ProfileModal.jsx
import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { updateProfile } from '../store/userSlice'

export default function ProfileModal({ onClose }) {
  const dispatch = useDispatch()
  const profile = useSelector(state => state.user.profile)

  const [formData, setFormData] = useState(profile)

  useEffect(() => {
    setFormData(profile)
  }, [profile])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(updateProfile(formData))
    onClose()
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        padding: '24px',
        width: '400px',
        maxHeight: '80vh',
        overflowY: 'auto',
      }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px' }}>Редактировать профиль</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Имя" style={inputStyle} />
          <input name="age" type="number" value={formData.age} onChange={handleChange} placeholder="Возраст" style={inputStyle} />
          <input name="height" type="number" value={formData.height} onChange={handleChange} placeholder="Рост (см)" style={inputStyle} />
          <input name="weight" type="number" value={formData.weight} onChange={handleChange} placeholder="Вес (кг)" style={inputStyle} />
          <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email" style={inputStyle} />
         
<select
  name="goal"
  value={formData.goal || ''}
  onChange={handleChange}
  style={inputStyle}
>
  <option value="">Выберите цель</option>
  <option value="lose_weight">Похудение</option>
  <option value="gain_muscle">Набор мышечной массы</option>
  <option value="maintain">Поддержание формы</option>
  <option value="health">Общее здоровье</option>
</select>

          <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
            <button type="button" onClick={onClose} style={buttonOutlineStyle}>
              Отмена
            </button>
            <button type="submit" style={buttonPrimaryStyle}>
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const inputStyle = {
  padding: '10px 12px',
  border: '1px solid #ddd',
  borderRadius: '8px',
  fontSize: '16px',
}

const buttonPrimaryStyle = {
  padding: '10px 16px',
  backgroundColor: '#FF6B35',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '600',
  cursor: 'pointer',
}

const buttonOutlineStyle = {
  padding: '10px 16px',
  backgroundColor: 'white',
  color: '#666',
  border: '1px solid #ddd',
  borderRadius: '8px',
  cursor: 'pointer',
}