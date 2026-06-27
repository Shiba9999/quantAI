import { TrendingUp, TrendingDown, Activity } from 'lucide-react';
import { formatCurrency, formatPercent } from '../data/stockData';

const StockCard = ({ stock, onClick, isSelected }) => {
  const isUp = stock.change >= 0;

  return (
    <div
      onClick={() => onClick(stock)}
      className={`glass-card-hover p-4 cursor-pointer transition-all duration-300 ${
        isSelected
          ? 'border-accent-blue/50 shadow-lg shadow-blue-500/10'
          : 'hover:border-white/10'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-lg font-mono">{stock.symbol}</span>
            <span className={`badge ${isUp ? 'bg-accent-green/10 text-accent-green' : 'bg-accent-red/10 text-accent-red'}`}>
              {stock.sector}
            </span>
          </div>
          <p className="text-white/50 text-xs mt-0.5 truncate max-w-[130px]">{stock.name}</p>
        </div>
        <div className={`p-2 rounded-xl ${isUp ? 'bg-accent-green/10' : 'bg-accent-red/10'}`}>
          {isUp ? (
            <TrendingUp className="w-4 h-4 text-accent-green" />
          ) : (
            <TrendingDown className="w-4 h-4 text-accent-red" />
          )}
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-white font-mono">
            {formatCurrency(stock.price)}
          </p>
          <div className={`flex items-center gap-1 mt-1 ${isUp ? 'stat-up' : 'stat-down'}`}>
            <span className="text-sm font-medium">{isUp ? '+' : ''}{formatCurrency(stock.change)}</span>
            <span className="text-xs opacity-75">({formatPercent(stock.changePercent)})</span>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-white/40 text-xs">
            <Activity className="w-3 h-3" />
            <span>{stock.volume}</span>
          </div>
          <p className="text-white/30 text-xs mt-0.5">Volume</p>
        </div>
      </div>
    </div>
  );
};

export default StockCard;
