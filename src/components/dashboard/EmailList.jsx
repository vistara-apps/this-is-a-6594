import React from 'react'
import { 
  Star, 
  Clock, 
  AlertCircle, 
  CheckCircle,
  User,
  Paperclip
} from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function EmailList({ emails }) {
  const { state, dispatch } = useAppContext()

  const handleEmailSelect = (email) => {
    dispatch({ type: 'SET_SELECTED_EMAIL', payload: email })
    
    // Mark as read if not already
    if (!email.isRead) {
      const updatedEmail = { ...email, isRead: true }
      dispatch({ type: 'UPDATE_EMAIL', payload: updatedEmail })
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'urgent':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'normal':
        return <Clock className="w-4 h-4 text-yellow-500" />
      case 'low':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return null
    }
  }

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      return `${Math.floor(diffInHours * 60)}m ago`
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  if (emails.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-textSecondary">
        <div className="text-center">
          <Mail className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>No emails found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="divide-y divide-gray-200">
      {emails.map((email) => (
        <div
          key={email.emailId}
          onClick={() => handleEmailSelect(email)}
          className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
            state.selectedEmail?.emailId === email.emailId ? 'bg-blue-50 border-r-2 border-primary' : ''
          } ${!email.isRead ? 'bg-blue-25' : ''}`}
        >
          <div className="flex items-start gap-3">
            {/* Avatar */}
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-white" />
            </div>

            <div className="flex-1 min-w-0">
              {/* Header */}
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`font-medium truncate ${!email.isRead ? 'text-textPrimary' : 'text-textSecondary'}`}>
                    {email.senderName}
                  </span>
                  {getPriorityIcon(email.priority)}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-textSecondary">
                    {formatTime(email.timestamp)}
                  </span>
                  {email.labels.includes('starred') && (
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  )}
                </div>
              </div>

              {/* Subject */}
              <h3 className={`font-medium truncate mb-1 ${!email.isRead ? 'text-textPrimary' : 'text-textSecondary'}`}>
                {email.subject}
              </h3>

              {/* Preview */}
              <p className="text-sm text-textSecondary truncate mb-2">
                {email.body.substring(0, 120)}...
              </p>

              {/* Labels & AI Summary */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {email.labels.slice(0, 2).map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-textSecondary"
                    >
                      {label}
                    </span>
                  ))}
                  {email.aiSummary && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                      AI Summary
                    </span>
                  )}
                </div>
                
                {email.body.includes('attachment') && (
                  <Paperclip className="w-4 h-4 text-textSecondary" />
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}