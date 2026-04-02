import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useFinance } from '../../context/FinanceContext';
import { Maximize, Minimize } from 'lucide-react';

export function BalanceChart() {
  const { transactions } = useFinance();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const data = useMemo(() => {
    const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
    
    let runningBalance = 0;
    const dailyData = {};

    sorted.forEach(tx => {
      if (!dailyData[tx.date]) {
        dailyData[tx.date] = 0;
      }
      const change = tx.type === 'income' ? tx.amount : -tx.amount;
      runningBalance += change;
      dailyData[tx.date] = runningBalance;
    });

    return Object.keys(dailyData).map(date => ({
      name: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Balance: dailyData[date]
    }));
  }, [transactions]);

  if (data.length === 0) {
    return (
      <Card className="col-span-1 lg:col-span-2">
        <CardHeader>
          <CardTitle>Balance Trend</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <span className="opacity-50">No data available for trend.</span>
        </CardContent>
      </Card>
    );
  }

  const wrapperClass = isFullscreen 
    ? "fixed inset-0 z-[9999] p-6 md:p-10 bg-base-200/95 backdrop-blur-md flex flex-col shadow-2xl"
    : "col-span-1 lg:col-span-2";

  const chartCard = (
    <Card id="balance-chart" className={wrapperClass}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Balance Trend {isFullscreen && '(Full Screen)'}</CardTitle>
        <button 
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="p-1 hover:bg-base-300 rounded-md transition-colors text-base-content/60 hover:text-base-content"
        >
          {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
        </button>
      </CardHeader>
      <CardContent className={isFullscreen ? "flex-1 pb-10" : ""}>
        <div className={`w-full ${isFullscreen ? "h-full min-h-[500px]" : "h-[300px]"}`}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.5} />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#9ca3af' }} 
                dy={10}
              />
              <YAxis 
                width={55}
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 12, fill: '#9ca3af' }}
                tickFormatter={(value) => `₹${value.toLocaleString('en-IN')}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  borderColor: '#374151',
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="Balance" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorBalance)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );

  // If fullscreen, teleport entirely out of the CSS bounds to the document body to prevent grid collision.
  if (isFullscreen && typeof document !== 'undefined') {
    return (
      <>
        <div className="col-span-1 lg:col-span-2 min-h-[300px] border-2 border-dashed border-base-300 rounded-2xl flex items-center justify-center opacity-50">
          Chart is in open view.
        </div>
        {createPortal(chartCard, document.body)}
      </>
    );
  }

  return chartCard;
}
