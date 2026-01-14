import { TrendingUp,TrendingDown,X } from "lucide-react";
// Stock Card Component
export const StockCard = ({ ticker, price, change, changePercent, onUnsubscribe, darkMode }) => {
  const isPositive = change >= 0;

  return (
   <div style={{
      borderRadius: '0.75rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      padding: '1.5rem',
      transition: 'all 0.2s',
      backgroundColor: darkMode ? '#1f2937' : 'white'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '1rem'
      }}>
        <div>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: darkMode ? 'white' : '#111827'
          }}>
            {ticker}
          </h3>
          <p style={{
            fontSize: '0.875rem',
            color: darkMode ? '#9ca3af' : '#4b5563'
          }}>
            Live Price
          </p>
        </div>
        <button
          onClick={() => onUnsubscribe(ticker)}
          style={{
            padding: '0.25rem',
            borderRadius: '0.5rem',
            backgroundColor: 'transparent',
            color: darkMode ? '#9ca3af' : '#4b5563',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = darkMode ? '#374151' : '#f3f4f6'}
          onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <div style={{
          fontSize: '1.875rem',
          fontWeight: 'bold',
          marginBottom: '0.5rem',
          color: darkMode ? 'white' : '#111827'
        }}>
          ${price.toFixed(2)}
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.875rem',
          fontWeight: '600',
          color: isPositive ? '#10b981' : '#ef4444'
        }}>
          {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          <span>
            {isPositive ? '+' : ''}{change.toFixed(2)} ({isPositive ? '+' : ''}{changePercent.toFixed(2)}%)
          </span>
        </div>
      </div>

      <div style={{
        paddingTop: '1rem',
        borderTop: darkMode ? '1px solid #374151' : '1px solid #e5e7eb'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.875rem'
        }}>
          <span style={{ color: darkMode ? '#9ca3af' : '#4b5563' }}>
            Updates every second
          </span>
          <span style={{
            fontWeight: '600',
            color: isPositive ? '#10b981' : '#ef4444'
          }}>
            {isPositive ? '↑' : '↓'}
          </span>
        </div>
      </div>
    </div>
  );
};