import React, { useState, useEffect } from 'react';
import { fetchChartData } from '../services/api';
import './StockChart.css';

const StockChart = ({ symbol, currentPrice }) => {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const chartData = await fetchChartData(symbol, currentPrice);
      setData(chartData);
      setIsLoading(false);
    };

    if (symbol !== null) {
      loadData();
    }
    
  }, [symbol, currentPrice]);

  if (isLoading === true) {
    return (
      <div className="chart-loading">
        <div className="spinner"></div>
        <p>Loading chart data for {symbol}...</p>
      </div>
    );
  }

  if (data.length === 0) {
    return <div className="chart-loading">No data available</div>;
  }

  let minPrice = data[0].price;
  let maxPrice = data[0].price;

  for (let i = 0; i < data.length; i++) {
    if (data[i].price < minPrice) minPrice = data[i].price;
    if (data[i].price > maxPrice) maxPrice = data[i].price;
  }

  const priceRange = maxPrice - minPrice;
  const bottomBuffer = minPrice - (priceRange * 0.1);
  const topBuffer = maxPrice + (priceRange * 0.1);
  const totalRange = topBuffer - bottomBuffer;

  const svgWidth = 800;
  const svgHeight = 300;

  const pointsList = data.map((item, index) => {
    const x = (index / (data.length - 1)) * svgWidth;
    const pricePercent = (item.price - bottomBuffer) / totalRange;
    const y = svgHeight - (pricePercent * svgHeight);
    
    return `${x},${y}`;
  });

  const linePointsString = pointsList.join(' ');

  const firstDate = data[0].date;
  const lastDate = data[data.length - 1].date;

  return (
    <div className="stock-chart-container">
      <div className="chart-header">
        <h3>{symbol} Performance</h3>
        <span className="chart-subtitle">Last 30 Days</span>
      </div>
      
      <div className="chart-wrapper">
        <svg 
          viewBox={`0 0 ${svgWidth} ${svgHeight}`} 
          className="custom-svg-chart"
          preserveAspectRatio="none"
        >
          <line x1="0" y1={svgHeight / 2} x2={svgWidth} y2={svgHeight / 2} stroke="var(--chart-grid)" strokeDasharray="5,5" strokeWidth="1" />
          
          <polyline 
            points={linePointsString} 
            fill="none" 
            stroke="var(--chart-line)" 
            strokeWidth="3" 
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="chart-labels">
          <div className="chart-labels-y">
            <span>${maxPrice.toFixed(2)}</span>
            <span>${minPrice.toFixed(2)}</span>
          </div>
          <div className="chart-labels-x">
            <span>{firstDate}</span>
            <span>{lastDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockChart;
