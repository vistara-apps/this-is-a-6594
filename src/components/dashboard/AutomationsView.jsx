import React, { useState } from 'react'
import { 
  Plus, 
  Play, 
  Pause, 
  Settings, 
  Trash2, 
  Zap,
  Mail,
  Tag,
  Forward,
  Archive
} from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function AutomationsView() {
  const { state, dispatch } = useAppContext()
  const [showCreateModal, setShowCreateModal] = useState(false)

  const mockAutomations = [
    {
      automationId: '1',
      name: 'Auto-tag Invoices',
      triggerType: 'sender',
      triggerCondition: 'contains "@accounting.com"',
      actionType: 'add_label',
      actionParameters: { label: 'invoice' },
      isEnabled: true,
      runsThisMonth: 23,
      createdAt: '2024-01-15'
    },
    {
      automationId: '2',
      name: 'Forward GitHub Notifications',
      triggerType: 'sender',
      triggerCondition: 'equals "notifications@github.com"',
      actionType: 'forward',
      actionParameters: { to: 'dev@company.com' },
      isEnabled: true,
      runsThisMonth: 156,
      createdAt: '2024-01-10'
    },
    {
      automationId: '3',
      name: 'Archive Marketing Emails',
      triggerType: 'subject',
      triggerCondition: 'contains "newsletter"',
      actionType: 'archive',
      actionParameters: {},
      isEnabled: false,
      runsThisMonth: 0,
      createdAt: '2024-01-05'
    }
  ]

  const toggleAutomation = (id) => {
    // Toggle automation enabled state
    console.log('Toggle automation:', id)
  }

  const getActionIcon = (actionType) => {
    switch (actionType) {
      case 'add_label': return <Tag className="w-4 h-4" />
      case 'forward': return <Forward className="w-4 h-4" />
      case 'archive': return <Archive className="w-4 h-4" />
      default: return <Mail className="w-4 h-4" />
    }
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary mb-2">Automations</h1>
          <p className="text-textSecondary">
            Set up rules to automatically process your emails
          </p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Create Automation
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Zap className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-textPrimary">
                {mockAutomations.filter(a => a.isEnabled).length}
              </h3>
              <p className="text-textSecondary">Active Rules</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Play className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-textPrimary">
                {mockAutomations.reduce((sum, a) => sum + a.runsThisMonth, 0)}
              </h3>
              <p className="text-textSecondary">Runs This Month</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Mail className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-textPrimary">1,247</h3>
              <p className="text-textSecondary">Emails Processed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Automations List */}
      <div className="card">
        <div className="space-y-4">
          {mockAutomations.map((automation) => (
            <div
              key={automation.automationId}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${
                  automation.isEnabled ? 'bg-green-100' : 'bg-gray-100'
                }`}>
                  {getActionIcon(automation.actionType)}
                </div>
                
                <div>
                  <h3 className="font-medium text-textPrimary">{automation.name}</h3>
                  <p className="text-sm text-textSecondary">
                    When {automation.triggerType} {automation.triggerCondition}
                  </p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-textSecondary">
                      {automation.runsThisMonth} runs this month
                    </span>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      automation.isEnabled 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {automation.isEnabled ? 'Active' : 'Paused'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleAutomation(automation.automationId)}
                  className={`p-2 rounded-lg transition-colors ${
                    automation.isEnabled
                      ? 'text-yellow-600 hover:bg-yellow-50'
                      : 'text-green-600 hover:bg-green-50'
                  }`}
                >
                  {automation.isEnabled ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
                <button className="p-2 text-textSecondary hover:text-textPrimary hover:bg-gray-100 rounded-lg transition-colors">
                  <Settings className="w-4 h-4" />
                </button>
                <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Automation Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowCreateModal(false)} />
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl p-6">
            <h2 className="text-xl font-bold text-textPrimary mb-6">Create New Automation</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Automation Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Auto-tag invoices"
                  className="input-field"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Trigger
                  </label>
                  <select className="input-field">
                    <option value="sender">Sender</option>
                    <option value="subject">Subject</option>
                    <option value="body">Body</option>
                    <option value="label">Label</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Condition
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., contains 'invoice'"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Action
                  </label>
                  <select className="input-field">
                    <option value="add_label">Add Label</option>
                    <option value="forward">Forward</option>
                    <option value="archive">Archive</option>
                    <option value="mark_read">Mark as Read</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Parameters
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., invoice"
                    className="input-field"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 mt-8">
              <button
                onClick={() => setShowCreateModal(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowCreateModal(false)
                  alert('Automation created successfully!')
                }}
                className="btn-primary"
              >
                Create Automation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}