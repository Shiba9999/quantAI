import { useState } from 'react';
import { formatCurrency } from '../data/stockData';
import { TrendingUp, TrendingDown, X, DollarSign } from 'lucide-react';

const TradeModal = ({ stock, onClose }) => {
  const [action, setAction] = useState('buy');
  const [shares, setShares] = useState(1);
  const [orderType, setOrderType] = useState('market');
  const [limitPrice, setLimitPrice] = useState(stock.price.toFixed(2));
  const [submitted, setSubmitted] = useState(false);

  const total = shares * (orderType === 'limit' ? parseFloat(limitPrice) : stock.price);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
        <div className="glass-card p-8 text-center max-w-sm mx-4 border border-accent-green/30">
          <div className="w-16 h-16 bg-accent-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-accent-green" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Order Placed!</h3>
          <p className="text-white/60 text-sm">
            {action === 'buy' ? 'Bought' : 'Sold'} {shares} share{shares > 1 ? 's' : ''} of{' '}
            <span className="text-accent-blue font-mono font-bold">{stock.symbol}</span>
          </p>
          <p className="text-white/40 text-xs mt-1">Total: {formatCurrency(total)}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
      <div className="glass-card p-6 w-full max-w-sm mx-4 border border-white/10 animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-bold text-white text-lg font-mono">{stock.symbol}</h3>
            <p className="text-white/40 text-xs">{stock.name}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/5 text-white/40 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Buy/Sell toggle */}
        <div className="flex bg-white/5 rounded-xl p-1 mb-4">
          <button
            onClick={() => setAction('buy')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              action === 'buy'
                ? 'bg-accent-green text-dark-900 shadow-lg'
                : 'text-white/50 hover:text-white'
            }`}
          >
            Buy
          </button>
          <button
            onClick={() => setAction('sell')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              action === 'sell'
                ? 'bg-accent-red text-white shadow-lg'
                : 'text-white/50 hover:text-white'
            }`}
          >
            Sell
          </button>
        </div>

        {/* Order type */}
        <div className="flex gap-2 mb-4">
          {['market', 'limit'].map((t) => (
            <button
              key={t}
              onClick={() => setOrderType(t)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border ${
                orderType === t
                  ? 'border-accent-blue/50 bg-accent-blue/10 text-accent-blue'
                  : 'border-white/10 text-white/40 hover:text-white/70'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)} Order
            </button>
          ))}
        </div>

        {/* Current price */}
        <div className="bg-white/3 rounded-xl p-3 mb-4 border border-white/5">
          <div className="flex justify-between items-center">
            <span className="text-white/40 text-sm">Current Price</span>
            <span className="text-white font-mono font-bold">{formatCurrency(stock.price)}</span>
          </div>
        </div>

        {/* Limit price input */}
        {orderType === 'limit' && (
          <div className="mb-4">
            <label className="text-xs text-white/40 mb-1 block">Limit Price</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="number"
                value={limitPrice}
                onChange={(e) => setLimitPrice(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-8 pr-3 text-white font-mono text-sm focus:outline-none focus:border-accent-blue/50 transition-colors"
              />
            </div>
          </div>
        )}

        {/* Shares input */}
        <div className="mb-5">
          <label className="text-xs text-white/40 mb-1 block">Number of Shares</label>
          <div className="flex gap-2">
            <button
              onClick={() => setShares(Math.max(1, shares - 1))}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all font-bold"
            >
              −
            </button>
            <input
              type="number"
              value={shares}
              min={1}
              onChange={(e) => setShares(Math.max(1, parseInt(e.target.value) || 1))}
              className="flex-1 bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-white font-mono text-sm text-center focus:outline-none focus:border-accent-blue/50 transition-colors"
            />
            <button
              onClick={() => setShares(shares + 1)}
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all font-bold"
            >
              +
            </button>
          </div>
        </div>

        {/* Order summary */}
        <div className="bg-white/3 rounded-xl p-3 mb-4 border border-white/5 space-y-1.5">
          <div className="flex justify-between text-xs">
            <span className="text-white/40">Shares</span>
            <span className="text-white font-mono">{shares}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-white/40">Price per share</span>
            <span className="text-white font-mono">
              {orderType === 'limit' ? formatCurrency(parseFloat(limitPrice)) : formatCurrency(stock.price)}
            </span>
          </div>
          <div className="h-px bg-white/5" />
          <div className="flex justify-between text-sm font-medium">
            <span className="text-white/70">Estimated Total</span>
            <span className="text-white font-mono font-bold">{formatCurrency(total)}</span>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 active:scale-95 ${
            action === 'buy'
              ? 'bg-accent-green text-dark-900 hover:shadow-lg hover:shadow-green-500/25'
              : 'bg-accent-red text-white hover:shadow-lg hover:shadow-red-500/25'
          }`}
        >
          {action === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
        </button>
      </div>
    </div>
  );
};

export default TradeModal;
