// Mock stock data generator
export const generateCandleData = (days = 30, basePrice = 100) => {
  const data = [];
  let price = basePrice;
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const open = price;
    const change = (Math.random() - 0.48) * price * 0.04;
    const close = Math.max(price + change, 1);
    const high = Math.max(open, close) + Math.random() * price * 0.02;
    const low = Math.min(open, close) - Math.random() * price * 0.02;
    const volume = Math.floor(Math.random() * 10000000) + 1000000;

    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      open: parseFloat(open.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      volume,
      value: parseFloat(close.toFixed(2)),
    });

    price = close;
  }
  return data;
};

export const STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 189.45, change: 2.34, changePercent: 1.25, volume: '52.3M', sector: 'Tech' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', price: 248.70, change: -5.20, changePercent: -2.05, volume: '38.1M', sector: 'EV' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.35, change: 18.92, changePercent: 2.21, volume: '41.7M', sector: 'AI/Tech' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.20, change: 3.10, changePercent: 0.75, volume: '22.4M', sector: 'Tech' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 183.90, change: -1.45, changePercent: -0.78, volume: '31.2M', sector: 'E-Commerce' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 162.55, change: 1.85, changePercent: 1.15, volume: '18.9M', sector: 'Tech' },
  { symbol: 'META', name: 'Meta Platforms', price: 512.30, change: 7.65, changePercent: 1.51, volume: '15.6M', sector: 'Social' },
  { symbol: 'NFLX', name: 'Netflix Inc.', price: 628.40, change: -12.30, changePercent: -1.92, volume: '9.8M', sector: 'Streaming' },
];

export const PORTFOLIO = [
  { symbol: 'AAPL', shares: 15, avgCost: 165.20, currentPrice: 189.45 },
  { symbol: 'NVDA', shares: 8, avgCost: 720.00, currentPrice: 875.35 },
  { symbol: 'MSFT', shares: 20, avgCost: 380.50, currentPrice: 415.20 },
  { symbol: 'TSLA', shares: 12, avgCost: 220.00, currentPrice: 248.70 },
];

export const AI_INSIGHTS = [
  {
    symbol: 'NVDA',
    sentiment: 'bullish',
    confidence: 87,
    signal: 'Strong Buy',
    reason: 'AI chip demand surge with data center orders up 340% YoY. RSI oversold bounce likely.',
    priceTarget: 1050,
    timeframe: '3 months',
  },
  {
    symbol: 'AAPL',
    sentiment: 'neutral',
    confidence: 62,
    signal: 'Hold',
    reason: 'iPhone sales plateauing in China market. Vision Pro adoption slower than expected.',
    priceTarget: 200,
    timeframe: '1 month',
  },
  {
    symbol: 'TSLA',
    sentiment: 'bearish',
    confidence: 74,
    signal: 'Sell',
    reason: 'Margin compression from price cuts continues. Competition from BYD intensifying.',
    priceTarget: 210,
    timeframe: '6 weeks',
  },
];

export const NEWS_FEED = [
  { id: 1, title: 'NVIDIA smashes earnings, AI chip demand "insatiable"', source: 'Reuters', time: '2m ago', tag: 'NVDA', positive: true },
  { id: 2, title: 'Fed signals rate cut pause as inflation remains stubborn', source: 'Bloomberg', time: '15m ago', tag: 'MACRO', positive: false },
  { id: 3, title: 'Apple explores generative AI features for iOS 18.5', source: 'WSJ', time: '32m ago', tag: 'AAPL', positive: true },
  { id: 4, title: 'Tesla recalls 125,000 vehicles over software issue', source: 'CNBC', time: '1h ago', tag: 'TSLA', positive: false },
  { id: 5, title: 'Meta AI assistant reaches 700M monthly active users', source: 'TechCrunch', time: '2h ago', tag: 'META', positive: true },
  { id: 6, title: 'Amazon AWS announces new quantum computing services', source: 'FT', time: '3h ago', tag: 'AMZN', positive: true },
];

export const formatCurrency = (val) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

export const formatPercent = (val) => `${val > 0 ? '+' : ''}${val.toFixed(2)}%`;
