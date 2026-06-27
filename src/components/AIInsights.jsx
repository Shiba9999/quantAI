import { Brain, TrendingUp, TrendingDown, Minus, Target, Clock, Zap } from 'lucide-react';
import { AI_INSIGHTS } from '../data/stockData';
import { formatCurrency } from '../data/stockData';
import { useState } from 'react';

const SentimentBadge = ({ sentiment, signal }) => {
  const config = {
    bullish: { color: 'text-accent-green', bg: 'bg-accent-green/10 border-accent-green/20', icon: TrendingUp },
    bearish: { color: 'text-accent-red', bg: 'bg-accent-red/10 border-accent-red/20', icon: TrendingDown },
    neutral: { color: 'text-accent-yellow', bg: 'bg-accent-yellow/10 border-accent-yellow/20', icon: Minus },
  };
  const c = config[sentiment];
  const Icon = c.icon;

  return (
    <span className={`badge border ${c.bg} ${c.color} flex items-center gap-1`}>
      <Icon className="w-3 h-3" />
      {signal}
    </span>
  );
};

const ConfidenceBar = ({ value }) => {
  const color = value >= 75 ? 'bg-accent-green' : value >= 50 ? 'bg-accent-yellow' : 'bg-accent-red';
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs text-white/40 mb-1">
        <span>AI Confidence</span>
        <span className="font-mono text-white/70">{value}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
};

const AIInsights = ({ selectedStock }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const insight = selectedStock
    ? AI_INSIGHTS.find((i) => i.symbol === selectedStock.symbol)
    : null;

  const runAnalysis = () => {
    setAnalyzing(true);
    setAnalysisResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalysisResult(
        insight || {
          symbol: selectedStock?.symbol,
          sentiment: 'neutral',
          confidence: 55,
          signal: 'Watch',
          reason: `${selectedStock?.symbol || 'This stock'} shows mixed signals. Technical indicators suggest sideways movement. Monitor closely for breakout.`,
          priceTarget: selectedStock ? selectedStock.price * 1.08 : 0,
          timeframe: '1 month',
        }
      );
    }, 2000);
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-accent-purple/10 rounded-xl">
          <Brain className="w-5 h-5 text-accent-purple" />
        </div>
        <div>
          <h3 className="font-semibold text-white">AI Analysis</h3>
          <p className="text-xs text-white/40">Powered by market intelligence</p>
        </div>
        <div className="ml-auto">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
            <span className="text-xs text-white/40">Live</span>
          </div>
        </div>
      </div>

      {/* Static insights list */}
      <div className="space-y-3 mb-4">
        {AI_INSIGHTS.map((item) => (
          <div key={item.symbol} className="bg-white/3 rounded-xl p-3 border border-white/5">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono font-bold text-white text-sm">{item.symbol}</span>
              <SentimentBadge sentiment={item.sentiment} signal={item.signal} />
            </div>
            <p className="text-white/50 text-xs leading-relaxed">{item.reason}</p>
            <div className="flex items-center gap-3 mt-2 text-xs text-white/30">
              <span className="flex items-center gap-1">
                <Target className="w-3 h-3" />
                Target: {formatCurrency(item.priceTarget)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {item.timeframe}
              </span>
            </div>
            <ConfidenceBar value={item.confidence} />
          </div>
        ))}
      </div>

      {/* Run analysis button */}
      {selectedStock && (
        <div className="border-t border-white/5 pt-4">
          <button
            onClick={runAnalysis}
            disabled={analyzing}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-accent-purple/20 to-accent-blue/20
                       border border-accent-purple/30 text-white rounded-xl py-2.5 text-sm font-medium
                       transition-all duration-300 hover:from-accent-purple/30 hover:to-accent-blue/30
                       disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {analyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-accent-purple/30 border-t-accent-purple rounded-full animate-spin" />
                Analyzing {selectedStock.symbol}...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 text-accent-purple" />
                Run AI Analysis on {selectedStock.symbol}
              </>
            )}
          </button>

          {analysisResult && (
            <div className="mt-3 bg-accent-purple/5 border border-accent-purple/20 rounded-xl p-3 animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/50 font-medium">Analysis Complete</span>
                <SentimentBadge sentiment={analysisResult.sentiment} signal={analysisResult.signal} />
              </div>
              <p className="text-xs text-white/60 leading-relaxed">{analysisResult.reason}</p>
              <ConfidenceBar value={analysisResult.confidence} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIInsights;
