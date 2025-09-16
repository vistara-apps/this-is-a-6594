import React, { useState, useEffect } from 'react'
import { 
  Search, 
  Filter, 
  Plus, 
  Star, 
  Clock, 
  User,
  CheckCircle,
  AlertCircle,
  Brain,
  Zap
} from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import EmailList from './EmailList'
import EmailDetail from './EmailDetail'
import QuickActions from './QuickActions'

export default function InboxView() {
  const { state, dispatch } = useAppContext()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [showAIPanel, setShowAIPanel] = useState(false)

  // Mock email data
  useEffect(() => {
    const mockEmails = [
      {
        emailId: '1',
        threadId: 'thread-1',
        sender: 'sarah@company.com',
        senderName: 'Sarah Wilson',
        recipients: ['me@email.com'],
        subject: 'Q4 Marketing Campaign Review - Action Required',
        body: 'Hi there, I need your review on the Q4 marketing campaign proposal. The presentation is attached and I\'d love to get your feedback by Friday. This includes budget allocation, target demographics, and timeline. Please let me know if you have any questions.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        labels: ['work', 'urgent'],
        priority: 'urgent',
        isRead: false,
        assignedToUserId: null,
        aiSummary: 'Request for Q4 marketing campaign review with Friday deadline',
        aiActions: ['Schedule Review', 'Request Extension', 'Delegate Task']
      },
      {
        emailId: '2',
        threadId: 'thread-2',
        sender: 'notifications@github.com',
        senderName: 'GitHub',
        recipients: ['me@email.com'],
        subject: 'Pull request #1234 has been merged',
        body: 'Your pull request "Add new authentication feature" has been successfully merged into the main branch. The changes are now live in production.',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        labels: ['notifications', 'dev'],
        priority: 'low',
        isRead: true,
        assignedToUserId: null,
        aiSummary: 'GitHub notification about merged pull request',
        aiActions: ['Archive', 'Create Task', 'Share Update']
      },
      {
        emailId: '3',
        threadId: 'thread-3',
        sender: 'john.doe@client.com',
        senderName: 'John Doe',
        recipients: ['me@email.com'],
        subject: 'Invoice #2024-001 - Payment Due',
        body: 'Please find attached invoice #2024-001 for the consulting services provided last month. Payment is due within 30 days. If you have any questions about the charges, please don\'t hesitate to reach out.',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        labels: ['invoice', 'client'],
        priority: 'normal',
        isRead: false,
        assignedToUserId: null,
        aiSummary: 'Invoice payment request from client',
        aiActions: ['Process Payment', 'Request Details', 'Forward to Accounting']
      },
      {
        emailId: '4',
        threadId: 'thread-4',
        sender: 'team@design.com',
        senderName: 'Design Team',
        recipients: ['me@email.com', 'dev@company.com'],
        subject: 'New Design System Components Available',
        body: 'We\'ve updated our design system with new components including buttons, form elements, and navigation patterns. The documentation is available in Figma and includes implementation guidelines for developers.',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        labels: ['design', 'team'],
        priority: 'normal',
        isRead: true,
        assignedToUserId: null,
        aiSummary: 'Design system update with new components',
        aiActions: ['Review Components', 'Schedule Implementation', 'Share with Team']
      }
    ]

    dispatch({ type: 'SET_EMAILS', payload: mockEmails })
  }, [dispatch])

  const filteredEmails = state.emails.filter(email => {
    const matchesSearch = email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         email.body.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (selectedFilter === 'all') return matchesSearch
    if (selectedFilter === 'unread') return matchesSearch && !email.isRead
    if (selectedFilter === 'urgent') return matchesSearch && email.priority === 'urgent'
    if (selectedFilter === 'starred') return matchesSearch && email.labels.includes('starred')
    
    return matchesSearch
  })

  const priorityStats = {
    urgent: state.emails.filter(e => e.priority === 'urgent' && !e.isRead).length,
    normal: state.emails.filter(e => e.priority === 'normal' && !e.isRead).length,
    low: state.emails.filter(e => e.priority === 'low' && !e.isRead).length
  }

  return (
    <div className="flex h-full">
      {/* Email List Panel */}
      <div className="w-1/3 border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-textPrimary">Inbox</h1>
            <button
              onClick={() => setShowAIPanel(!showAIPanel)}
              className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
            >
              <Brain className="w-5 h-5" />
            </button>
          </div>

          {/* Priority Stats */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span className="text-sm font-medium text-red-700">Urgent</span>
              </div>
              <div className="text-xl font-bold text-red-600">{priorityStats.urgent}</div>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium text-yellow-700">Normal</span>
              </div>
              <div className="text-xl font-bold text-yellow-600">{priorityStats.normal}</div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium text-green-700">Low</span>
              </div>
              <div className="text-xl font-bold text-green-600">{priorityStats.low}</div>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search emails..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            {[
              { key: 'all', label: 'All', count: state.emails.length },
              { key: 'unread', label: 'Unread', count: state.emails.filter(e => !e.isRead).length },
              { key: 'urgent', label: 'Urgent', count: priorityStats.urgent },
              { key: 'starred', label: 'Starred', count: state.emails.filter(e => e.labels.includes('starred')).length }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedFilter(filter.key)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedFilter === filter.key
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </div>

        {/* Email List */}
        <div className="flex-1 overflow-y-auto">
          <EmailList emails={filteredEmails} />
        </div>
      </div>

      {/* Email Detail Panel */}
      <div className="flex-1 flex flex-col">
        {state.selectedEmail ? (
          <EmailDetail email={state.selectedEmail} />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <Mail className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-textSecondary mb-2">
                Select an email to view
              </h3>
              <p className="text-textSecondary">
                Choose an email from the list to see its content and take actions
              </p>
            </div>
          </div>
        )}
      </div>

      {/* AI Quick Actions Panel */}
      {showAIPanel && (
        <div className="w-80 border-l border-gray-200 bg-surface">
          <QuickActions />
        </div>
      )}
    </div>
  )
}