import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Watchlist from './components/Watchlist';
import Dashboard from './components/Dashboard';
import { fetchMarketTrends } from './services/api';
import './App.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [marketTrends, setMarketTrends] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    const loadData = async () => {
      try {
        const trends = await fetchMarketTrends();
        setMarketTrends(trends);
        
        if (trends.length > 0) {
          setSelectedStock(trends[0]);
        }
      } catch (error) {
        console.error("Oops! Failed to load data", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
    
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode === true) {
      setIsDarkMode(false);
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      setIsDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  const handleSelectStock = (stock) => {
    setSelectedStock(stock);
  };

  return (
    <div className="app-container">
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      
      <main className="main-content">
        {isLoading ? (
          <div className="app-loading">
            <div className="spinner"></div>
            <h2>Getting Stock Data...</h2>
          </div>
        ) : (
          <div className="dashboard-layout">
            <aside className="sidebar">
              <Watchlist 
                stocks={marketTrends} 
                onSelectStock={handleSelectStock}
                selectedSymbol={selectedStock ? selectedStock.symbol : null}
              />
            </aside>
            <section className="main-view">
              <Dashboard 
                selectedStock={selectedStock} 
                marketTrends={marketTrends}
              />
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
