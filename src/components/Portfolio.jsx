import { PORTFOLIO, formatCurrency, formatPercent } from '../data/stockData';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { Briefcase, TrendingUp, TrendingDown } from 'lucide-react';

const COLORS = ['#4f8ef7', '#00d4a1', '#a855f7', '#f59e0b'];

const Portfolio = () => {
  const enriched = PORTFOLIO.map((p) => ({
    ...p,
    totalValue: p.shares * p.currentPrice,
    totalCost: p.shares * p.avgCost,
    pnl: p.shares * (p.currentPrice - p.avgCost),
    pnlPercent: ((p.currentPrice - p.avgCost) / p.avgCost) * 100,
  }));

  const totalValue = enriched.reduce((s, p) => s + p.totalValue, 0);
  const totalCost = enriched.reduce((s, p) => s + p.totalCost, 0);
  const totalPnL = totalValue - totalCost;
  const totalPnLPct = ((totalValue - totalCost) / totalCost) * 100;

  const pieData = enriched.map((p) => ({
    name: p.symbol,
    value: parseFloat(((p.totalValue / totalValue) * 100).toFixed(1)),
  }));

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 bg-accent-blue/10 rounded-xl">
          <Briefcase className="w-5 h-5 text-accent-blue" />
        </div>
        <div>
          <h3 className="font-semibold text-white">My Portfolio</h3>
          <p className="text-xs text-white/40">4 positions</p>
        </div>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-white/3 rounded-xl p-3 border border-white/5">
          <p className="text-white/40 text-xs mb-1">Total Value</p>
          <p className="font-bold text-white font-mono">{formatCurrency(totalValue)}</p>
        </div>
        <div className={`bg-white/3 rounded-xl p-3 border border-white/5`}>
          <p className="text-white/40 text-xs mb-1">Total P&L</p>
          <p className={`font-bold font-mono ${totalPnL >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
            {totalPnL >= 0 ? '+' : ''}{formatCurrency(totalPnL)}
          </p>
          <p className={`text-xs ${totalPnL >= 0 ? 'text-accent-green' : 'text-accent-red'} opacity-70`}>
            {formatPercent(totalPnLPct)}
          </p>
        </div>
      </div>

      {/* Pie chart */}
      <div className="flex items-center gap-3 mb-4">
        <ResponsiveContainer width={100} height={100}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={30}
              outerRadius={45}
              paddingAngle={3}
              dataKey="value"
            >
              {pieData.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: '#1a2235',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                fontSize: '12px',
                color: '#fff',
              }}
              formatter={(v) => [`${v}%`]}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex-1 space-y-1.5">
          {pieData.map((d, idx) => (
            <div key={d.name} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: COLORS[idx] }} />
                <span className="text-white/70 font-mono">{d.name}</span>
              </div>
              <span className="text-white/40">{d.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Holdings list */}
      <div className="space-y-2">
        {enriched.map((p) => (
          <div key={p.symbol} className="flex items-center justify-between bg-white/3 rounded-xl px-3 py-2.5 border border-white/5">
            <div>
              <p className="font-mono font-bold text-white text-sm">{p.symbol}</p>
              <p className="text-white/30 text-xs">{p.shares} shares @ {formatCurrency(p.avgCost)}</p>
            </div>
            <div className="text-right">
              <p className="text-white font-mono text-sm font-medium">{formatCurrency(p.totalValue)}</p>
              <div className={`flex items-center justify-end gap-0.5 text-xs ${p.pnl >= 0 ? 'text-accent-green' : 'text-accent-red'}`}>
                {p.pnl >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {formatPercent(p.pnlPercent)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
