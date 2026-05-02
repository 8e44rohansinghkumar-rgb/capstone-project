import { mockStocks, generateMockChartData } from '../data/mockData';

const API_KEY = import.meta.env.VITE_FINNHUB_API_KEY || 'demo';
const BASE_URL = 'https://finnhub.io/api/v1';

export const fetchStockQuote = async (symbol) => {
  try {
    const isPlaceholderKey = API_KEY === 'your_actual_api_key_here';
    
    if (isPlaceholderKey) {
      console.log(`[API SYSTEM] No valid API key found. Safely using mock data for ${symbol}.`);
      throw new Error('Using placeholder key');
    }

    console.log(`[API SYSTEM] Attempting to fetch live data for ${symbol}...`);
    
    const response = await fetch(`${BASE_URL}/quote?symbol=${symbol}&token=${API_KEY}`);
    
    if (response.ok === false) {
      throw new Error(`API rate limit or network error`);
    }
    
    const data = await response.json();
    
    if (data.c === 0 || data.c === undefined) {
       throw new Error('Invalid data returned');
    }

    console.log(`[API SYSTEM] ✅ Live data successfully fetched for ${symbol}`);

    return {
      symbol: symbol,
      price: data.c,
      change: data.d,
      changePercent: data.dp
    };
    
  } catch (error) {
    let mockStock = mockStocks.find(function(stock) {
      return stock.symbol === symbol;
    });
    
    if (mockStock === undefined) {
      mockStock = mockStocks[0];
    }
    
    return mockStock;
  }
};

export const fetchChartData = async (symbol, currentPrice) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateMockChartData(currentPrice));
    }, 500);
  });
};

export const fetchMarketTrends = async () => {
  const symbols = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'NVDA'];
  
  const promises = symbols.map((symbolName) => {
    return fetchStockQuote(symbolName);
  });
  
  const results = await Promise.all(promises);
  return results;
};
