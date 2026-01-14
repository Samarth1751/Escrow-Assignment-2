import {Sun,Moon,LogOut} from "lucide-react"
export const Header = ({ currentUser, darkMode, setDarkMode, onLogout }) => {
  return (
    <div style={{
      borderBottom: darkMode ? '1px solid #374151' : '1px solid #e5e7eb',
      backgroundColor: darkMode ? '#1f2937' : 'white'
    }}>
      <div style={{
        maxWidth: '80rem',
        margin: '0 auto',
        padding: '1rem 1.5rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h1 style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: darkMode ? 'white' : '#111827'
            }}>
              Stock Broker Dashboard
            </h1>
            <p style={{
              fontSize: '0.875rem',
              color: darkMode ? '#9ca3af' : '#4b5563'
            }}>
              {currentUser.email}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                padding: '0.5rem',
                borderRadius: '0.5rem',
                backgroundColor: darkMode ? '#374151' : '#e5e7eb',
                color: darkMode ? '#fbbf24' : '#374151',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={onLogout}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '0.5rem',
                backgroundColor: darkMode ? '#374151' : '#e5e7eb',
                color: darkMode ? '#d1d5db' : '#374151',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = darkMode ? '#4b5563' : '#d1d5db'}
              onMouseLeave={(e) => e.target.style.backgroundColor = darkMode ? '#374151' : '#e5e7eb'}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
