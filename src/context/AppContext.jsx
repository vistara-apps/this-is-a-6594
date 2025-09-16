import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: null,
  emails: [],
  automations: [],
  sharedInboxes: [],
  currentView: 'inbox',
  selectedEmail: null,
  aiSuggestions: [],
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload }
    case 'SET_EMAILS':
      return { ...state, emails: action.payload }
    case 'ADD_EMAIL':
      return { ...state, emails: [action.payload, ...state.emails] }
    case 'UPDATE_EMAIL':
      return {
        ...state,
        emails: state.emails.map(email =>
          email.emailId === action.payload.emailId ? action.payload : email
        )
      }
    case 'SET_AUTOMATIONS':
      return { ...state, automations: action.payload }
    case 'ADD_AUTOMATION':
      return { ...state, automations: [...state.automations, action.payload] }
    case 'SET_CURRENT_VIEW':
      return { ...state, currentView: action.payload }
    case 'SET_SELECTED_EMAIL':
      return { ...state, selectedEmail: action.payload }
    case 'SET_AI_SUGGESTIONS':
      return { ...state, aiSuggestions: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}