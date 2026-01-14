import { SUPPORTED_STOCKS } from "../data/stocks";
import {  X } from 'lucide-react';
export  const SubscribeModal = ({ 
  isOpen, 
  onClose, 
  onSubscribe, 
  subscribedStocks, 
  stockPrices, 
  darkMode 
}) => {
  if (!isOpen) return null;

  return (
   <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      zIndex: 50
    }}>
      <div style={{
        maxWidth: '28rem',
        width: '100%',
        borderRadius: '0.75rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        padding: '1.5rem',
        backgroundColor: darkMode ? '#1f2937' : 'white'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: darkMode ? 'white' : '#111827'
          }}>
            Subscribe to Stock
          </h3>
          <button
            onClick={onClose}
            style={{
              padding: '0.5rem',
              borderRadius: '0.5rem',
              backgroundColor: 'transparent',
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
            <X size={20} style={{ color: darkMode ? '#9ca3af' : '#4b5563' }} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {SUPPORTED_STOCKS.map(ticker => {
            const isSubscribed = subscribedStocks.includes(ticker);
            const price = stockPrices[ticker] || 0;

            return (
              <button
                key={ticker}
                onClick={() => !isSubscribed && onSubscribe(ticker)}
                disabled={isSubscribed}
                style={{
                  width: '100%',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  transition: 'all 0.2s',
                  textAlign: 'left',
                  backgroundColor: isSubscribed 
                    ? (darkMode ? '#374151' : '#f3f4f6')
                    : (darkMode ? '#374151' : '#f9fafb'),
                  cursor: isSubscribed ? 'not-allowed' : 'pointer',
                  opacity: isSubscribed ? 0.5 : 1,
                  border: 'none'
                }}
                onMouseEnter={(e) => !isSubscribed && (e.target.style.backgroundColor = darkMode ? '#4b5563' : '#f3f4f6')}
                onMouseLeave={(e) => !isSubscribed && (e.target.style.backgroundColor = darkMode ? '#374151' : '#f9fafb')}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{
                      fontWeight: 'bold',
                      color: darkMode ? 'white' : '#111827'
                    }}>
                      {ticker}
                    </div>
                    <div style={{
                      fontSize: '0.875rem',
                      color: darkMode ? '#9ca3af' : '#4b5563'
                    }}>
                      ${price.toFixed(2)}
                    </div>
                  </div>
                  {isSubscribed && (
                    <span style={{
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: darkMode ? '#9ca3af' : '#4b5563'
                    }}>
                      Subscribed
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
