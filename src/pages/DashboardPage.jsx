// src/pages/DashboardPage.jsx
import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import PlanTab from '../components/PlanTab'
import NutritionTab from '../components/NutritionTab'
import AchievementsTab from '../components/AchievementsTab'
import ProfileModal from '../components/ProfileModal'

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('plan') // 'plan', 'nutrition', 'achievements'
  const [showProfile, setShowProfile] = useState(false)

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#FFF9F5' }}>
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content */}
      <div style={{ flex: 1, padding: '24px' }}>
        {/* Header with profile icon */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
          <button
            onClick={() => setShowProfile(true)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#FF6B35',
              color: 'white',
              border: 'none',
              fontSize: '16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            👤
          </button>
        </div>

        {/* Content */}
        {activeTab === 'plan' && <PlanTab />}
        {activeTab === 'nutrition' && <NutritionTab />}
        {activeTab === 'achievements' && <AchievementsTab />}
      </div>

      {/* Profile Modal */}
      {showProfile && (
        <ProfileModal onClose={() => setShowProfile(false)} />
      )}
    </div>
  )
}