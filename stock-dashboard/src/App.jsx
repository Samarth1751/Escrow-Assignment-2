import React, { useEffect, useState } from 'react'
import { Plus } from 'lucide-react';
import { Header } from './components/Header';
import {Login} from './components/Login'
import { SUPPORTED_STOCKS } from './data/stocks';
import { StockCard } from './components/StockCard';
import { SubscribeModal } from './components/SubscribeModal';
import {EmptyState} from './components/EmptyState'
const App = () => {
  const [darkMode,setDarkMode]=useState(true);
  const [currentUser,setCurrentUser]=useState(null);
  const [stockPrices,setStockPrices]=useState({});
  const [priceHistory,setPriceHistory] =useState({});
  const [showSubscribeModal,setShowSubscribeModal] =useState(false);


  useEffect(()=>{
    const initialPrices ={};
 const initialHistory = {};
    SUPPORTED_STOCKS.forEach(stock => {
      const basePrice = Math.random() * 500 + 100;
      initialPrices[stock] = basePrice;
      initialHistory[stock] = [basePrice];
    });
    setStockPrices(initialPrices);
    setPriceHistory(initialHistory);
  },[])


   useEffect(() => {
    if (!currentUser) return;

    const loadUserData = async () => {
      try {
        const result = await window.storage.get(`user:${currentUser.email}`);
        if (result) {
          const userData = JSON.parse(result.value);
          setCurrentUser(userData);
        }
      } catch (error) {
        console.log('No existing user data');
      }
    };

    loadUserData();
  }, [currentUser?.email]);


   // Save user data to storage
  useEffect(() => {
    if (!currentUser) return;

    const saveUserData = async () => {
      try {
        localStorage.setItem(
          `user:${currentUser.email}`,
          JSON.stringify(currentUser)
        );
      } catch (error) {
        console.error('Error saving user data:', error);
      }
    };

    saveUserData();
  }, [currentUser]);

  // Update stock prices every second
  useEffect(() => {
    const interval = setInterval(() => {
      setStockPrices(prev => {
        const updated = {};
        Object.keys(prev).forEach(stock => {
          const change = (Math.random() - 0.5) * 10;
          updated[stock] = Math.max(50, prev[stock] + change);
        });
        return updated;
      });

      setPriceHistory(prev => {
        const updated = {};
        Object.keys(prev).forEach(stock => {
          const history = [...prev[stock], stockPrices[stock]];
          updated[stock] = history.slice(-20);
        });
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [stockPrices]);


  const handleLogin = (email) => {
    setCurrentUser({ email, subscriptions: [] });
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleSubscribe = (ticker) => {
    if (currentUser && !currentUser.subscriptions.includes(ticker)) {
      setCurrentUser(prev => ({
        ...prev,
        subscriptions: [...prev.subscriptions, ticker]
      }));
      setShowSubscribeModal(false);
    }
  };




  const handleUnsubscribe = (ticker) => {
    if (currentUser) {
      setCurrentUser(prev => ({
        ...prev,
        subscriptions: prev.subscriptions.filter(t => t !== ticker)
      }));
    }
  };

  const getPriceChange = (ticker) => {
    const history = priceHistory[ticker] || [];
    if (history.length < 2) return 0;
    return history[history.length - 1] - history[history.length - 2];
  };

  const getChangePercent = (ticker) => {
    const history = priceHistory[ticker] || [];
    if (history.length < 2) return 0;
    const prev = history[history.length - 2];
    const current = history[history.length - 1];
    return ((current - prev) / prev) * 100;
  };

  if (!currentUser) {
    return (
      <Login
        onLogin={handleLogin} />
    );
  }


  return (
  <div style={{
      minHeight: '100vh',
      transition: 'background-color 0.2s',
      backgroundColor: darkMode ? '#111827' : '#f9fafb',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <Header 
        currentUser={currentUser}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onLogout={handleLogout}
      />

      <div style={{
        maxWidth: '80rem',
        margin: '0 auto',
        padding: '2rem 1.5rem'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: '600',
            color: darkMode ? 'white' : '#111827'
          }}>
            My Subscriptions
          </h2>
          <button
            onClick={() => setShowSubscribeModal(true)}
            style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#2563eb',
              color: 'white',
              borderRadius: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'background-color 0.2s',
              border: 'none',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#2563eb'}
          >
            <Plus size={18} />
            Subscribe to Stock
          </button>
        </div>

        {currentUser.subscriptions.length === 0 ? (
          <EmptyState darkMode={darkMode} />
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {currentUser.subscriptions.map(ticker => (
              <StockCard
                key={ticker}
                ticker={ticker}
                price={stockPrices[ticker] || 0}
                change={getPriceChange(ticker)}
                changePercent={getChangePercent(ticker)}
                onUnsubscribe={handleUnsubscribe}
                darkMode={darkMode}
              />
            ))}
          </div>
        )}
      </div>

      <SubscribeModal
        isOpen={showSubscribeModal}
        onClose={() => setShowSubscribeModal(false)}
        onSubscribe={handleSubscribe}
        subscribedStocks={currentUser.subscriptions}
        stockPrices={stockPrices}
        darkMode={darkMode}
      />
    </div>
  
  
  )
}

export default App
