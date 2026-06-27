import { BarChart2, Bell, Settings, Search, Wifi } from 'lucide-react';
import { STOCKS, formatPercent } from '../data/stockData';

const Navbar = ({ onSearch }) => {
  const tickerItems = [...STOCKS, ...STOCKS];

  return (
    <header className="sticky top-0 z-40 border-b border-white/5" style={{
      background: 'rgba(10, 14, 23, 0.85)',
      backdropFilter: 'blur(20px)',
    }}>
      {/* Ticker bar */}
      <div className="border-b border-white/5 py-1.5 overflow-hidden">
        <div className="ticker-container">
          <div className="ticker-content">
            {tickerItems.map((s, idx) => (
              <span key={idx} className="inline-flex items-center gap-2 mr-8">
                <span className="font-mono font-bold text-white/80 text-xs">{s.symbol}</span>
                <span className="text-white/50 text-xs font-mono">${s.price.toFixed(2)}</span>
                <span className={`text-xs font-medium ${s.change >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                  {formatPercent(s.changePercent)}
                </span>
                <span className="text-white/10">|</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-accent-blue to-accent-purple rounded-xl flex items-center justify-center">
              <BarChart2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-white text-lg">Quant</span>
              <span className="font-bold text-accent-blue text-lg">AI</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1 ml-4">
            {['Dashboard', 'Markets', 'Portfolio', 'Screener'].map((item) => (
              <button
                key={item}
                className="px-3 py-1.5 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
            <input
              type="text"
              placeholder="Search stocks..."
              onChange={(e) => onSearch(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl py-1.5 pl-9 pr-4 text-sm text-white placeholder:text-white/30
                         focus:outline-none focus:border-accent-blue/50 focus:bg-white/8 transition-all w-48"
            />
          </div>

          {/* Market status */}
          <div className="flex items-center gap-1.5 bg-accent-green/10 border border-accent-green/20 rounded-lg px-2.5 py-1.5">
            <Wifi className="w-3 h-3 text-accent-green" />
            <span className="text-accent-green text-xs font-medium">Market Open</span>
          </div>

          <button className="relative p-2 rounded-xl hover:bg-white/5 text-white/40 hover:text-white transition-all">
            <Bell className="w-5 h-5" />
            <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red rounded-full" />
          </button>

          <button className="w-8 h-8 bg-gradient-to-br from-accent-purple to-accent-blue rounded-xl flex items-center justify-center text-white text-xs font-bold">
            SP
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
