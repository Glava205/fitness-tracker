// src/components/Step1Personal.jsx
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { saveStep1 } from '../store/registrationSlice'

export default function Step1Personal({ setCurrentStep }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const saved = useSelector(state => state.registration.step1)

  const [formData, setFormData] = useState({
    name: '', age: '', gender: '', height: '', weight: '', goal:'', email: '', password: ''
  })

  useEffect(() => {
    if (saved) setFormData(saved)
  }, [saved])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(saveStep1(formData))
    setCurrentStep(1)
    navigate('/register/diet')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <input
        name="name"
        type="text"
        placeholder="Имя"
        required
        value={formData.name}
        onChange={handleChange}
        style={{
          padding: '12px 16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
        }}
      />
      <input
        name="age"
        type="number"
        placeholder="Возраст"
        min="10"
        max="120"
        required
        value={formData.age}
        onChange={handleChange}
        style={{
          padding: '12px 16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
        }}
      />
      <select
        name="gender"
        required
        value={formData.gender}
        onChange={handleChange}
        style={{
          padding: '12px 16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
        }}
      >
        <option value="">Пол</option>
        <option value="male">Мужской</option>
        <option value="female">Женский</option>
        <option value="other">Другой</option>
      </select>
      <input
        name="height"
        type="number"
        placeholder="Рост (см)"
        min="100"
        max="250"
        required
        value={formData.height}
        onChange={handleChange}
        style={{
          padding: '12px 16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
        }}
      />
      <input
        name="weight"
        type="number"
        placeholder="Вес (кг)"
        min="30"
        max="300"
        required
        value={formData.weight}
        onChange={handleChange}
        style={{
          padding: '12px 16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
        }}
      />
      <select
  name="goal"
  value={formData.goal || ''}
  onChange={handleChange}
  required
  style={{
    padding: '12px 16px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '16px',
  }}
>
  <option value="">Выберите цель</option>
  <option value="lose_weight">Похудение</option>
  <option value="gain_muscle">Набор мышечной массы</option>
  <option value="maintain">Поддержание формы</option>
  <option value="health">Общее здоровье</option>
</select>
      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        value={formData.email}
        onChange={handleChange}
        style={{
          padding: '12px 16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
        }}
      />
      <input
        name="password"
        type="password"
        placeholder="Пароль"
        minLength="6"
        required
        value={formData.password}
        onChange={handleChange}
        style={{
          padding: '12px 16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          fontSize: '16px',
        }}
      />

      <button
        type="submit"
        style={{
          padding: '14px',
          background: 'linear-gradient(135deg, #FF6B35, #FF8C5A)',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer',
          marginTop: '16px',
        }}
      >
        Далее: Питание
      </button>
    </form>
  )
}