// src/components/Sidebar.jsx
export default function Sidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'plan', label: 'План', icon: '🏋️' },
    { id: 'nutrition', label: 'Питание', icon: '🍎' },
    { id: 'achievements', label: 'Достижения', icon: '🏆' },
  ]

  return (
    <div style={{
      width: '220px',
      backgroundColor: 'white',
      boxShadow: '2px 0 10px rgba(0,0,0,0.05)',
      padding: '24px 0',
    }}>
      <div style={{ padding: '0 24px', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#FF6B35' }}>Fitness Tracker</h2>
      </div>
      <nav>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              width: '100%',
              padding: '14px 24px',
              background: activeTab === tab.id ? 'rgba(255, 107, 53, 0.1)' : 'transparent',
              border: 'none',
              textAlign: 'left',
              fontSize: '16px',
              fontWeight: activeTab === tab.id ? '600' : 'normal',
              color: activeTab === tab.id ? '#FF6B35' : '#444',
              cursor: 'pointer',
            }}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  )
}