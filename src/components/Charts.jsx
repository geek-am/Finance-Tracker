import { useState, useEffect, useRef } from 'react';
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area, Legend
} from 'recharts';
import { getCategoryInfo } from '../utils/categories';
import { formatCurrency } from '../utils/currencyFormatter';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'white',
      padding: '12px 16px',
      borderRadius: 12,
      boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
      border: '1px solid rgba(0,0,0,0.06)',
      fontSize: 13,
      zIndex: 999,
    }}>
      {label && <div style={{ fontWeight: 600, marginBottom: 6, color: '#1F2937' }}>{label}</div>}
      {payload.map((entry, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color }} />
          <span style={{ color: '#6B7280' }}>{entry.name}:</span>
          <span style={{ fontWeight: 600, color: '#1F2937' }}>{formatCurrency(entry.value)}</span>
        </div>
      ))}
    </div>
  );
};

// Hook to get container width
const useContainerWidth = (ref) => {
  const [width, setWidth] = useState(400);
  
  useEffect(() => {
    if (!ref.current) return;
    
    const updateWidth = () => {
      if (ref.current) {
        const w = ref.current.getBoundingClientRect().width;
        if (w > 0) setWidth(w);
      }
    };
    
    updateWidth();
    
    const observer = new ResizeObserver(updateWidth);
    observer.observe(ref.current);
    
    return () => observer.disconnect();
  }, [ref]);
  
  return width;
};

export const SpendingPieChart = ({ data }) => {
  const containerRef = useRef(null);
  const width = useContainerWidth(containerRef);
  
  const chartData = Object.entries(data).map(([category, amount]) => {
    const info = getCategoryInfo(category);
    return { name: info.label, value: amount, color: info.color };
  }).sort((a, b) => b.value - a.value);

  if (chartData.length === 0) {
    return <div className="empty-state" style={{ padding: 40 }}><p>No expense data yet</p></div>;
  }

  const chartSize = Math.min(width, 280);

  return (
    <div ref={containerRef} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <PieChart width={chartSize} height={280}>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={90}
          paddingAngle={3}
          dataKey="value"
          animationBegin={0}
          animationDuration={800}
        >
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.color} stroke="none" />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </div>
  );
};

export const MonthlyTrendChart = ({ data }) => {
  const containerRef = useRef(null);
  const width = useContainerWidth(containerRef);
  
  if (!data?.length) {
    return <div className="empty-state" style={{ padding: 40 }}><p>No trend data yet</p></div>;
  }

  return (
    <div ref={containerRef} style={{ width: '100%', overflow: 'hidden' }}>
      <AreaChart width={width} height={280} data={data}>
        <defs>
          <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#34D399" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#34D399" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FB7185" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#FB7185" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#9CA3AF' }} />
        <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#9CA3AF' }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} width={60} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="income" name="Income" stroke="#34D399" strokeWidth={2.5} fill="url(#incomeGrad)" />
        <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#FB7185" strokeWidth={2.5} fill="url(#expenseGrad)" />
      </AreaChart>
    </div>
  );
};

export const IncomeVsExpenseChart = ({ data }) => {
  const containerRef = useRef(null);
  const width = useContainerWidth(containerRef);
  
  if (!data?.length) {
    return <div className="empty-state" style={{ padding: 40 }}><p>No data yet</p></div>;
  }

  return (
    <div ref={containerRef} style={{ width: '100%', overflow: 'hidden' }}>
      <BarChart width={width} height={280} data={data} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
        <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#9CA3AF' }} />
        <YAxis axisLine={false} tickLine={false} fontSize={12} tick={{ fill: '#9CA3AF' }} tickFormatter={(v) => `₹${(v/1000).toFixed(0)}K`} width={60} />
        <Tooltip content={<CustomTooltip />} />
        <Legend 
          wrapperStyle={{ fontSize: 12, paddingTop: 10 }}
          formatter={(value) => <span style={{ color: '#6B7280', fontWeight: 500 }}>{value}</span>}
        />
        <Bar dataKey="income" name="Income" fill="#34D399" radius={[6, 6, 0, 0]} maxBarSize={32} animationDuration={800} />
        <Bar dataKey="expenses" name="Expenses" fill="#FB7185" radius={[6, 6, 0, 0]} maxBarSize={32} animationDuration={800} />
      </BarChart>
    </div>
  );
};

export const CategoryBreakdown = ({ data, total }) => {
  const items = Object.entries(data)
    .map(([category, amount]) => {
      const info = getCategoryInfo(category);
      return { ...info, amount, percent: total > 0 ? ((amount / total) * 100).toFixed(1) : 0 };
    })
    .sort((a, b) => b.amount - a.amount);

  if (items.length === 0) {
    return <div className="empty-state" style={{ padding: 20 }}><p>No expenses yet</p></div>;
  }

  return (
    <div className="category-list">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.value} className="category-item">
            <div className="category-item-icon" style={{ background: `${item.color}18`, color: item.color }}>
              <Icon />
            </div>
            <div className="category-item-info">
              <div className="category-item-name">{item.label}</div>
              <div className="category-item-bar">
                <div
                  className="category-item-bar-fill"
                  style={{ width: `${item.percent}%`, background: item.color }}
                />
              </div>
            </div>
            <div>
              <div className="category-item-amount">{formatCurrency(item.amount)}</div>
              <div className="category-item-percent">{item.percent}%</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
