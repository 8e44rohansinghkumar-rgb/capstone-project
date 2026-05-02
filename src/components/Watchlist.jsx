import React, { useState } from 'react';
import './Watchlist.css';

const Watchlist = ({ stocks, onSelectStock, selectedSymbol }) => {
  const [sortBy, setSortBy] = useState('symbol');
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSort = (clickedButton) => {
    if (sortBy === clickedButton) {
      if (sortOrder === 'asc') {
        setSortOrder('desc');
      } else {
        setSortOrder('asc');
      }
    } else {
      setSortBy(clickedButton);
      
      if (clickedButton === 'symbol') {
        setSortOrder('asc');
      } else {
        setSortOrder('desc'); 
      }
    }
  };

  const copiedStocks = [...stocks];
  
  copiedStocks.sort((a, b) => {
    let difference = 0;
    
    if (sortBy === 'symbol') {
      difference = a.symbol.localeCompare(b.symbol);
    } else if (sortBy === 'price') {
      difference = a.price - b.price;
    } else if (sortBy === 'change') {
      difference = a.changePercent - b.changePercent;
    }
    
    if (sortOrder === 'asc') {
      return difference;
    } else {
      return -difference;
    }
  });

  return (
    <div className="watchlist-container">
      <div className="watchlist-header">
        <h2>Watchlist</h2>
      </div>

      <div className="watchlist-sort-controls">
        <button 
          className={`sort-btn ${sortBy === 'symbol' ? 'active' : ''}`}
          onClick={() => handleSort('symbol')}
        >
          Symbol <ArrowUpDownIcon />
        </button>
        <button 
          className={`sort-btn ${sortBy === 'price' ? 'active' : ''}`}
          onClick={() => handleSort('price')}
        >
          Price <ArrowUpDownIcon />
        </button>
        <button 
          className={`sort-btn ${sortBy === 'change' ? 'active' : ''}`}
          onClick={() => handleSort('change')}
        >
          Change <ArrowUpDownIcon />
        </button>
      </div>

      <div className="watchlist-items">
        {copiedStocks.map((stock) => {
          const isPositive = stock.change >= 0;
          const isSelected = selectedSymbol === stock.symbol;

          return (
            <div 
              key={stock.symbol} 
              className={`watchlist-item ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelectStock(stock)}
            >
              <div className="item-main">
                <span className="item-symbol">{stock.symbol}</span>
                <span className="item-name">{stock.name}</span>
              </div>
              
              <div className="item-metrics">
                <span className="item-price">${stock.price.toFixed(2)}</span>
                <span className={`item-change ${isPositive ? 'positive' : 'negative'}`}>
                  {isPositive ? <ArrowUpRightIcon /> : <ArrowDownRightIcon />}
                  {Math.abs(stock.changePercent).toFixed(2)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const ArrowUpDownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m21 16-4 4-4-4"></path>
    <path d="M17 20V4"></path>
    <path d="m3 8 4-4 4 4"></path>
    <path d="M7 4v16"></path>
  </svg>
);

const ArrowUpRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 7h10v10"></path>
    <path d="M7 17 17 7"></path>
  </svg>
);

const ArrowDownRightIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17h10V7"></path>
    <path d="M17 17 7 7"></path>
  </svg>
);

export default Watchlist;
