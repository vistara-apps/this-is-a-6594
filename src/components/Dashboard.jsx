import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import Sidebar from './dashboard/Sidebar'
import InboxView from './dashboard/InboxView'
import AutomationsView from './dashboard/AutomationsView'
import TeamView from './dashboard/TeamView'
import AnalyticsView from './dashboard/AnalyticsView'
import SettingsView from './dashboard/SettingsView'

export default function Dashboard() {
  const { state } = useAppContext()

  return (
    <div className="flex h-screen bg-bg">
      <Sidebar />
      
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<InboxView />} />
          <Route path="/inbox" element={<InboxView />} />
          <Route path="/automations" element={<AutomationsView />} />
          <Route path="/team" element={<TeamView />} />
          <Route path="/analytics" element={<AnalyticsView />} />
          <Route path="/settings" element={<SettingsView />} />
        </Routes>
      </main>
    </div>
  )
}