import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { 
  Mail, 
  Inbox, 
  Zap, 
  Users, 
  BarChart3, 
  Settings, 
  Star,
  Archive,
  Trash2,
  Send
} from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { state, dispatch } = useAppContext()

  const navigationItems = [
    { icon: Inbox, label: 'Inbox', path: '/dashboard/inbox', count: 24 },
    { icon: Star, label: 'Priority', path: '/dashboard/priority', count: 3 },
    { icon: Send, label: 'Sent', path: '/dashboard/sent' },
    { icon: Archive, label: 'Archive', path: '/dashboard/archive' },
    { icon: Trash2, label: 'Trash', path: '/dashboard/trash' },
  ]

  const menuItems = [
    { icon: Zap, label: 'Automations', path: '/dashboard/automations' },
    { icon: Users, label: 'Team', path: '/dashboard/team' },
    { icon: BarChart3, label: 'Analytics', path: '/dashboard/analytics' },
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ]

  const handleNavigation = (path) => {
    navigate(path)
    dispatch({ type: 'SET_CURRENT_VIEW', payload: path.split('/').pop() })
  }

  return (
    <div className="w-64 bg-surface border-r border-gray-200 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Mail className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold text-textPrimary">FlowMail Pro</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        <div className="mb-6">
          <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wide mb-3">
            Mail
          </h3>
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-textSecondary hover:bg-gray-100 hover:text-textPrimary'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.count && (
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    isActive ? 'bg-white/20' : 'bg-gray-200 text-textSecondary'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div>
          <h3 className="text-xs font-semibold text-textSecondary uppercase tracking-wide mb-3">
            Tools
          </h3>
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <button
                key={item.path}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-textSecondary hover:bg-gray-100 hover:text-textPrimary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Upgrade CTA */}
      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-4 text-white">
          <h3 className="font-semibold mb-1">Upgrade to Pro</h3>
          <p className="text-sm text-white/80 mb-3">
            Unlock advanced AI features and unlimited automations
          </p>
          <button className="w-full bg-white text-primary px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  )
}