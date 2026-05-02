import React from 'react';
import StockChart from './StockChart';
import './Dashboard.css';

const Dashboard = ({ selectedStock, marketTrends }) => {
  const copiedTrends = [...marketTrends];
  
  copiedTrends.sort((a, b) => {
    return b.changePercent - a.changePercent;
  });

  const topGainer = copiedTrends[0];
  const topLoser = copiedTrends[copiedTrends.length - 1];

  return (
    <div className="dashboard-container">
      <div className="market-overview">
        <div className="stat-card">
          <div className="stat-icon primary">
            <ActivityIcon />
          </div>
          <div className="stat-content">
            <span className="stat-label">Market Status</span>
            <span className="stat-value">Open</span>
          </div>
        </div>

        {topGainer && (
          <div className="stat-card">
            <div className="stat-icon success">
              <TrendingUpIcon />
            </div>
            <div className="stat-content">
              <span className="stat-label">Top Gainer ({topGainer.symbol})</span>
              <span className="stat-value success-text">+{topGainer.changePercent.toFixed(2)}%</span>
            </div>
          </div>
        )}

        {topLoser && (
          <div className="stat-card">
            <div className="stat-icon danger">
              <TrendingDownIcon />
            </div>
            <div className="stat-content">
              <span className="stat-label">Top Loser ({topLoser.symbol})</span>
              <span className="stat-value danger-text">{topLoser.changePercent.toFixed(2)}%</span>
            </div>
          </div>
        )}
      </div>

      <div className="main-chart-area">
        {selectedStock ? (
          <StockChart symbol={selectedStock.symbol} currentPrice={selectedStock.price} />
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><ActivityIcon large={true} /></div>
            <h3>Select a stock</h3>
            <p>Choose a stock from the left menu to view its chart.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const TrendingUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
    <polyline points="16 6 23 6 23 13"></polyline>
  </svg>
);

const TrendingDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
    <polyline points="16 18 23 18 23 11"></polyline>
  </svg>
);

const ActivityIcon = ({ large }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={large ? "48" : "24"} height={large ? "48" : "24"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
  </svg>
);

export default Dashboard;
