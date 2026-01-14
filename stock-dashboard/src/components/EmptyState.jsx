import React from 'react'
import { Moon, Sun, TrendingUp, TrendingDown, Plus, X, LogOut } from 'lucide-react';
export  const EmptyState = ({darkMode}) => {
  return (
   <div style={{
      textAlign: 'center',
      padding: '4rem 0',
      borderRadius: '0.75rem',
      backgroundColor: darkMode ? '#1f2937' : 'white'
    }}>
      <p style={{
        fontSize: '1.125rem',
        color: darkMode ? '#9ca3af' : '#4b5563'
      }}>
        No subscriptions yet. Click "Subscribe to Stock" to get started!
      </p>
    </div>
  )
}

export default EmptyState
