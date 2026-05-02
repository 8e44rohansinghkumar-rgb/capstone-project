export const mockStocks = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 175.50, change: 1.25, changePercent: 0.72 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 338.11, change: -2.30, changePercent: -0.68 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 135.40, change: 0.85, changePercent: 0.63 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 143.20, change: 2.10, changePercent: 1.49 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 238.45, change: -5.40, changePercent: -2.21 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 460.18, change: 12.30, changePercent: 2.75 },
  { symbol: 'META', name: 'Meta Platforms', price: 315.22, change: 1.12, changePercent: 0.36 },
];

export const generateMockChartData = (basePrice) => {
  const data = [];
  let currentPrice = basePrice;
  const now = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const change = (Math.random() - 0.5) * (basePrice * 0.05);
    currentPrice = Math.max(currentPrice + change, basePrice * 0.5);
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: Number(currentPrice.toFixed(2))
    });
  }
  
  return data;
};
