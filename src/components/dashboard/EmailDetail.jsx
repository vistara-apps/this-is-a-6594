import React, { useState } from 'react'
import { 
  Star, 
  Reply, 
  ReplyAll, 
  Forward, 
  Archive, 
  Trash2, 
  MoreHorizontal,
  Brain,
  Clock,
  User,
  Send,
  Paperclip
} from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function EmailDetail({ email }) {
  const { state, dispatch } = useAppContext()
  const [showReply, setShowReply] = useState(false)
  const [replyText, setReplyText] = useState('')
  const [showAISuggestions, setShowAISuggestions] = useState(false)

  const aiSuggestions = [
    "Thanks for the update! I'll review the proposal and get back to you by Friday.",
    "I appreciate you sharing this. Let me discuss with the team and provide feedback.",
    "This looks comprehensive. Could you clarify the timeline for implementation?"
  ]

  const handleReply = () => {
    if (!replyText.trim()) return

    // Simulate sending reply
    console.log('Sending reply:', replyText)
    setReplyText('')
    setShowReply(false)
    
    // You would integrate with email API here
    alert('Reply sent successfully!')
  }

  const handleAISuggestion = (suggestion) => {
    setReplyText(suggestion)
    setShowAISuggestions(false)
  }

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-textPrimary truncate">
            {email.subject}
          </h2>
          <div className="flex items-center gap-2">
            <button className="p-2 text-textSecondary hover:text-yellow-500 transition-colors">
              <Star className="w-5 h-5" />
            </button>
            <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
              <Archive className="w-5 h-5" />
            </button>
            <button className="p-2 text-textSecondary hover:text-red-500 transition-colors">
              <Trash2 className="w-5 h-5" />
            </button>
            <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-textSecondary">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-medium text-textPrimary">{email.senderName}</span>
              <span className="text-textSecondary ml-2">&lt;{email.sender}&gt;</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{formatTime(email.timestamp)}</span>
          </div>
        </div>

        {/* AI Summary */}
        {email.aiSummary && (
          <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Brain className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">AI Summary</span>
            </div>
            <p className="text-sm text-purple-600">{email.aiSummary}</p>
          </div>
        )}
      </div>

      {/* Email Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="prose max-w-none">
          <p className="text-textPrimary leading-relaxed whitespace-pre-wrap">
            {email.body}
          </p>
        </div>

        {/* AI Quick Actions */}
        {email.aiActions && email.aiActions.length > 0 && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-sm font-medium text-blue-700 mb-3">
              Suggested Actions
            </h3>
            <div className="flex flex-wrap gap-2">
              {email.aiActions.map((action, index) => (
                <button
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowReply(!showReply)}
            className="btn-primary flex items-center gap-2"
          >
            <Reply className="w-4 h-4" />
            Reply
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <ReplyAll className="w-4 h-4" />
            Reply All
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Forward className="w-4 h-4" />
            Forward
          </button>
          <button
            onClick={() => setShowAISuggestions(!showAISuggestions)}
            className="btn-secondary flex items-center gap-2 text-purple-600 border-purple-200 hover:bg-purple-50"
          >
            <Brain className="w-4 h-4" />
            AI Assist
          </button>
        </div>

        {/* AI Suggestions */}
        {showAISuggestions && (
          <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h3 className="text-sm font-medium text-purple-700 mb-3">
              AI-Generated Reply Suggestions
            </h3>
            <div className="space-y-2">
              {aiSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleAISuggestion(suggestion)}
                  className="w-full text-left p-3 bg-white border border-purple-200 rounded-lg text-sm hover:bg-purple-25 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Reply Box */}
        {showReply && (
          <div className="mt-4 border border-gray-200 rounded-lg">
            <div className="p-3 border-b border-gray-200 bg-gray-50">
              <span className="text-sm font-medium text-textPrimary">
                Reply to {email.senderName}
              </span>
            </div>
            <div className="p-3">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Write your reply..."
                className="w-full h-32 p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-2">
                  <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
                    <Paperclip className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowReply(false)}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleReply}
                    disabled={!replyText.trim()}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}