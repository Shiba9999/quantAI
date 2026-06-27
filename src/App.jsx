import { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import StockCard from './components/StockCard';
import StockChart from './components/StockChart';
import AIInsights from './components/AIInsights';
import Portfolio from './components/Portfolio';
import NewsFeed from './components/NewsFeed';
import TradeModal from './components/TradeModal';
import { STOCKS, formatCurrency, formatPercent } from './data/stockData';
import {
  TrendingUp, TrendingDown, ArrowRight, Activity,
  DollarSign, BarChart2, Globe
} from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, sub, subUp }) => (
  <div className="glass-card p-4 flex items-center gap-4">
    <div className="p-3 bg-white/5 rounded-xl">
      <Icon className="w-5 h-5 text-accent-blue" />
    </div>
    <div>
      <p className="text-white/40 text-xs">{label}</p>
      <p className="text-white font-bold font-mono">{value}</p>
      {sub && (
        <p className={`text-xs mt-0.5 ${subUp ? 'text-accent-green' : 'text-accent-red'}`}>{sub}</p>
      )}
    </div>
  </div>
);

function App() {

  const [selectedStock, setSelectedStock] = useState(STOCKS[0]);
  const [tradeStock, setTradeStock] = useState(null);
  const [search, setSearch] = useState('');

  const filteredStocks = useMemo(
    () =>
      STOCKS.filter(
        (s) =>
          s.symbol.toLowerCase().includes(search.toLowerCase()) ||
          s.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const marketStats = useMemo(() => {
    const gainers = STOCKS.filter((s) => s.change >= 0);
    const avgChange = STOCKS.reduce((s, st) => s + st.changePercent, 0) / STOCKS.length;
    return { gainers: gainers.length, losers: STOCKS.length - gainers.length, avgChange };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar onSearch={setSearch} />

      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-6">
        {/* Top stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 animate-fade-in">
          <StatCard
            icon={DollarSign}
            label="S&P 500"
            value="5,302.43"
            sub="+0.82% today"
            subUp={true}
          />
          <StatCard
            icon={BarChart2}
            label="NASDAQ"
            value="16,742.38"
            sub="+1.14% today"
            subUp={true}
          />
          <StatCard
            icon={TrendingUp}
            label="Gainers / Losers"
            value={`${marketStats.gainers} / ${marketStats.losers}`}
            sub={`Avg ${formatPercent(marketStats.avgChange)}`}
            subUp={marketStats.avgChange >= 0}
          />
          <StatCard
            icon={Globe}
            label="Your P&L (Today)"
            value="+$1,284.60"
            sub="+2.18% today"
            subUp={true}
          />
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
          {/* Left: chart + stocks */}
          <div className="space-y-6">
            {/* Chart section */}
            <div className="glass-card p-5 animate-slide-up">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-white font-mono">{selectedStock.symbol}</h2>
                    <span className={`badge ${selectedStock.change >= 0 ? 'bg-accent-green/10 text-accent-green border border-accent-green/20' : 'bg-accent-red/10 text-accent-red border border-accent-red/20'}`}>
                      {selectedStock.change >= 0 ? <TrendingUp className="w-3 h-3 inline mr-1" /> : <TrendingDown className="w-3 h-3 inline mr-1" />}
                      {formatPercent(selectedStock.changePercent)}
                    </span>
                  </div>
                  <p className="text-white/40 text-sm">{selectedStock.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-white font-mono">{formatCurrency(selectedStock.price)}</p>
                  <p className={`text-sm font-medium ${selectedStock.change >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                    {selectedStock.change >= 0 ? '+' : ''}{formatCurrency(selectedStock.change)} today
                  </p>
                </div>
              </div>

              <StockChart stock={selectedStock} />

              {/* Trade buttons */}
              <div className="flex gap-3 mt-4 pt-4 border-t border-white/5">
                <button
                  onClick={() => setTradeStock(selectedStock)}
                  className="btn-success flex items-center gap-2 flex-1 justify-center"
                >
                  <TrendingUp className="w-4 h-4" />
                  Buy {selectedStock.symbol}
                </button>
                <button
                  onClick={() => setTradeStock(selectedStock)}
                  className="btn-danger flex items-center gap-2 flex-1 justify-center"
                >
                  <TrendingDown className="w-4 h-4" />
                  Sell {selectedStock.symbol}
                </button>
                <button className="btn-primary flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span className="hidden sm:inline">Watchlist</span>
                </button>
              </div>
            </div>

            {/* Stock grid */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-white">
                  {search ? `Results for "${search}"` : 'Top Movers'}
                </h3>
                <button className="text-accent-blue text-xs flex items-center gap-1 hover:text-blue-400 transition-colors">
                  View all <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 2xl:grid-cols-3 gap-3">
                {filteredStocks.map((s) => (
                  <StockCard
                    key={s.symbol}
                    stock={s}
                    onClick={setSelectedStock}
                    isSelected={selectedStock?.symbol === s.symbol}
                  />
                ))}
                {filteredStocks.length === 0 && (
                  <div className="col-span-3 text-center py-10 text-white/30">
                    No stocks found for "{search}"
                  </div>
                )}
              </div>
            </div>

            {/* News at bottom on mobile */}
            <div className="xl:hidden">
              <NewsFeed />
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-5">
            <AIInsights selectedStock={selectedStock} />
            <Portfolio />
            {/* News on desktop sidebar */}
            <div className="hidden xl:block">
              <NewsFeed />
            </div>
          </div>
        </div>
      </main>

      {/* Trade Modal */}
      {tradeStock && (
        <TradeModal stock={tradeStock} onClose={() => setTradeStock(null)} />
      )}
    </div>
  );
}

export default App;
