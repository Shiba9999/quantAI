import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';
import { generateCandleData } from '../data/stockData';
import { useMemo, useState } from 'react';
import { formatCurrency } from '../data/stockData';

const RANGES = ['1W', '1M', '3M', '6M', '1Y'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    return (
      <div className="glass-card px-3 py-2 border border-white/10 shadow-xl">
        <p className="text-white/50 text-xs mb-1">{label}</p>
        <p className="text-white font-bold font-mono">{formatCurrency(val)}</p>
      </div>
    );
  }
  return null;
};

const StockChart = ({ stock }) => {
  const [range, setRange] = useState('1M');

  const days = { '1W': 7, '1M': 30, '3M': 90, '6M': 180, '1Y': 365 };

  const data = useMemo(
    () => generateCandleData(days[range], stock.price),
    [stock.symbol, range]
  );

  const isUp = data[data.length - 1]?.value >= data[0]?.value;
  const color = isUp ? '#00d4a1' : '#ff4d6d';
  const gradientId = `gradient-${stock.symbol}`;

  return (
    <div className="w-full">
      {/* Range selector */}
      <div className="flex gap-1 mb-4">
        {RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setRange(r)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
              range === r
                ? 'bg-accent-blue text-white shadow-lg shadow-blue-500/25'
                : 'text-white/40 hover:text-white/70 hover:bg-white/5'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
          <XAxis
            dataKey="date"
            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval={Math.floor(data.length / 5)}
          />
          <YAxis
            tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v.toFixed(0)}`}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            dot={false}
            activeDot={{ r: 4, fill: color, stroke: '#0a0e17', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockChart;
